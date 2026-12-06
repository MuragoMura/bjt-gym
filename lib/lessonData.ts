import { prisma } from "@/lib/prisma";

export type LessonHubData = {
  vocab: {
    id: string;
    type: string;
    front: string;
    back: string;
    reading: string | null;
    english: string | null;
    example: string | null;
    level: string;
    mastery: number;
    tags: string;
  }[];
  grammar: {
    id: string;
    level: string;
    category: string;
    pattern: string;
    english: string;
    explanation: string;
    examples: { ja: string; reading?: string; en: string }[];
  }[];
  reading: {
    id: string;
    title: string;
    titleEn: string;
    level: string;
    bodyJa: string;
    bodyEn: string;
    questions: {
      promptJa: string;
      promptEn: string;
      choices: string[];
      correctIndex: number;
      explanationEn: string;
    }[];
    vocabHints: { ja: string; reading: string; en: string }[];
  }[];
};

/** Load vocab + grammar + reading rows for a JLPT level. */
export async function loadLessonHubData(level: "N5" | "N4" | "N3"): Promise<LessonHubData> {
  const [vocabRows, grammarRows, readingRows] = await Promise.all([
    prisma.card.findMany({
      where: {
        level,
        type: "VOCAB",
      },
      orderBy: { createdAt: "asc" },
    }),
    prisma.grammarLesson.findMany({
      where: { level },
      orderBy: { sortOrder: "asc" },
    }),
    prisma.readingLesson.findMany({
      where: { level },
      orderBy: { createdAt: "asc" },
    }),
  ]);

  const vocab = vocabRows.map(c => ({
    id: c.id,
    type: c.type,
    front: c.front,
    back: c.back,
    reading: c.reading,
    english: c.english,
    example: c.example,
    level: c.level,
    mastery: c.mastery,
    tags: c.tags,
  }));

  const grammar = grammarRows.map(g => {
    let examples: { ja: string; reading?: string; en: string }[] = [];
    try {
      examples = JSON.parse(g.examples);
    } catch {
      examples = [];
    }
    return {
      id: g.id,
      level: g.level,
      category: g.category,
      pattern: g.pattern,
      english: g.english,
      explanation: g.explanation,
      examples,
    };
  });

  const reading = readingRows.map(r => {
    let questions: { promptJa: string; promptEn: string; choices: string[]; correctIndex: number; explanationEn: string }[] = [];
    let vocabHints: { ja: string; reading: string; en: string }[] = [];
    try {
      questions = JSON.parse(r.questions);
    } catch {}
    try {
      vocabHints = JSON.parse(r.vocabHints);
    } catch {}
    return {
      id: r.id,
      title: r.title,
      titleEn: r.titleEn,
      level: r.level,
      bodyJa: r.bodyJa,
      bodyEn: r.bodyEn,
      questions,
      vocabHints,
    };
  });

  return { vocab, grammar, reading };
}
