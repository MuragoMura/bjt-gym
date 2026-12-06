import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/**
 * Flexible bulk-import endpoint.
 *
 * Accepted body shapes:
 *   - Raw array of card-like objects   → cards
 *   - { cards: [...] }                  → cards
 *   - { dictionary: [...] }             → DictionaryEntry rows
 *   - { kanji: [...] }                  → KanjiEntry rows
 *   - { sentences: [...] }              → ExampleSentence rows
 *   - Mixed object combining any of the above
 *
 * Returns a summary: { inserted: { cards, dictionary, kanji, sentences } }
 */

type AnyRow = Record<string, unknown>;

function toCardRow(c: AnyRow) {
  return {
    type: String(c.type ?? "VOCAB"),
    front: String(c.front ?? ""),
    back: String(c.back ?? ""),
    reading: c.reading != null ? String(c.reading) : null,
    english: c.english != null ? String(c.english) : null,
    example: c.example != null ? String(c.example) : null,
    businessContext: c.businessContext != null ? String(c.businessContext) : null,
    tags: typeof c.tags === "string" ? c.tags : JSON.stringify(c.tags ?? []),
    level: String(c.level ?? "N5"),
    phase: String(c.phase ?? "JLPT_N5_VOCAB"),
    difficulty: String(c.difficulty ?? "N5_MID"),
    perspective: String(c.perspective ?? "NEUTRAL"),
    plainForm: c.plainForm != null ? String(c.plainForm) : null,
    sonkeigo: c.sonkeigo != null ? String(c.sonkeigo) : null,
    kenjougo: c.kenjougo != null ? String(c.kenjougo) : null,
    teineigo: c.teineigo != null ? String(c.teineigo) : null,
  };
}

function toDictRow(d: AnyRow) {
  return {
    kanji: d.kanji != null ? String(d.kanji) : null,
    kana: d.kana != null ? String(d.kana) : null,
    romaji: d.romaji != null ? String(d.romaji) : null,
    english: String(d.english ?? ""),
    partOfSpeech: d.partOfSpeech != null ? String(d.partOfSpeech) : null,
    tags: typeof d.tags === "string" ? d.tags : JSON.stringify(d.tags ?? []),
    common: Boolean(d.common ?? false),
    jlptLevel: d.jlptLevel != null ? String(d.jlptLevel) : null,
  };
}

function toKanjiRow(k: AnyRow) {
  return {
    kanji: String(k.kanji ?? ""),
    onyomi: k.onyomi != null ? String(k.onyomi) : null,
    kunyomi: k.kunyomi != null ? String(k.kunyomi) : null,
    meanings: String(k.meanings ?? ""),
    strokeCount: k.strokeCount != null ? Number(k.strokeCount) : null,
    jlptLevel: k.jlptLevel != null ? String(k.jlptLevel) : null,
    grade: k.grade != null ? Number(k.grade) : null,
    frequency: k.frequency != null ? Number(k.frequency) : null,
    radical: k.radical != null ? String(k.radical) : null,
    radicalNumber: k.radicalNumber != null ? Number(k.radicalNumber) : null,
  };
}

function toSentenceRow(s: AnyRow) {
  return {
    japanese: String(s.japanese ?? ""),
    english: s.english != null ? String(s.english) : null,
    audioUrl: s.audioUrl != null ? String(s.audioUrl) : null,
    tags: typeof s.tags === "string" ? s.tags : JSON.stringify(s.tags ?? []),
    difficulty: s.difficulty != null ? String(s.difficulty) : null,
  };
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid json" }, { status: 400 });
  }

  const counts = { cards: 0, dictionary: 0, kanji: 0, sentences: 0 };

  // Normalise: a bare array means cards
  const obj = Array.isArray(body) ? { cards: body } : (body as Record<string, unknown>);

  const cardArr = (obj.cards as AnyRow[] | undefined) ?? [];
  const dictArr = (obj.dictionary as AnyRow[] | undefined) ?? [];
  const kanjiArr = (obj.kanji as AnyRow[] | undefined) ?? [];
  const sentencesArr = (obj.sentences as AnyRow[] | undefined) ?? [];

  if (Array.isArray(cardArr) && cardArr.length > 0) {
    const rows = cardArr.map(toCardRow).filter(r => r.front && r.back);
    if (rows.length > 0) {
      const r = await prisma.card.createMany({ data: rows });
      counts.cards = r.count;
    }
  }

  if (Array.isArray(dictArr) && dictArr.length > 0) {
    const rows = dictArr.map(toDictRow).filter(r => r.english);
    if (rows.length > 0) {
      const r = await prisma.dictionaryEntry.createMany({ data: rows });
      counts.dictionary = r.count;
    }
  }

  if (Array.isArray(kanjiArr) && kanjiArr.length > 0) {
    const rows = kanjiArr.map(toKanjiRow).filter(r => r.kanji);
    // KanjiEntry.kanji is @unique — upsert to avoid conflicts
    for (const r of rows) {
      await prisma.kanjiEntry.upsert({
        where: { kanji: r.kanji },
        create: r,
        update: r,
      });
      counts.kanji++;
    }
  }

  if (Array.isArray(sentencesArr) && sentencesArr.length > 0) {
    const rows = sentencesArr.map(toSentenceRow).filter(r => r.japanese);
    if (rows.length > 0) {
      const r = await prisma.exampleSentence.createMany({ data: rows });
      counts.sentences = r.count;
    }
  }

  const inserted = counts.cards + counts.dictionary + counts.kanji + counts.sentences;
  return NextResponse.json({ inserted, breakdown: counts });
}
