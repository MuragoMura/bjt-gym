"use client";

import { useMemo, useState } from "react";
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
  scenario: string;
  level: string;
  partKind: string;
  transcriptJa: string;
  transcriptEn: string;
  durationSec: number;
  questions: Question[];
};

/**
 * A single listening lesson card.
 * Collapses the transcript by default so the user listens/reads the scenario first,
 * then answers MCQ comprehension through LessonRunner.
 */
export function ListeningLessonCard({
  lesson,
  mode,
  category,
}: {
  lesson: Lesson;
  mode: string;
  category: string;
}) {
  const [transcriptHidden, setTranscriptHidden] = useState(true);
  const [englishHidden, setEnglishHidden] = useState(true);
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
        tag: `${lesson.level} · Listening`,
      })),
    [lesson],
  );

  return (
    <article className="rounded-3xl border border-[#2d2a26] bg-[#161513] p-6 sm:p-8 ink-wash space-y-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#5a5650]">
            {lesson.partKind === "BJT_LISTENING_READING" ? "Listening + Reading" : "Listening"}
          </p>
          <h3 className="mt-1 text-xl font-bold text-[#f5f0e6]">{lesson.title}</h3>
          <p className="text-xs text-[#9e9a90] mt-1">{lesson.scenario}</p>
        </div>
        <div className="shrink-0 flex flex-col items-end gap-1">
          <span className="rounded-full border border-[#4a6fa5]/30 bg-[#4a6fa5]/10 px-2 py-0.5 text-[10px] font-bold text-[#7aa3d1]">
            {lesson.level.replace("_", " · ")}
          </span>
          <span className="text-[10px] text-[#5a5650]">~{lesson.durationSec}s</span>
        </div>
      </div>

      {/* Audio placeholder — no asset, so show "speaker" guidance */}
      <div className="rounded-2xl border border-dashed border-[#2d2a26] bg-[#0c0b0a] p-6 text-center">
        <svg className="mx-auto h-8 w-8 text-[#5a5650] mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
        </svg>
        <p className="text-xs text-[#5a5650]">
          Read the transcript aloud at natural speed — no audio assets included locally.
        </p>
      </div>

      {/* Transcript (blurred for practice) */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs font-bold uppercase tracking-widest text-[#5a5650]">
            Japanese transcript
          </p>
          <button
            type="button"
            onClick={() => setTranscriptHidden(h => !h)}
            className="text-xs text-[#4a6fa5] hover:text-[#7aa3d1]"
          >
            {transcriptHidden ? "Show" : "Hide"}
          </button>
        </div>
        <div
          className={`rounded-xl border border-[#2d2a26] bg-[#0c0b0a] p-4 text-base text-[#f5f0e6] whitespace-pre-wrap leading-relaxed ${
            transcriptHidden ? "blur-sm select-none" : ""
          }`}
        >
          {lesson.transcriptJa}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs font-bold uppercase tracking-widest text-[#5a5650]">
            English translation
          </p>
          <button
            type="button"
            onClick={() => setEnglishHidden(h => !h)}
            className="text-xs text-[#c9a96e] hover:text-[#d4b87a]"
          >
            {englishHidden ? "Show" : "Hide"}
          </button>
        </div>
        {!englishHidden && (
          <div className="rounded-xl border border-[#2d2a26] bg-[#201e1b] p-4 text-sm text-[#9e9a90] whitespace-pre-wrap animate-fade-in-up">
            {lesson.transcriptEn}
          </div>
        )}
      </div>

      {started ? (
        <LessonRunner
          questions={questions}
          mode={mode}
          category={category}
          title={lesson.title}
        />
      ) : (
        <button
          type="button"
          onClick={() => setStarted(true)}
          disabled={lesson.questions.length === 0}
          className="rounded-xl bg-[#c84a3e] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#d4533e] disabled:opacity-40 transition-colors"
        >
          Answer {lesson.questions.length} comprehension question{lesson.questions.length === 1 ? "" : "s"} →
        </button>
      )}
    </article>
  );
}
