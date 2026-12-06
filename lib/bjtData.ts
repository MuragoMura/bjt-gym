import { prisma } from "@/lib/prisma";

type ListeningQuestion = {
  promptJa: string;
  promptEn: string;
  choices: string[];
  correctIndex: number;
  explanationEn: string;
};

export type ListeningLessonLite = {
  id: string;
  title: string;
  scenario: string;
  level: string;
  partKind: string;
  transcriptJa: string;
  transcriptEn: string;
  durationSec: number;
  questions: ListeningQuestion[];
};

/**
 * Load listening lessons filtered by partKind.
 * Decodes the JSON questions column into strongly-typed rows.
 */
export async function loadListeningLessons(partKind: string): Promise<ListeningLessonLite[]> {
  const rows = await prisma.listeningLesson.findMany({
    where: { partKind },
    orderBy: [{ level: "asc" }, { createdAt: "asc" }],
  });

  return rows.map(r => {
    let questions: ListeningQuestion[] = [];
    try {
      questions = JSON.parse(r.questions);
    } catch {
      questions = [];
    }
    return {
      id: r.id,
      title: r.title,
      scenario: r.scenario,
      level: r.level,
      partKind: r.partKind,
      transcriptJa: r.transcriptJa,
      transcriptEn: r.transcriptEn,
      durationSec: r.durationSec,
      questions,
    };
  });
}
