"use client";

import { useMemo } from "react";
import { LessonRunner, type LessonQuestion } from "./LessonRunner";

type Q = {
  promptJa: string;
  promptEn: string;
  choices: string[];
  correctIndex: number;
  explanationEn: string;
};

export function ReadingLessonRunner({
  passageId,
  title,
  level,
  questions,
}: {
  passageId: string;
  title: string;
  level: string;
  questions: Q[];
}) {
  const items: LessonQuestion[] = useMemo(
    () =>
      questions.map((q, i) => ({
        kind: "mcq" as const,
        id: `${passageId}-q${i}`,
        promptJa: q.promptJa,
        promptEn: q.promptEn,
        choices: q.choices,
        correctIndex: q.correctIndex,
        explanation: q.explanationEn,
        tag: `${level} · Reading`,
      })),
    [passageId, questions, level],
  );

  if (questions.length === 0) {
    return (
      <p className="text-sm text-[#9e9a90]">No questions attached to this passage.</p>
    );
  }

  return (
    <LessonRunner
      questions={items}
      mode="BJT_READING"
      category={`${level} Reading · ${title}`}
      title={title}
      autoRubyLevel={level === "N5" || level === "N4" ? "ALL" : level === "N3" ? "N3" : "BIZ"}
    />
  );
}
