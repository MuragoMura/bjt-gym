"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AutoRuby } from "@/components/AutoRuby";
import { getNextModule, stageMeta } from "@/data/japanese/modules";
import { scoreQuiz, isPassingScore } from "@/lib/learning/scoring";
import { markModuleStarted, saveModuleResult } from "@/lib/learning/storage";
import type { LearningModule, ModuleResult } from "@/lib/learning/types";
import { AnswerChoice } from "./AnswerChoice";
import { ProgressBar } from "./ProgressBar";
import { StepRenderer } from "./StepRenderer";

type ModulePlayerProps = {
  module: LearningModule;
};

type PlayerMode = "lesson" | "quiz" | "results";

function rubyLevel(stage: LearningModule["stage"]): "ALL" | "N5" | "N4" | "N3" | "BIZ" {
  if (stage === "N5" || stage === "SLANG_KANSAI" || stage === "N4" || stage === "BRIDGE") return "ALL";
  if (stage === "N3") return "N3";
  return "BIZ";
}

export function ModulePlayer({ module }: ModulePlayerProps) {
  const [mode, setMode] = useState<PlayerMode>("lesson");
  const [stepIndex, setStepIndex] = useState(0);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [revealed, setRevealed] = useState(false);
  const [finalResult, setFinalResult] = useState<ModuleResult | null>(null);

  const currentStep = module.steps[stepIndex];
  const currentQuizQuestion = module.quiz[quizIndex];
  const nextModule = getNextModule(module.id);

  useEffect(() => {
    markModuleStarted(module.id);
  }, [module.id]);

  const liveResult = useMemo(
    () =>
      scoreQuiz({
        moduleId: module.id,
        quiz: module.quiz,
        answers: quizAnswers,
      }),
    [module.id, module.quiz, quizAnswers],
  );

  function handleNextStep() {
    const isLastStep = stepIndex >= module.steps.length - 1;

    if (isLastStep) {
      setMode("quiz");
      setQuizIndex(0);
      setRevealed(false);
      return;
    }

    setStepIndex((current) => current + 1);
  }

  function handlePreviousStep() {
    setStepIndex((current) => Math.max(0, current - 1));
  }

  function handleSelectQuizAnswer(choiceId: string) {
    if (revealed || !currentQuizQuestion) return;

    setQuizAnswers((current) => ({
      ...current,
      [currentQuizQuestion.id]: choiceId,
    }));
  }

  function handleCheckQuizAnswer() {
    if (!currentQuizQuestion) return;
    const selected = quizAnswers[currentQuizQuestion.id];
    if (!selected) return;
    setRevealed(true);
  }

  function handleNextQuizQuestion() {
    const isLastQuestion = quizIndex >= module.quiz.length - 1;

    if (isLastQuestion) {
      const result = scoreQuiz({
        moduleId: module.id,
        quiz: module.quiz,
        answers: quizAnswers,
      });
      saveModuleResult(result);
      setFinalResult(result);
      setMode("results");
      return;
    }

    setQuizIndex((current) => current + 1);
    setRevealed(false);
  }

  function restartModule() {
    setMode("lesson");
    setStepIndex(0);
    setQuizIndex(0);
    setQuizAnswers({});
    setRevealed(false);
    setFinalResult(null);
    markModuleStarted(module.id);
  }

  if (mode === "results") {
    const result = finalResult ?? liveResult;
    const passed = isPassingScore(result.percent);

    return (
      <main className="min-h-screen bg-[#07080d] px-4 py-8 text-white">
        <div className="mx-auto max-w-3xl">
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/40 md:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-300">
              Module complete
            </p>
            <h1 className="mt-4 text-4xl font-black tracking-tight">
              {passed ? "Passed and saved" : "Review path saved"}
            </h1>
            <p className="mt-3 leading-7 text-zinc-300">
              Weak points are saved locally and will appear on the course
              dashboard for targeted review.
            </p>

            <div className="mt-6 rounded-3xl border border-cyan-300/20 bg-cyan-300/[0.08] p-6">
              <p className="text-7xl font-black">{result.percent}%</p>
              <p className="mt-2 text-zinc-300">
                {result.score} correct out of {result.total}
              </p>
            </div>

            {result.weakConceptTags.length > 0 && (
              <div className="mt-6 rounded-3xl border border-amber-300/25 bg-amber-300/[0.08] p-5">
                <p className="font-bold text-amber-100">Weak points saved</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {result.weakConceptTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-amber-300/25 bg-amber-300/10 px-3 py-1 text-sm font-semibold text-amber-100"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8 grid gap-3 md:grid-cols-2">
              {nextModule && (
                <Link
                  href={`/course/play/${nextModule.id}`}
                  className="rounded-2xl bg-white px-5 py-4 text-center font-bold text-zinc-950 transition hover:bg-cyan-100"
                >
                  Continue next module
                </Link>
              )}
              <button
                type="button"
                onClick={restartModule}
                className="rounded-2xl border border-white/15 bg-white/[0.03] px-5 py-4 font-semibold text-white transition hover:border-cyan-300/45"
              >
                Replay module
              </button>
              {module.checkpointHref && (
                <Link
                  href={module.checkpointHref}
                  className="rounded-2xl border border-white/15 bg-white/[0.03] px-5 py-4 text-center font-semibold text-white transition hover:border-amber-300/45"
                >
                  Open full materials
                </Link>
              )}
              <Link
                href="/course"
                className="rounded-2xl border border-white/15 bg-white/[0.03] px-5 py-4 text-center font-semibold text-white transition hover:border-white/35"
              >
                Back to course
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (mode === "quiz" && currentQuizQuestion) {
    const selectedChoiceId = quizAnswers[currentQuizQuestion.id];
    const isCorrect = selectedChoiceId === currentQuizQuestion.correctChoiceId;
    const explanation =
      revealed && selectedChoiceId && !isCorrect
        ? currentQuizQuestion.wrongExplanations?.[selectedChoiceId] ??
          currentQuizQuestion.explanation
        : currentQuizQuestion.explanation;

    return (
      <main className="min-h-screen bg-[#07080d] px-4 py-8 text-white">
        <div className="mx-auto max-w-3xl">
          <div className="mb-6 flex items-center justify-between gap-4">
            <Link
              href="/course"
              className="text-sm font-semibold text-zinc-500 transition hover:text-cyan-200"
            >
              Exit module
            </Link>
            <div className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-sm font-semibold text-zinc-300">
              Final test
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/40 md:p-8">
            <ProgressBar current={quizIndex + 1} total={module.quiz.length} />

            <div className="mt-8">
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-300">
                Final quiz
              </p>
              <h1 className="mt-4 text-3xl font-black tracking-tight text-white">
                <AutoRuby
                  text={currentQuizQuestion.prompt}
                  level={rubyLevel(module.stage)}
                />
              </h1>

              {currentQuizQuestion.japanese && (
                <p className="mt-4 rounded-2xl border border-white/10 bg-black/30 p-5 text-3xl font-black">
                  <AutoRuby
                    text={currentQuizQuestion.japanese}
                    level={rubyLevel(module.stage)}
                  />
                </p>
              )}

              <div className="mt-6 space-y-3">
                {currentQuizQuestion.choices.map((choice) => (
                  <AnswerChoice
                    key={choice.id}
                    id={choice.id}
                    text={choice.text}
                    selected={selectedChoiceId === choice.id}
                    correct={choice.id === currentQuizQuestion.correctChoiceId}
                    revealed={revealed}
                    stage={module.stage}
                    onSelect={handleSelectQuizAnswer}
                  />
                ))}
              </div>

              {revealed && (
                <div
                  className={`mt-6 rounded-2xl border p-5 ${
                    isCorrect
                      ? "border-emerald-300/35 bg-emerald-300/10 text-emerald-50"
                      : "border-red-300/35 bg-red-400/10 text-red-50"
                  }`}
                >
                  <p className="font-bold">{isCorrect ? "Correct" : "Not quite"}</p>
                  <p className="mt-2 leading-7 text-zinc-200">
                    <AutoRuby text={explanation} level={rubyLevel(module.stage)} />
                  </p>
                </div>
              )}

              <div className="mt-8">
                {!revealed ? (
                  <button
                    type="button"
                    disabled={!selectedChoiceId}
                    onClick={handleCheckQuizAnswer}
                    className="w-full rounded-2xl bg-white px-5 py-4 font-bold text-zinc-950 transition hover:bg-cyan-100 disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    Check answer
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleNextQuizQuestion}
                    className="w-full rounded-2xl bg-white px-5 py-4 font-bold text-zinc-950 transition hover:bg-cyan-100"
                  >
                    {quizIndex >= module.quiz.length - 1
                      ? "Finish module"
                      : "Next question"}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#07080d] px-4 py-8 text-white">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 flex items-center justify-between gap-4">
          <Link
            href="/course"
            className="text-sm font-semibold text-zinc-500 transition hover:text-cyan-200"
          >
            Exit module
          </Link>
          <div className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-sm font-semibold text-zinc-300">
            {stageMeta[module.stage].shortLabel} - {module.estimatedMinutes} min
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/40 md:p-8">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300">
              {module.title}
            </p>
            <p className="mt-2 text-sm leading-6 text-zinc-400">
              {module.coachFocus}
            </p>
          </div>

          <ProgressBar current={stepIndex + 1} total={module.steps.length} />

          <div className="mt-8 min-h-[460px]">
            <StepRenderer step={currentStep} stage={module.stage} />
          </div>

          <div className="mt-8 grid gap-3 md:grid-cols-[1fr_2fr]">
            <button
              type="button"
              onClick={handlePreviousStep}
              disabled={stepIndex === 0}
              className="rounded-2xl border border-white/15 bg-white/[0.03] px-5 py-4 font-semibold text-white transition hover:border-white/35 disabled:cursor-not-allowed disabled:opacity-35"
            >
              Back
            </button>
            <button
              type="button"
              onClick={handleNextStep}
              className="rounded-2xl bg-white px-5 py-4 font-bold text-zinc-950 transition hover:bg-cyan-100"
            >
              {stepIndex >= module.steps.length - 1 ? "Take module test" : "Next"}
            </button>
          </div>

          {module.checkpointHref && (
            <div className="mt-5 flex flex-wrap gap-4">
              <Link
                href={module.checkpointHref}
                className="text-sm font-semibold text-zinc-500 transition hover:text-amber-200"
              >
                Open the full checkpoint workspace
              </Link>
              <Link
                href="/course/coach"
                className="text-sm font-semibold text-zinc-500 transition hover:text-cyan-200"
              >
                English-speaker 800-hour guide
              </Link>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
