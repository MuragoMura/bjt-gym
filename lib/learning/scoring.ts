import type { ModuleResult, QuizQuestion } from "./types";

export function scoreQuiz(params: {
  moduleId: string;
  quiz: QuizQuestion[];
  answers: Record<string, string>;
}): ModuleResult {
  const { moduleId, quiz, answers } = params;

  let correct = 0;
  const weakConceptTags: string[] = [];

  for (const question of quiz) {
    const selected = answers[question.id];

    if (selected === question.correctChoiceId) {
      correct += 1;
    } else {
      weakConceptTags.push(...question.conceptTags);
    }
  }

  const total = quiz.length;
  const percent = total === 0 ? 0 : Math.round((correct / total) * 100);

  return {
    moduleId,
    completedAt: new Date().toISOString(),
    score: correct,
    total,
    percent,
    weakConceptTags: Array.from(new Set(weakConceptTags)),
  };
}

export function isPassingScore(percent: number): boolean {
  return percent >= 80;
}
