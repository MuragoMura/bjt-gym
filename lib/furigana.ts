/**
 * Furigana / reading display helpers.
 *
 * Strategy:
 *  - When we have a kanji form `ja` and its full hiragana reading `kana`, we show the
 *    kana on top via <ruby> using a heuristic that wraps each contiguous kanji run
 *    with the slice of `kana` that doesn't already appear in the kanji string.
 *  - When the heuristic can't cleanly split the reading, we fall back to placing the
 *    full reading above the entire word.
 *  - Pure hiragana / katakana words just return themselves.
 */

const HIRAGANA = /^[\u3040-\u309F\u30FC]+$/;
const KATAKANA = /^[\u30A0-\u30FFー]+$/;
const KANJI_CHAR = /[\u4E00-\u9FFF\u3400-\u4DBF]/;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const _KANA_CHAR = /[\u3040-\u309F\u30A0-\u30FF\u30FCー]/;

export function isPureKana(s: string): boolean {
  return HIRAGANA.test(s) || KATAKANA.test(s);
}

export function hasKanji(s: string): boolean {
  return /[\u4E00-\u9FFF\u3400-\u4DBF]/.test(s);
}

/** katakana → hiragana for matching */
function kataToHira(s: string): string {
  return s.replace(/[\u30A1-\u30F6]/g, ch =>
    String.fromCharCode(ch.charCodeAt(0) - 0x60),
  );
}

export type FuriganaSegment =
  | { type: "kanji"; text: string; reading: string }
  | { type: "kana"; text: string };

/**
 * Segment a Japanese word/sentence into kanji+reading and bare-kana parts.
 * `ja` is the surface form (kanji + kana). `reading` is the full hiragana reading.
 * Returns segments suitable for rendering ruby annotations.
 */
export function segmentFurigana(ja: string, reading: string): FuriganaSegment[] {
  if (!ja) return [];
  if (!reading || !hasKanji(ja) || isPureKana(ja)) {
    return [{ type: "kana", text: ja }];
  }

  const target = kataToHira(reading);

  // Tokenise the word into runs: kanji-run, kana-run, kanji-run, ...
  type Token = { kind: "kanji" | "kana"; text: string };
  const tokens: Token[] = [];
  let cur: Token | null = null;
  for (const ch of Array.from(ja)) {
    const kind: Token["kind"] = KANJI_CHAR.test(ch) ? "kanji" : "kana";
    if (!cur || cur.kind !== kind) {
      cur = { kind, text: ch };
      tokens.push(cur);
    } else {
      cur.text += ch;
    }
  }

  // Greedy match each kana-run inside the reading to anchor the surrounding kanji-runs.
  const segments: FuriganaSegment[] = [];
  let cursor = 0;
  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];
    if (tok.kind === "kana") {
      const idx = target.indexOf(kataToHira(tok.text), cursor);
      if (idx === -1) {
        // fall through: whole-word ruby
        return [{ type: "kanji", text: ja, reading }];
      }
      // Anything between cursor and idx is the reading for the previous kanji-run.
      if (idx > cursor) {
        const prev = segments[segments.length - 1];
        if (prev && prev.type === "kanji" && !prev.reading) {
          prev.reading = reading.slice(cursor, idx);
        } else if (prev === undefined) {
          // No prior kanji to attach to; weird case — just emit raw
          segments.push({ type: "kana", text: target.slice(cursor, idx) });
        }
      }
      segments.push({ type: "kana", text: tok.text });
      cursor = idx + tok.text.length;
    } else {
      // Kanji run: reading will be assigned when we hit the next kana-run
      segments.push({ type: "kanji", text: tok.text, reading: "" });
    }
  }

  // Trailing kanji run — assigns the rest of the reading
  const last = segments[segments.length - 1];
  if (last && last.type === "kanji" && !last.reading) {
    last.reading = reading.slice(cursor);
  }

  // If any kanji segment ended up without a reading, fall back to whole-word ruby.
  if (segments.some(s => s.type === "kanji" && !s.reading)) {
    return [{ type: "kanji", text: ja, reading }];
  }
  return segments;
}
