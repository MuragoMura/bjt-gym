/**
 * Dictionary-backed auto-furigana.
 *
 * Given a Japanese string and a compiled dictionary (surface → reading),
 * returns segmented output: each kanji-containing token is paired with its
 * hiragana reading; pure-kana runs are passed through.
 *
 * Strategy:
 *  - Longest-prefix match against the merged vocab dictionary.
 *  - Falls back to character-level: unknown kanji keep their surface form
 *    with no ruby (so the sentence still reads).
 *  - Hiragana/katakana/punctuation runs emit as plain text.
 *  - Level gating: callers can suppress furigana for tokens considered
 *    "known at this level" (e.g. N5 shows everything, N3 hides N5/N4 words).
 */

import {
  N5_VOCAB,
  N4_VOCAB,
  N3_VOCAB,
  BUSINESS_VOCAB,
  KEIGO_PAIRS,
} from "@/data/content";

export type FuriSegment =
  | { kind: "kanji"; surface: string; reading: string; level: Level }
  | { kind: "kana"; surface: string }
  | { kind: "other"; surface: string };

export type Level = "N5" | "N4" | "N3" | "BIZ" | "UNKNOWN";

/**
 * Compiled dictionary: key = surface form, value = { reading, level }.
 * Built once at module load from the content files.
 */
type DictEntry = { reading: string; level: Level };

function buildDict(): Map<string, DictEntry> {
  const m = new Map<string, DictEntry>();
  const push = (surface: string, reading: string, level: Level) => {
    if (!surface || !reading) return;
    // Prefer the earliest (lower) level if there's a collision — learners see the most familiar reading
    const existing = m.get(surface);
    if (!existing || levelWeight(level) < levelWeight(existing.level)) {
      m.set(surface, { reading, level });
    }
  };

  for (const v of N5_VOCAB) push(v.ja, v.reading, "N5");
  for (const v of N4_VOCAB) push(v.ja, v.reading, "N4");
  for (const v of N3_VOCAB) push(v.ja, v.reading, "N3");
  for (const v of BUSINESS_VOCAB) push(v.ja, v.reading, "BIZ");
  for (const k of KEIGO_PAIRS) {
    push(k.plain, k.reading, "BIZ");
    // Keigo forms themselves often carry unique readings — harvest any kanji ones
    for (const form of [k.sonkeigo, k.kenjougo, k.teineigo]) {
      // Skip dashes/placeholders
      if (!form || form === "—") continue;
      // Some forms contain multiple variants separated by " / "; skip those (too ambiguous)
      if (form.includes("/")) continue;
      // Only harvest if it contains kanji
      if (/[\u4E00-\u9FFF]/.test(form)) {
        // We don't have a dedicated reading for each form, so skip to avoid wrong data
        continue;
      }
    }
  }
  return m;
}

function levelWeight(l: Level): number {
  switch (l) {
    case "N5":
      return 1;
    case "N4":
      return 2;
    case "N3":
      return 3;
    case "BIZ":
      return 4;
    default:
      return 99;
  }
}

let DICT: Map<string, DictEntry> | null = null;
function getDict(): Map<string, DictEntry> {
  if (!DICT) DICT = buildDict();
  return DICT;
}

const KANJI_RE = /[\u4E00-\u9FFF\u3400-\u4DBF]/;
const KANA_RE = /[\u3040-\u309F\u30A0-\u30FF\u30FCー]/;

/**
 * Segment a Japanese string into readable tokens with optional ruby readings.
 * `minLevel` controls which tokens get ruby:
 *   - "N5" = show ruby on every kanji word
 *   - "N4" = show ruby on N4/N3/BIZ/UNKNOWN (hide it for N5 words)
 *   - "N3" = show ruby only on N3/BIZ/UNKNOWN
 *   - "BJT"/undefined = show ruby only on BIZ/UNKNOWN
 *   - "ALL" = always show ruby on every kanji token (for aggressive beginners)
 */
export function segmentJapanese(text: string, minLevel: Level | "ALL" = "N5"): FuriSegment[] {
  if (!text) return [];
  const dict = getDict();
  const segments: FuriSegment[] = [];
  const chars = Array.from(text);
  let i = 0;

  const minWeight =
    minLevel === "ALL" ? 0 :
    minLevel === "N5" ? 1 :
    minLevel === "N4" ? 2 :
    minLevel === "N3" ? 3 :
    4; // BIZ+UNKNOWN only

  while (i < chars.length) {
    const ch = chars[i];

    // Skip pure kana in one run
    if (KANA_RE.test(ch)) {
      let j = i;
      while (j < chars.length && KANA_RE.test(chars[j])) j++;
      segments.push({ kind: "kana", surface: chars.slice(i, j).join("") });
      i = j;
      continue;
    }

    // Non-Japanese run (punctuation, numbers, English)
    if (!KANJI_RE.test(ch)) {
      let j = i;
      while (j < chars.length && !KANJI_RE.test(chars[j]) && !KANA_RE.test(chars[j])) j++;
      segments.push({ kind: "other", surface: chars.slice(i, j).join("") });
      i = j;
      continue;
    }

    // Kanji run — attempt longest-prefix dictionary match
    let matchLen = 0;
    let matched: DictEntry | null = null;
    // Probe from longest possible (10 chars) down to 1
    const maxProbe = Math.min(10, chars.length - i);
    for (let len = maxProbe; len >= 1; len--) {
      // The dictionary surface may include trailing kana (e.g. 食べる), so
      // include following kana when probing.
      const probe = chars.slice(i, i + len).join("");
      const hit = dict.get(probe);
      if (hit) {
        matched = hit;
        matchLen = len;
        break;
      }
    }

    // If no dict match, try to extend the probe window with surrounding kana
    // (e.g. 食べる has 食 kanji + べる kana — we need the full surface).
    if (!matched) {
      // Find where the contiguous kanji+kana run ends
      let j = i;
      while (j < chars.length && (KANJI_RE.test(chars[j]) || KANA_RE.test(chars[j]))) j++;
      // Try dict lookup shrinking from j back to i+1
      for (let end = j; end > i; end--) {
        const probe = chars.slice(i, end).join("");
        const hit = dict.get(probe);
        if (hit) {
          matched = hit;
          matchLen = end - i;
          break;
        }
      }
    }

    if (matched) {
      const surface = chars.slice(i, i + matchLen).join("");
      const showRuby = levelWeight(matched.level) >= minWeight;
      if (showRuby) {
        segments.push({ kind: "kanji", surface, reading: matched.reading, level: matched.level });
      } else {
        // Known word but below the level floor → just show surface without ruby
        segments.push({ kind: "kana", surface });
      }
      i += matchLen;
      continue;
    }

    // Unknown kanji — emit single char with empty reading (no ruby)
    let j = i;
    while (j < chars.length && KANJI_RE.test(chars[j])) j++;
    const unknown = chars.slice(i, j).join("");
    segments.push({ kind: "kanji", surface: unknown, reading: "", level: "UNKNOWN" });
    i = j;
  }

  return segments;
}

/**
 * Quick convenience: return true if a string contains any kanji.
 */
export function hasKanji(s: string): boolean {
  return KANJI_RE.test(s);
}
