"use client";

import { useMemo, useState } from "react";
import { ChartRenderer } from "./ChartRenderer";
import { LessonRunner, type LessonQuestion } from "./LessonRunner";

type Question = {
  promptJa: string;
  promptEn: string;
  choices: string[];
  correctIndex: number;
  explanationEn: string;
};

type Lesson = {
  id: string;
  title: string;
  titleEn: string;
  description: string;
  scenario: string;
  chartType: "bar" | "line" | "pie";
  xLabel: string | null;
  yLabel: string | null;
  unit: string | null;
  data: { label: string; value: number }[];
  questions: Question[];
};

export function ChartLessonCard({ lesson }: { lesson: Lesson }) {
  const [started, setStarted] = useState(false);

  const questions: LessonQuestion[] = useMemo(
    () =>
      lesson.questions.map((q, i) => ({
        kind: "mcq" as const,
        id: `${lesson.id}-q${i}`,
        promptJa: q.promptJa,
        promptEn: q.promptEn,
        choices: q.choices,
        correctIndex: q.correctIndex,
        explanation: q.explanationEn,
        tag: "Chart",
      })),
    [lesson],
  );

  return (
    <article className="rounded-3xl border border-[#2d2a26] bg-[#161513] p-6 sm:p-8 ink-wash space-y-5">
      <div>
        <p className="text-[10px] font-bold uppercase tracking-widest text-[#5a5650]">Chart prompt</p>
        <h3 className="mt-1 text-xl font-bold text-[#f5f0e6]">{lesson.title}</h3>
        <p className="text-xs text-[#5a5650]">{lesson.titleEn}</p>
      </div>

      <div className="rounded-2xl border border-[#2d2a26] bg-[#0c0b0a] p-3">
        <ChartRenderer
          type={lesson.chartType}
          data={lesson.data}
          xLabel={lesson.xLabel}
          yLabel={lesson.yLabel}
          unit={lesson.unit}
        />
      </div>

      <div className="rounded-xl border border-[#2d2a26] bg-[#201e1b] p-4 text-sm text-[#9e9a90]">
        <p className="whitespace-pre-wrap">{lesson.description}</p>
      </div>

      {started ? (
        <LessonRunner
          questions={questions}
          mode="CHART_READING"
          category={`Charts · ${lesson.title}`}
          title="Chart comprehension"
        />
      ) : (
        <button
          type="button"
          onClick={() => setStarted(true)}
          className="rounded-xl bg-[#4a6fa5] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#5a7eb6] transition-colors"
        >
          Answer {lesson.questions.length} comprehension question{lesson.questions.length === 1 ? "" : "s"} →
        </button>
      )}
    </article>
  );
}
