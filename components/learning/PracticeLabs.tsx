"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AutoRuby } from "@/components/AutoRuby";
import {
  audioCoachPrompts,
  bjtScenarios,
  canDoMissions,
  capstoneProjects,
  conversationRoleplays,
  dailyConversationInsights,
  eightHundredHourPlan,
  errorPatterns,
  examBlueprints,
  englishSpeakerTrapClinics,
  freeResponsePrompts,
  grammarContrasts,
  gradedVocabDecks,
  immersionAssignments,
  implementationTasks,
  japaneseReferenceInsights,
  kanjiComponentPaths,
  kanjiFocusCards,
  masteryRubrics,
  placementQuestions,
  pronunciationClinicCards,
  readingDissections,
  registerMatrixItems,
  sentenceSurgeryExercises,
  slangGuardrails,
  stageSentenceLadders,
  sourceBackedMethods,
  stageMaterialPacks,
  vocabularyProductionPacks,
  writingClinicPrompts,
} from "@/data/japanese/practice-labs";
import {
  getNextUnlockedModule,
  learningModules,
  stageMeta,
  stageOrder,
} from "@/data/japanese/modules";
import {
  clearWeakConceptTags,
  emptyProgress,
  loadProgress,
  savePlacementResult,
} from "@/lib/learning/storage";
import type {
  LearningProgress,
  LearningStage,
  PlacementResult,
  QuizQuestion,
} from "@/lib/learning/types";

type LabShellProps = {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
};

type LabQuestion = QuizQuestion & {
  stage: LearningStage;
  moduleId: string;
  moduleTitle: string;
};

const plannerStorageKey = "bjt-gym-800-hour-planner-v1";
const levelMaterialStorageKey = "bjt-gym-level-material-progress-v1";

function LabShell({ eyebrow, title, description, children, actions }: LabShellProps) {
  return (
    <main className="min-h-screen bg-[#07080d] px-6 py-10 text-white">
      <section className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <Link
              href="/course"
              className="text-sm font-semibold text-zinc-500 transition hover:text-cyan-200"
            >
              Back to course
            </Link>
            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
              {eyebrow}
            </p>
            <h1 className="mt-3 max-w-4xl text-4xl font-black tracking-tight md:text-6xl">
              {title}
            </h1>
            <p className="mt-5 max-w-3xl text-sm leading-7 text-zinc-400 md:text-base">
              {description}
            </p>
          </div>
          {actions && <div className="flex shrink-0 flex-wrap gap-3">{actions}</div>}
        </div>
        {children}
      </section>
    </main>
  );
}

function StagePill({ stage }: { stage: LearningStage }) {
  return (
    <span className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-zinc-300">
      {stageMeta[stage].shortLabel}
    </span>
  );
}

function rubyLevel(stage: LearningStage): "ALL" | "N5" | "N4" | "N3" | "BIZ" {
  if (stage === "N5" || stage === "SLANG_KANSAI" || stage === "N4" || stage === "BRIDGE") {
    return "ALL";
  }
  if (stage === "N3") return "N3";
  return "BIZ";
}

function normalizeJapanese(value: string) {
  return value
    .replace(/[。、．.!,！？?\s]/g, "")
    .replace(/[０-９]/g, (char) => String.fromCharCode(char.charCodeAt(0) - 0xfee0))
    .trim();
}

function getWeakReviewQuestions(tags: string[]): LabQuestion[] {
  const weak = new Set(tags);
  const questions: LabQuestion[] = [];
  const seen = new Set<string>();

  for (const learningModule of learningModules) {
    const push = (question: QuizQuestion) => {
      if (seen.has(question.id)) return;
      if (!question.conceptTags.some((tag) => weak.has(tag))) return;
      seen.add(question.id);
      questions.push({
        ...question,
        stage: learningModule.stage,
        moduleId: learningModule.id,
        moduleTitle: learningModule.title,
      });
    };

    learningModule.quiz.forEach(push);
    learningModule.steps.forEach((step) => {
      if (step.drill) push(step.drill);
    });
  }

  return questions.slice(0, 12);
}

export function TaskListPanel() {
  return (
    <LabShell
      eyebrow="Implementation Task List"
      title="Everything now has a destination."
      description="This page is the sprint checklist itself. Each item links to the production route that makes the curriculum feel playable instead of static."
      actions={
        <Link
          href="/course/placement"
          className="rounded-2xl bg-white px-5 py-3 text-sm font-black text-zinc-950 transition hover:bg-cyan-100"
        >
          Start diagnostic
        </Link>
      }
    >
      <div className="grid gap-4">
        {implementationTasks.map((task, index) => (
          <Link
            key={task.id}
            href={task.route}
            className="rounded-3xl border border-white/10 bg-white/[0.035] p-5 transition hover:-translate-y-0.5 hover:border-cyan-300/35 hover:bg-cyan-300/[0.06]"
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-black text-zinc-200">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="rounded-full border border-emerald-300/25 bg-emerald-300/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-emerald-100">
                    {task.status}
                  </span>
                </div>
                <h2 className="mt-3 text-2xl font-black">{task.title}</h2>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-zinc-400">{task.why}</p>
              </div>
              <span className="shrink-0 rounded-2xl border border-white/10 px-4 py-3 text-center text-sm font-bold text-zinc-200">
                Open tool
              </span>
            </div>
          </Link>
        ))}
      </div>
    </LabShell>
  );
}

export function DailyPlanner() {
  const [completedHours, setCompletedHours] = useState(0);

  useEffect(() => {
    const raw = window.localStorage.getItem(plannerStorageKey);
    if (raw) setCompletedHours(Number(raw) || 0);
  }, []);

  function updateHours(value: number) {
    const safeValue = Math.max(0, Math.min(800, value));
    setCompletedHours(safeValue);
    window.localStorage.setItem(plannerStorageKey, String(safeValue));
  }

  const currentPhase =
    eightHundredHourPlan.find(
      (phase) => completedHours >= phase.hourStart && completedHours < phase.hourEnd,
    ) ?? eightHundredHourPlan[eightHundredHourPlan.length - 1];
  const phasePercent = Math.round(
    ((completedHours - currentPhase.hourStart) /
      Math.max(1, currentPhase.hourEnd - currentPhase.hourStart)) *
      100,
  );

  return (
    <LabShell
      eyebrow="800-Hour Planner"
      title="Turn the whole course into today's work."
      description="The 800-hour path is split into actionable phases, daily non-negotiables, and output targets so study time always turns into usable Japanese."
      actions={
        <Link
          href={`/course/play/${currentPhase.moduleIds[0]}`}
          className="rounded-2xl bg-white px-5 py-3 text-sm font-black text-zinc-950 transition hover:bg-cyan-100"
        >
          Play current phase
        </Link>
      }
    >
      <div className="grid gap-5 lg:grid-cols-[360px_1fr]">
        <section className="rounded-3xl border border-white/10 bg-white/[0.035] p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-zinc-500">
            Hours logged
          </p>
          <div className="mt-4 flex items-end gap-3">
            <input
              type="number"
              min={0}
              max={800}
              value={completedHours}
              onChange={(event) => updateHours(Number(event.target.value))}
              className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-4xl font-black text-white outline-none focus:border-cyan-300/60"
            />
            <span className="pb-3 text-sm font-bold text-zinc-500">/ 800</span>
          </div>
          <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-cyan-300 transition-all"
              style={{ width: `${Math.min(100, Math.max(0, (completedHours / 800) * 100))}%` }}
            />
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3">
            {[30, 60, 90, 120].map((increment) => (
              <button
                key={increment}
                type="button"
                onClick={() => updateHours(completedHours + increment)}
                className="rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-3 text-sm font-bold text-zinc-200 transition hover:border-cyan-300/40 hover:text-white"
              >
                +{increment} min
              </button>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-cyan-300/20 bg-cyan-300/[0.06] p-6">
          <div className="flex flex-wrap items-center gap-2">
            <StagePill stage={currentPhase.stage} />
            <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs font-bold text-cyan-100">
              {Math.max(0, Math.min(100, phasePercent))}% through this phase
            </span>
          </div>
          <h2 className="mt-4 text-3xl font-black">{currentPhase.title}</h2>
          <p className="mt-3 leading-7 text-zinc-300">{currentPhase.focus}</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-200">
                Daily mix
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-zinc-300">
                {currentPhase.dailyNonNegotiables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-purple-200">
                Output target
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-zinc-300">
                {currentPhase.outputTargets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {eightHundredHourPlan.map((phase) => (
          <Link
            key={phase.id}
            href={`/course/play/${phase.moduleIds[0]}`}
            className={`rounded-3xl border p-5 transition hover:-translate-y-0.5 ${
              phase.id === currentPhase.id
                ? "border-cyan-300/40 bg-cyan-300/[0.07]"
                : "border-white/10 bg-white/[0.035] hover:border-white/20"
            }`}
          >
            <StagePill stage={phase.stage} />
            <h3 className="mt-4 text-xl font-black">{phase.title}</h3>
            <p className="mt-3 text-sm leading-6 text-zinc-400">{phase.focus}</p>
          </Link>
        ))}
      </div>
    </LabShell>
  );
}

export function PlacementDiagnostic() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<PlacementResult | null>(null);
  const allAnswered = placementQuestions.every((question) => answers[question.id]);

  function finishDiagnostic() {
    let score = 0;
    const stageScores: PlacementResult["stageScores"] = {};

    for (const question of placementQuestions) {
      const correct = answers[question.id] === question.correctChoiceId;
      if (correct) {
        score += 1;
        stageScores[question.stage] = (stageScores[question.stage] ?? 0) + 1;
      }
    }

    const firstMiss =
      placementQuestions.find((question) => answers[question.id] !== question.correctChoiceId) ??
      placementQuestions[placementQuestions.length - 1];
    const nextResult: PlacementResult = {
      completedAt: new Date().toISOString(),
      recommendedStage: firstMiss.stage,
      recommendedModuleId: firstMiss.recommendedModuleId,
      score,
      total: placementQuestions.length,
      percent: Math.round((score / placementQuestions.length) * 100),
      stageScores,
    };

    savePlacementResult(nextResult);
    setResult(nextResult);
  }

  return (
    <LabShell
      eyebrow="Placement Diagnostic"
      title="Find the right starting point."
      description="This checks the exact path from N5 to slang/Kansai, N4, Bridge, N3, N2, and BJT so the course can send the learner straight into useful material."
    >
      {result ? (
        <section className="rounded-3xl border border-emerald-300/25 bg-emerald-300/[0.08] p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-200">
            Diagnostic complete
          </p>
          <h2 className="mt-3 text-4xl font-black">{result.percent}%</h2>
          <p className="mt-3 text-zinc-300">
            Recommended start: {stageMeta[result.recommendedStage].label}
          </p>
          <Link
            href={`/course/play/${result.recommendedModuleId}`}
            className="mt-6 inline-flex rounded-2xl bg-white px-5 py-3 text-sm font-black text-zinc-950 transition hover:bg-cyan-100"
          >
            Start recommended module
          </Link>
        </section>
      ) : (
        <div className="grid gap-5">
          {placementQuestions.map((question, index) => (
            <section
              key={question.id}
              className="rounded-3xl border border-white/10 bg-white/[0.035] p-5"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-black text-zinc-200">
                  {index + 1}
                </span>
                <StagePill stage={question.stage} />
              </div>
              <h2 className="mt-4 text-xl font-black leading-8">
                <AutoRuby text={question.prompt} level={rubyLevel(question.stage)} />
              </h2>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {question.choices.map((choice) => {
                  const selected = answers[question.id] === choice.id;
                  return (
                    <button
                      key={choice.id}
                      type="button"
                      onClick={() =>
                        setAnswers((current) => ({ ...current, [question.id]: choice.id }))
                      }
                      className={`rounded-2xl border p-4 text-left transition ${
                        selected
                          ? "border-cyan-300/60 bg-cyan-300/15 text-white"
                          : "border-white/10 bg-black/25 text-zinc-300 hover:border-cyan-300/35"
                      }`}
                    >
                      <AutoRuby text={choice.text} level={rubyLevel(question.stage)} />
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
          <button
            type="button"
            disabled={!allAnswered}
            onClick={finishDiagnostic}
            className="rounded-2xl bg-white px-5 py-4 text-sm font-black uppercase tracking-[0.18em] text-zinc-950 transition hover:bg-cyan-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Finish diagnostic
          </button>
        </div>
      )}
    </LabShell>
  );
}

export function WeakPointReview() {
  const [progress, setProgress] = useState<LearningProgress>(emptyProgress);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [finishedPercent, setFinishedPercent] = useState<number | null>(null);

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  const weakTags = Object.keys(progress.weakConceptTags);
  const weakTagKey = weakTags.join("|");
  const reviewQuestions = useMemo(
    () => getWeakReviewQuestions(weakTagKey ? weakTagKey.split("|") : []),
    [weakTagKey],
  );
  const allAnswered = reviewQuestions.length > 0 && reviewQuestions.every((q) => answers[q.id]);

  function finishReview() {
    const correct = reviewQuestions.filter((question) => answers[question.id] === question.correctChoiceId);
    const percent = Math.round((correct.length / reviewQuestions.length) * 100);
    setFinishedPercent(percent);
    if (percent >= 80) {
      setProgress(clearWeakConceptTags(weakTags));
    }
  }

  return (
    <LabShell
      eyebrow="Weak-Point Review"
      title="Retest the exact concepts you missed."
      description="Wrong quiz answers save concept tags. This page turns those tags into focused review instead of forcing a full module replay."
    >
      {weakTags.length === 0 || reviewQuestions.length === 0 ? (
        <section className="rounded-3xl border border-white/10 bg-white/[0.035] p-6">
          <h2 className="text-2xl font-black">No weak tags are saved yet.</h2>
          <p className="mt-3 max-w-2xl leading-7 text-zinc-400">
            Take a module test or the placement diagnostic. Missed concepts will appear here with targeted questions and clear after you pass the review.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/course/placement" className="rounded-2xl bg-white px-5 py-3 text-sm font-black text-zinc-950">
              Take diagnostic
            </Link>
            <Link href="/course" className="rounded-2xl border border-white/10 px-5 py-3 text-sm font-bold text-zinc-200">
              Open course
            </Link>
          </div>
        </section>
      ) : (
        <div className="grid gap-5">
          <section className="rounded-3xl border border-amber-300/25 bg-amber-300/[0.07] p-5">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-100">
              Active weak concepts
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {weakTags.map((tag) => (
                <span key={tag} className="rounded-full bg-amber-300/10 px-3 py-1 text-sm font-bold text-amber-100">
                  {tag} x {progress.weakConceptTags[tag]}
                </span>
              ))}
            </div>
            {finishedPercent !== null && (
              <p className="mt-4 text-sm font-semibold text-zinc-200">
                Review score: {finishedPercent}%. {finishedPercent >= 80 ? "Weak tags cleared." : "Keep the tags and replay the linked modules."}
              </p>
            )}
          </section>

          {reviewQuestions.map((question, index) => {
            const selected = answers[question.id];
            return (
              <section key={question.id} className="rounded-3xl border border-white/10 bg-white/[0.035] p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-black text-zinc-200">
                    {index + 1}
                  </span>
                  <StagePill stage={question.stage} />
                  <Link href={`/course/play/${question.moduleId}`} className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-cyan-100">
                    {question.moduleTitle}
                  </Link>
                </div>
                <h2 className="mt-4 text-xl font-black leading-8">
                  <AutoRuby text={question.prompt} level={rubyLevel(question.stage)} />
                </h2>
                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  {question.choices.map((choice) => (
                    <button
                      key={choice.id}
                      type="button"
                      onClick={() => setAnswers((current) => ({ ...current, [question.id]: choice.id }))}
                      className={`rounded-2xl border p-4 text-left transition ${
                        selected === choice.id
                          ? "border-purple-300/60 bg-purple-300/15 text-white"
                          : "border-white/10 bg-black/25 text-zinc-300 hover:border-purple-300/35"
                      }`}
                    >
                      <AutoRuby text={choice.text} level={rubyLevel(question.stage)} />
                    </button>
                  ))}
                </div>
              </section>
            );
          })}
          <button
            type="button"
            disabled={!allAnswered}
            onClick={finishReview}
            className="rounded-2xl bg-white px-5 py-4 text-sm font-black uppercase tracking-[0.18em] text-zinc-950 transition hover:bg-cyan-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Score weak-point review
          </button>
        </div>
      )}
    </LabShell>
  );
}

export function FreeResponseLab() {
  const [promptId, setPromptId] = useState(freeResponsePrompts[0].id);
  const [answer, setAnswer] = useState("");
  const activePrompt = freeResponsePrompts.find((prompt) => prompt.id === promptId) ?? freeResponsePrompts[0];
  const normalizedAnswer = normalizeJapanese(answer);
  const hits = activePrompt.requiredFragments.filter((fragment) =>
    normalizedAnswer.includes(normalizeJapanese(fragment)),
  );
  const exact = activePrompt.expectedJapanese.some((expected) =>
    normalizedAnswer.includes(normalizeJapanese(expected)),
  );

  return (
    <LabShell
      eyebrow="Free Response"
      title="Type Japanese, then inspect what is missing."
      description="Multiple choice is useful, but typed production is where English-speaker habits show up. These drills check required fragments and show a safe model answer."
    >
      <div className="grid gap-5 lg:grid-cols-[320px_1fr]">
        <aside className="space-y-3">
          {freeResponsePrompts.map((prompt) => (
            <button
              key={prompt.id}
              type="button"
              onClick={() => {
                setPromptId(prompt.id);
                setAnswer("");
              }}
              className={`w-full rounded-2xl border p-4 text-left transition ${
                prompt.id === promptId
                  ? "border-cyan-300/45 bg-cyan-300/[0.08]"
                  : "border-white/10 bg-white/[0.035] hover:border-white/20"
              }`}
            >
              <StagePill stage={prompt.stage} />
              <p className="mt-3 font-black">{prompt.title}</p>
            </button>
          ))}
        </aside>
        <section className="rounded-3xl border border-white/10 bg-white/[0.035] p-6">
          <div className="flex flex-wrap items-center gap-2">
            <StagePill stage={activePrompt.stage} />
            <Link href={`/course/play/${activePrompt.moduleId}`} className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-cyan-100">
              Linked module
            </Link>
          </div>
          <h2 className="mt-5 text-2xl font-black">{activePrompt.prompt}</h2>
          <textarea
            value={answer}
            onChange={(event) => setAnswer(event.target.value)}
            rows={6}
            className="mt-5 w-full rounded-2xl border border-white/10 bg-black/35 p-4 text-lg leading-8 text-white outline-none focus:border-cyan-300/50"
            placeholder="日本語で書いてください..."
          />
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-zinc-500">
                Required pieces
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {activePrompt.requiredFragments.map((fragment) => (
                  <span
                    key={fragment}
                    className={`rounded-full px-3 py-1 text-sm font-bold ${
                      hits.includes(fragment)
                        ? "bg-emerald-300/15 text-emerald-100"
                        : "bg-white/10 text-zinc-400"
                    }`}
                  >
                    <AutoRuby text={fragment} level={rubyLevel(activePrompt.stage)} />
                  </span>
                ))}
              </div>
              <p className="mt-4 text-sm text-zinc-400">
                {exact ? "Exact or near-exact answer detected." : `${hits.length}/${activePrompt.requiredFragments.length} required pieces found.`}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-200">
                Model answer
              </p>
              <p className="mt-3 text-xl font-black leading-9">
                <AutoRuby text={activePrompt.modelAnswer} level={rubyLevel(activePrompt.stage)} />
              </p>
              <p className="mt-3 text-sm leading-6 text-zinc-400">{activePrompt.explanation}</p>
            </div>
          </div>
        </section>
      </div>
    </LabShell>
  );
}

export function AudioShadowingCoach() {
  const [promptId, setPromptId] = useState(audioCoachPrompts[0].id);
  const activePrompt = audioCoachPrompts.find((prompt) => prompt.id === promptId) ?? audioCoachPrompts[0];

  function speak() {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(activePrompt.japanese);
    utterance.lang = "ja-JP";
    utterance.rate = 0.82;
    window.speechSynthesis.speak(utterance);
  }

  return (
    <LabShell
      eyebrow="Audio Coach"
      title="Train the sounds English speakers usually flatten."
      description="This uses browser speech output as a practice driver and gives concrete shadowing steps for mora timing, small っ, and formal workplace rhythm."
    >
      <div className="grid gap-5 lg:grid-cols-[320px_1fr]">
        <aside className="space-y-3">
          {audioCoachPrompts.map((prompt) => (
            <button
              key={prompt.id}
              type="button"
              onClick={() => setPromptId(prompt.id)}
              className={`w-full rounded-2xl border p-4 text-left transition ${
                prompt.id === promptId
                  ? "border-cyan-300/45 bg-cyan-300/[0.08]"
                  : "border-white/10 bg-white/[0.035] hover:border-white/20"
              }`}
            >
              <StagePill stage={prompt.stage} />
              <p className="mt-3 font-black">{prompt.title}</p>
            </button>
          ))}
        </aside>
        <section className="rounded-3xl border border-white/10 bg-white/[0.035] p-6">
          <div className="flex flex-wrap gap-2">
            <StagePill stage={activePrompt.stage} />
            <Link href={`/course/play/${activePrompt.moduleId}`} className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-cyan-100">
              Linked module
            </Link>
          </div>
          <p className="mt-6 text-3xl font-black leading-[1.7]">
            <AutoRuby text={activePrompt.japanese} level={rubyLevel(activePrompt.stage)} />
          </p>
          <p className="mt-2 text-sm leading-6 text-zinc-500">{activePrompt.reading}</p>
          <p className="mt-4 text-lg font-semibold text-zinc-200">{activePrompt.english}</p>
          <div className="mt-6 rounded-2xl border border-amber-300/25 bg-amber-300/[0.08] p-4">
            <p className="font-bold text-amber-100">{activePrompt.focus}</p>
          </div>
          <ol className="mt-6 grid gap-3 md:grid-cols-2">
            {activePrompt.shadowingSteps.map((step, index) => (
              <li key={step} className="rounded-2xl border border-white/10 bg-black/25 p-4 text-sm leading-6 text-zinc-300">
                <span className="font-black text-cyan-200">{index + 1}. </span>
                {step}
              </li>
            ))}
          </ol>
          <button
            type="button"
            onClick={speak}
            className="mt-6 rounded-2xl bg-white px-5 py-3 text-sm font-black text-zinc-950 transition hover:bg-cyan-100"
          >
            Play audio
          </button>
        </section>
      </div>
    </LabShell>
  );
}

export function KanjiEngine() {
  const [cardId, setCardId] = useState(kanjiFocusCards[0].id);
  const [revealed, setRevealed] = useState(false);
  const card = kanjiFocusCards.find((item) => item.id === cardId) ?? kanjiFocusCards[0];

  return (
    <LabShell
      eyebrow="Kanji Engine"
      title="Learn kanji through components, not brute-force staring."
      description="Each card connects shape, meaning, readings, compounds, common confusion, and a production prompt so kanji becomes usable vocabulary."
    >
      <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
        <aside className="grid gap-3">
          {kanjiFocusCards.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setCardId(item.id);
                setRevealed(false);
              }}
              className={`rounded-2xl border p-4 text-left transition ${
                item.id === cardId
                  ? "border-cyan-300/45 bg-cyan-300/[0.08]"
                  : "border-white/10 bg-white/[0.035] hover:border-white/20"
              }`}
            >
              <StagePill stage={item.stage} />
              <p className="mt-3 text-4xl font-black">{item.kanji}</p>
              <p className="mt-1 text-sm text-zinc-400">{item.meaning}</p>
            </button>
          ))}
        </aside>
        <section className="rounded-3xl border border-white/10 bg-white/[0.035] p-6">
          <div className="flex flex-wrap gap-2">
            <StagePill stage={card.stage} />
            <Link href={`/course/play/${card.moduleId}`} className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-cyan-100">
              Linked module
            </Link>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-[180px_1fr]">
            <div className="rounded-3xl border border-white/10 bg-black/30 p-6 text-center">
              <p className="text-8xl font-black">{card.kanji}</p>
              <p className="mt-3 text-sm text-zinc-400">{card.reading}</p>
              <p className="mt-2 text-lg font-bold">{card.meaning}</p>
            </div>
            <div>
              <p className="text-xl font-black">{card.americanMnemonic}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {card.components.map((component) => (
                  <span key={component} className="rounded-full bg-white/10 px-3 py-1 text-sm font-bold text-zinc-200">
                    {component}
                  </span>
                ))}
              </div>
              <p className="mt-5 rounded-2xl border border-red-300/25 bg-red-300/[0.07] p-4 text-sm leading-6 text-red-100">
                {card.commonConfusion}
              </p>
            </div>
          </div>
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {card.compounds.map((compound) => (
              <div key={compound.word} className="rounded-2xl border border-white/10 bg-black/25 p-4">
                <p className="text-2xl font-black">
                  <AutoRuby text={compound.word} level={rubyLevel(card.stage)} />
                </p>
                <p className="mt-1 text-sm text-zinc-500">{compound.reading}</p>
                <p className="mt-2 font-semibold text-zinc-200">{compound.meaning}</p>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setRevealed((current) => !current)}
            className="mt-6 rounded-2xl bg-white px-5 py-3 text-sm font-black text-zinc-950 transition hover:bg-cyan-100"
          >
            {revealed ? "Hide prompt" : "Show production prompt"}
          </button>
          {revealed && (
            <p className="mt-4 rounded-2xl border border-cyan-300/25 bg-cyan-300/[0.07] p-4 font-bold text-cyan-100">
              {card.prompt}
            </p>
          )}
        </section>
      </div>
    </LabShell>
  );
}

export function BjtScenarioSimulator() {
  const [scenarioId, setScenarioId] = useState(bjtScenarios[0].id);
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const scenario = bjtScenarios.find((item) => item.id === scenarioId) ?? bjtScenarios[0];
  const selectedChoice = scenario.choices.find((choice) => choice.id === selectedChoiceId);

  return (
    <LabShell
      eyebrow="BJT Simulator"
      title="Practice the workplace decision, not just the vocabulary."
      description="BJT performance depends on choosing tone, responsibility, next action, and business logic under pressure. These scenarios train that decision layer."
    >
      <div className="grid gap-5 lg:grid-cols-[320px_1fr]">
        <aside className="space-y-3">
          {bjtScenarios.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setScenarioId(item.id);
                setSelectedChoiceId(null);
              }}
              className={`w-full rounded-2xl border p-4 text-left transition ${
                item.id === scenarioId
                  ? "border-cyan-300/45 bg-cyan-300/[0.08]"
                  : "border-white/10 bg-white/[0.035] hover:border-white/20"
              }`}
            >
              <p className="font-black">{item.title}</p>
              <p className="mt-2 text-sm leading-6 text-zinc-400">{item.situation}</p>
            </button>
          ))}
        </aside>
        <section className="rounded-3xl border border-white/10 bg-white/[0.035] p-6">
          <Link href={`/course/play/${scenario.moduleId}`} className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-cyan-100">
            Linked module
          </Link>
          <h2 className="mt-5 text-2xl font-black">{scenario.title}</h2>
          <p className="mt-3 text-sm leading-7 text-zinc-400">{scenario.situation}</p>
          <p className="mt-5 rounded-2xl border border-white/10 bg-black/25 p-4 text-xl font-black leading-9">
            <AutoRuby text={scenario.contextJa} level="BIZ" />
          </p>
          <p className="mt-2 text-sm text-zinc-500">{scenario.reading}</p>
          <div className="mt-6 grid gap-3">
            {scenario.choices.map((choice) => {
              const selected = selectedChoiceId === choice.id;
              return (
                <button
                  key={choice.id}
                  type="button"
                  onClick={() => setSelectedChoiceId(choice.id)}
                  className={`rounded-2xl border p-4 text-left transition ${
                    selected
                      ? "border-purple-300/60 bg-purple-300/15"
                      : "border-white/10 bg-black/25 hover:border-purple-300/35"
                  }`}
                >
                  <p className="text-lg font-bold leading-8">
                    <AutoRuby text={choice.response} level="BIZ" />
                  </p>
                  <p className="mt-2 text-xs font-bold uppercase tracking-[0.16em] text-zinc-500">
                    {choice.tone}
                  </p>
                </button>
              );
            })}
          </div>
          {selectedChoice && (
            <div
              className={`mt-5 rounded-2xl border p-4 ${
                selectedChoice.id === scenario.bestChoiceId
                  ? "border-emerald-300/30 bg-emerald-300/[0.08] text-emerald-100"
                  : "border-amber-300/30 bg-amber-300/[0.08] text-amber-100"
              }`}
            >
              <p className="font-black">
                {selectedChoice.id === scenario.bestChoiceId ? "Best response" : "Not the best response"}
              </p>
              <p className="mt-2 text-sm leading-6">{selectedChoice.feedback}</p>
            </div>
          )}
        </section>
      </div>
    </LabShell>
  );
}

export function SlangGuardrails() {
  return (
    <LabShell
      eyebrow="Slang + Kansai Guardrails"
      title="Understand casual speech without damaging formal output."
      description="American learners often copy the most memorable casual phrase into the wrong setting. This page teaches recognition, replacement, and usage boundaries."
    >
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {slangGuardrails.map((item) => (
          <section key={item.id} className="rounded-3xl border border-white/10 bg-white/[0.035] p-5">
            <Link href={`/course/play/${item.moduleId}`} className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-cyan-100">
              Linked module
            </Link>
            <h2 className="mt-5 text-4xl font-black">
              <AutoRuby text={item.phrase} level="ALL" />
            </h2>
            <p className="mt-1 text-sm text-zinc-500">{item.reading}</p>
            <p className="mt-4 text-sm leading-6 text-zinc-300">{item.meaning}</p>
            <div className="mt-5 grid gap-3">
              <div className="rounded-2xl border border-emerald-300/25 bg-emerald-300/[0.07] p-4">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-100">
                  Safe
                </p>
                <p className="mt-2 text-sm leading-6 text-zinc-300">{item.safeContext}</p>
              </div>
              <div className="rounded-2xl border border-red-300/25 bg-red-300/[0.07] p-4">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-red-100">
                  Avoid
                </p>
                <p className="mt-2 text-sm leading-6 text-zinc-300">{item.unsafeContext}</p>
              </div>
              <div className="rounded-2xl border border-cyan-300/25 bg-cyan-300/[0.07] p-4">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-100">
                  Safer replacement
                </p>
                <p className="mt-2 text-sm leading-6 text-zinc-300">
                  <AutoRuby text={item.standardReplacement} level="ALL" />
                </p>
              </div>
            </div>
          </section>
        ))}
      </div>
      <section className="mt-8 rounded-3xl border border-white/10 bg-white/[0.035] p-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-100">
              Daily conversation instincts
            </p>
            <h2 className="mt-3 text-2xl font-black">
              The practical stuff most textbooks underteach.
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-zinc-400">
            These cards teach real-life conversation behavior: listening noises, soft refusal,
            compressed casual forms, repair phrases, workplace openers, and register-safe defaults.
          </p>
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {dailyConversationInsights.map((insight) => (
            <article key={insight.id} className="rounded-2xl border border-white/10 bg-black/25 p-5">
              <div className="flex flex-wrap gap-2">
                <StagePill stage={insight.stage} />
                <Link
                  href={`/course/play/${insight.moduleId}`}
                  className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-cyan-100 transition hover:border-cyan-300/40"
                >
                  Practice module
                </Link>
              </div>
              <h3 className="mt-4 text-xl font-black">{insight.title}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-400">{insight.everydaySituation}</p>
              <div className="mt-5 grid gap-3 md:grid-cols-2">
                <div className="rounded-2xl border border-red-300/20 bg-red-300/[0.06] p-4">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-red-100">
                    Textbook version
                  </p>
                  <p className="mt-2 text-sm leading-6 text-zinc-300">{insight.textbookVersion}</p>
                </div>
                <div className="rounded-2xl border border-emerald-300/20 bg-emerald-300/[0.06] p-4">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-100">
                    Real-life version
                  </p>
                  <p className="mt-2 text-sm leading-6 text-zinc-300">{insight.realLifeVersion}</p>
                </div>
              </div>
              <div className="mt-3 rounded-2xl border border-amber-300/20 bg-amber-300/[0.06] p-4">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-100">
                  American learner trap
                </p>
                <p className="mt-2 text-sm leading-6 text-zinc-300">{insight.americanTrap}</p>
              </div>
              <div className="mt-3 rounded-2xl border border-cyan-300/20 bg-cyan-300/[0.06] p-4">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-100">
                  Safe default
                </p>
                <p className="mt-2 text-sm leading-6 text-zinc-300">
                  <AutoRuby text={insight.safeDefault} level={rubyLevel(insight.stage)} />
                </p>
              </div>
              <div className="mt-4 grid gap-3">
                {insight.phrases.map((phrase) => (
                  <div key={phrase.japanese} className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
                    <p className="text-lg font-black leading-8">
                      <AutoRuby text={phrase.japanese} level={rubyLevel(insight.stage)} />
                    </p>
                    <p className="mt-1 text-xs text-zinc-500">{phrase.reading}</p>
                    <p className="mt-2 text-sm font-bold text-zinc-200">{phrase.english}</p>
                    <p className="mt-2 text-sm leading-6 text-zinc-400">{phrase.nuance}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 rounded-2xl border border-purple-300/20 bg-purple-300/[0.06] p-4 text-sm leading-6 text-purple-100">
                {insight.miniDrill}
              </p>
            </article>
          ))}
        </div>
      </section>
    </LabShell>
  );
}

export function CurriculumAtlas() {
  return (
    <LabShell
      eyebrow="Curriculum Atlas"
      title="The whole 800-hour system, clickable."
      description="This map shows every phase, module, tool, and output target so the learner always has a next action and never hits a decorative dead end."
      actions={
        <Link
          href="/course/planner"
          className="rounded-2xl bg-white px-5 py-3 text-sm font-black text-zinc-950 transition hover:bg-cyan-100"
        >
          Open planner
        </Link>
      }
    >
      <div className="grid gap-5">
        {eightHundredHourPlan.map((phase) => {
          const modules = learningModules.filter((learningModule) => learningModule.stage === phase.stage);
          const tools = implementationTasks.filter((task) => task.route !== "/course").slice(0, 12);

          return (
            <section key={phase.id} className="rounded-3xl border border-white/10 bg-white/[0.035] p-6">
              <div className="flex flex-wrap items-center gap-2">
                <StagePill stage={phase.stage} />
                <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-zinc-300">
                  Hours {phase.hourStart}-{phase.hourEnd}
                </span>
              </div>
              <h2 className="mt-4 text-3xl font-black">{phase.title}</h2>
              <p className="mt-3 max-w-4xl text-sm leading-7 text-zinc-400">{phase.focus}</p>

              <div className="mt-6 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
                  <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-200">
                    Guided modules
                  </p>
                  <div className="mt-4 grid gap-3 md:grid-cols-2">
                    {modules.map((learningModule) => (
                      <Link
                        key={learningModule.id}
                        href={`/course/play/${learningModule.id}`}
                        className="rounded-2xl border border-white/10 bg-white/[0.035] p-4 transition hover:border-cyan-300/40 hover:bg-cyan-300/[0.06]"
                      >
                        <p className="font-black">{learningModule.title}</p>
                        <p className="mt-2 text-xs leading-5 text-zinc-500">{learningModule.coachFocus}</p>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
                    <p className="text-sm font-bold uppercase tracking-[0.18em] text-purple-200">
                      Output proof
                    </p>
                    <ul className="mt-4 space-y-3 text-sm leading-6 text-zinc-300">
                      {phase.outputTargets.map((target) => (
                        <li key={target}>{target}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
                    <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-200">
                      Practice tools
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {tools.map((tool) => (
                        <Link
                          key={tool.id}
                          href={tool.route}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-bold text-zinc-300 transition hover:border-emerald-300/40 hover:text-white"
                        >
                          {tool.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </LabShell>
  );
}

export function GrammarContrastBank() {
  const [activeId, setActiveId] = useState(grammarContrasts[0].id);
  const active = grammarContrasts.find((item) => item.id === activeId) ?? grammarContrasts[0];

  return (
    <LabShell
      eyebrow="Grammar Contrast Bank"
      title="Learn the confusing pairs side by side."
      description="This bank is built for native English speakers: each contrast names the English trap, gives a better Japanese mental model, and links to a guided module."
    >
      <div className="grid gap-5 lg:grid-cols-[340px_1fr]">
        <aside className="space-y-3">
          {grammarContrasts.map((contrast) => (
            <button
              key={contrast.id}
              type="button"
              onClick={() => setActiveId(contrast.id)}
              className={`w-full rounded-2xl border p-4 text-left transition ${
                activeId === contrast.id
                  ? "border-cyan-300/45 bg-cyan-300/[0.08]"
                  : "border-white/10 bg-white/[0.035] hover:border-white/20"
              }`}
            >
              <StagePill stage={contrast.stage} />
              <p className="mt-3 text-lg font-black">{contrast.title}</p>
            </button>
          ))}
        </aside>

        <section className="rounded-3xl border border-white/10 bg-white/[0.035] p-6">
          <div className="flex flex-wrap items-center gap-2">
            <StagePill stage={active.stage} />
            <Link
              href={`/course/play/${active.moduleId}`}
              className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-cyan-100"
            >
              Play linked module
            </Link>
          </div>
          <h2 className="mt-5 text-3xl font-black">{active.title}</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-cyan-300/25 bg-cyan-300/[0.07] p-5">
              <p className="text-4xl font-black">
                <AutoRuby text={active.left} level={rubyLevel(active.stage)} />
              </p>
            </div>
            <div className="rounded-2xl border border-purple-300/25 bg-purple-300/[0.07] p-5">
              <p className="text-4xl font-black">
                <AutoRuby text={active.right} level={rubyLevel(active.stage)} />
              </p>
            </div>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-500">
                Plain English
              </p>
              <p className="mt-3 text-sm leading-6 text-zinc-300">{active.plainEnglish}</p>
            </div>
            <div className="rounded-2xl border border-amber-300/25 bg-amber-300/[0.07] p-4">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-100">
                English trap
              </p>
              <p className="mt-3 text-sm leading-6 text-zinc-300">{active.englishSpeakerTrap}</p>
            </div>
            <div className="rounded-2xl border border-emerald-300/25 bg-emerald-300/[0.07] p-4">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-100">
                Mental model
              </p>
              <p className="mt-3 text-sm leading-6 text-zinc-300">{active.mentalModel}</p>
            </div>
          </div>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {active.examples.map((example) => (
              <div key={example.japanese} className="rounded-2xl border border-white/10 bg-black/25 p-4">
                <p className="text-2xl font-black leading-10">
                  <AutoRuby text={example.japanese} level={rubyLevel(active.stage)} />
                </p>
                <p className="mt-1 text-sm text-zinc-500">{example.reading}</p>
                <p className="mt-3 font-semibold text-zinc-200">{example.english}</p>
                <p className="mt-2 text-sm leading-6 text-zinc-400">{example.note}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-2xl border border-white/10 bg-black/25 p-4">
            <p className="text-sm font-bold text-cyan-100">{active.quickTest}</p>
            <p className="mt-2 text-sm leading-6 text-zinc-300">{active.answer}</p>
          </div>
        </section>
      </div>
    </LabShell>
  );
}

export function VocabularyProductionPacks() {
  const [activeId, setActiveId] = useState(vocabularyProductionPacks[0].id);
  const active =
    vocabularyProductionPacks.find((pack) => pack.id === activeId) ?? vocabularyProductionPacks[0];

  return (
    <LabShell
      eyebrow="Vocabulary Production"
      title="Learn words inside sentences."
      description="These packs turn vocabulary into usable output: each word comes with a usage hint, sentence frame, and production challenge."
    >
      <div className="grid gap-5 lg:grid-cols-[320px_1fr]">
        <aside className="space-y-3">
          {vocabularyProductionPacks.map((pack) => (
            <button
              key={pack.id}
              type="button"
              onClick={() => setActiveId(pack.id)}
              className={`w-full rounded-2xl border p-4 text-left transition ${
                activeId === pack.id
                  ? "border-cyan-300/45 bg-cyan-300/[0.08]"
                  : "border-white/10 bg-white/[0.035] hover:border-white/20"
              }`}
            >
              <StagePill stage={pack.stage} />
              <p className="mt-3 font-black">{pack.title}</p>
            </button>
          ))}
        </aside>
        <section className="rounded-3xl border border-white/10 bg-white/[0.035] p-6">
          <div className="flex flex-wrap gap-2">
            <StagePill stage={active.stage} />
            <Link href={`/course/play/${active.moduleId}`} className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-cyan-100">
              Play linked module
            </Link>
          </div>
          <h2 className="mt-5 text-3xl font-black">{active.title}</h2>
          <p className="mt-3 text-sm leading-7 text-zinc-400">{active.goal}</p>
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {active.words.map((word) => (
              <div key={word.japanese} className="rounded-2xl border border-white/10 bg-black/25 p-4">
                <p className="text-2xl font-black">
                  <AutoRuby text={word.japanese} level={rubyLevel(active.stage)} />
                </p>
                <p className="mt-1 text-sm text-zinc-500">{word.reading}</p>
                <p className="mt-2 font-semibold text-zinc-200">{word.english}</p>
                <p className="mt-2 text-sm leading-6 text-zinc-400">{word.usageHint}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-cyan-300/25 bg-cyan-300/[0.07] p-4">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-100">
                Sentence frames
              </p>
              <div className="mt-4 space-y-3">
                {active.sentenceFrames.map((frame) => (
                  <p key={frame} className="rounded-xl bg-black/20 p-3 font-bold">
                    <AutoRuby text={frame} level={rubyLevel(active.stage)} />
                  </p>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-purple-300/25 bg-purple-300/[0.07] p-4">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-purple-100">
                Output challenge
              </p>
              <p className="mt-4 text-sm leading-7 text-zinc-300">{active.outputChallenge}</p>
            </div>
          </div>
        </section>
      </div>
    </LabShell>
  );
}

export function MockTestCenter() {
  const [stage, setStage] = useState<LearningStage>("N5");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const questions = useMemo(() => {
    const selectedModules = learningModules.filter((learningModule) => learningModule.stage === stage);
    return selectedModules
      .flatMap((learningModule) =>
        learningModule.quiz.map((question) => ({
          ...question,
          stage: learningModule.stage,
          moduleId: learningModule.id,
          moduleTitle: learningModule.title,
        })),
      )
      .slice(0, 10);
  }, [stage]);
  const correctCount = questions.filter((question) => answers[question.id] === question.correctChoiceId).length;
  const percent = questions.length === 0 ? 0 : Math.round((correctCount / questions.length) * 100);

  function resetForStage(nextStage: LearningStage) {
    setStage(nextStage);
    setAnswers({});
    setSubmitted(false);
  }

  return (
    <LabShell
      eyebrow="Mock Test Center"
      title="Prove the stage before moving on."
      description="This creates a mixed quiz from the guided module question bank for each stage. It is intentionally lightweight so it can be used often."
    >
      <div className="mb-5 flex flex-wrap gap-2">
        {stageOrder.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => resetForStage(item)}
            className={`rounded-full border px-4 py-2 text-sm font-bold transition ${
              stage === item
                ? "border-cyan-300/60 bg-cyan-300/15 text-white"
                : "border-white/10 bg-white/[0.035] text-zinc-400 hover:border-white/20"
            }`}
          >
            {stageMeta[item].shortLabel}
          </button>
        ))}
      </div>
      {submitted && (
        <section className="mb-5 rounded-3xl border border-emerald-300/25 bg-emerald-300/[0.08] p-5">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-100">
            Score
          </p>
          <p className="mt-2 text-5xl font-black">{percent}%</p>
          <p className="mt-2 text-sm text-zinc-300">
            {correctCount} correct out of {questions.length}. {percent >= 80 ? "Stage pass." : "Review recommended before advancing."}
          </p>
        </section>
      )}
      <div className="grid gap-5">
        {questions.map((question, index) => {
          const selected = answers[question.id];
          const correct = selected === question.correctChoiceId;
          return (
            <section key={question.id} className="rounded-3xl border border-white/10 bg-white/[0.035] p-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-black text-zinc-200">
                  {index + 1}
                </span>
                <Link href={`/course/play/${question.moduleId}`} className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-cyan-100">
                  {question.moduleTitle}
                </Link>
                {submitted && (
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${correct ? "bg-emerald-300/15 text-emerald-100" : "bg-red-300/15 text-red-100"}`}>
                    {correct ? "Correct" : "Review"}
                  </span>
                )}
              </div>
              <h2 className="mt-4 text-xl font-black leading-8">
                <AutoRuby text={question.prompt} level={rubyLevel(stage)} />
              </h2>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {question.choices.map((choice) => {
                  const isSelected = selected === choice.id;
                  const isCorrect = choice.id === question.correctChoiceId;
                  return (
                    <button
                      key={choice.id}
                      type="button"
                      onClick={() => !submitted && setAnswers((current) => ({ ...current, [question.id]: choice.id }))}
                      className={`rounded-2xl border p-4 text-left transition ${
                        submitted && isCorrect
                          ? "border-emerald-300/50 bg-emerald-300/[0.1]"
                          : submitted && isSelected
                            ? "border-red-300/50 bg-red-300/[0.1]"
                            : isSelected
                              ? "border-cyan-300/60 bg-cyan-300/15"
                              : "border-white/10 bg-black/25 hover:border-cyan-300/35"
                      }`}
                    >
                      <AutoRuby text={choice.text} level={rubyLevel(stage)} />
                    </button>
                  );
                })}
              </div>
              {submitted && (
                <p className="mt-4 rounded-2xl border border-white/10 bg-black/25 p-4 text-sm leading-6 text-zinc-300">
                  {selected && selected !== question.correctChoiceId
                    ? question.wrongExplanations?.[selected] ?? question.explanation
                    : question.explanation}
                </p>
              )}
            </section>
          );
        })}
      </div>
      <button
        type="button"
        disabled={questions.some((question) => !answers[question.id])}
        onClick={() => setSubmitted(true)}
        className="mt-6 w-full rounded-2xl bg-white px-5 py-4 text-sm font-black uppercase tracking-[0.18em] text-zinc-950 transition hover:bg-cyan-100 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Submit mock test
      </button>
    </LabShell>
  );
}

export function MethodLibrary() {
  const [activeId, setActiveId] = useState(sourceBackedMethods[0].id);
  const active = sourceBackedMethods.find((method) => method.id === activeId) ?? sourceBackedMethods[0];

  return (
    <LabShell
      eyebrow="Method Library"
      title="The course logic, backed by better learning methods."
      description="This page documents the methods the course uses: can-do outcomes, situation-first lessons, shadowing, interleaving, retrieval, and business communication practice."
    >
      <div className="grid gap-5 lg:grid-cols-[360px_1fr]">
        <aside className="space-y-3">
          {sourceBackedMethods.map((method) => (
            <button
              key={method.id}
              type="button"
              onClick={() => setActiveId(method.id)}
              className={`w-full rounded-2xl border p-4 text-left transition ${
                activeId === method.id
                  ? "border-cyan-300/45 bg-cyan-300/[0.08]"
                  : "border-white/10 bg-white/[0.035] hover:border-white/20"
              }`}
            >
              <p className="font-black">{method.title}</p>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.16em] text-zinc-500">
                {method.sourceLabel}
              </p>
            </button>
          ))}
        </aside>
        <section className="rounded-3xl border border-white/10 bg-white/[0.035] p-6">
          <a
            href={active.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-cyan-100 transition hover:border-cyan-300/40"
          >
            Source: {active.sourceLabel}
          </a>
          <h2 className="mt-5 text-3xl font-black">{active.title}</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-cyan-300/25 bg-cyan-300/[0.07] p-5">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-100">
                Reusable insight
              </p>
              <p className="mt-3 leading-7 text-zinc-300">{active.insight}</p>
            </div>
            <div className="rounded-2xl border border-emerald-300/25 bg-emerald-300/[0.07] p-5">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-100">
                How the app uses it
              </p>
              <p className="mt-3 leading-7 text-zinc-300">{active.appApplication}</p>
            </div>
          </div>
          <div className="mt-5 rounded-2xl border border-white/10 bg-black/25 p-5">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-purple-100">
              Drills
            </p>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              {active.drills.map((drill) => (
                <p key={drill} className="rounded-xl bg-white/[0.04] p-4 text-sm leading-6 text-zinc-300">
                  {drill}
                </p>
              ))}
            </div>
          </div>
        </section>
      </div>
      <section className="mt-8 rounded-3xl border border-white/10 bg-white/[0.035] p-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-100">
              Japanese-source translations
            </p>
            <h2 className="mt-3 text-2xl font-black">
              Dictionary and elementary-school ideas turned into English-speaker coaching.
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-zinc-400">
            These are original course adaptations from Japanese dictionaries, MEXT guidance,
            elementary 国語 remediation materials, official kanji references, and Bunkacho keigo guidance.
          </p>
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {japaneseReferenceInsights.map((insight) => (
            <article key={insight.id} className="rounded-2xl border border-white/10 bg-black/25 p-5">
              <div className="flex flex-wrap items-center gap-2">
                <StagePill stage={insight.stage} />
                <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-zinc-400">
                  {insight.sourceType.replace("-", " ")}
                </span>
              </div>
              <h3 className="mt-4 text-xl font-black">{insight.title}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={insight.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-cyan-100 transition hover:border-cyan-300/40"
                >
                  Source: {insight.sourceLabel}
                </a>
                <Link
                  href={`/course/play/${insight.moduleId}`}
                  className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-emerald-100 transition hover:border-emerald-300/40"
                >
                  Play linked module
                </Link>
              </div>
              <div className="mt-5 grid gap-3">
                <div className="rounded-2xl border border-cyan-300/20 bg-cyan-300/[0.06] p-4">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-100">
                    Japanese source idea
                  </p>
                  <p className="mt-2 text-sm leading-6 text-zinc-300">{insight.japaneseSourceIdea}</p>
                </div>
                <div className="rounded-2xl border border-emerald-300/20 bg-emerald-300/[0.06] p-4">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-100">
                    English-speaker translation
                  </p>
                  <p className="mt-2 text-sm leading-6 text-zinc-300">
                    {insight.englishSpeakerTranslation}
                  </p>
                </div>
                <div className="rounded-2xl border border-amber-300/20 bg-amber-300/[0.06] p-4">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-100">
                    Trap to avoid
                  </p>
                  <p className="mt-2 text-sm leading-6 text-zinc-300">{insight.textbookTrap}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-6 text-zinc-400">{insight.courseApplication}</p>
              <div className="mt-4 grid gap-2 md:grid-cols-3">
                {insight.drills.map((drill) => (
                  <p key={drill} className="rounded-xl bg-white/[0.04] p-3 text-xs leading-5 text-zinc-300">
                    {drill}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </LabShell>
  );
}

export function CanDoMissions() {
  const [activeId, setActiveId] = useState(canDoMissions[0].id);
  const active = canDoMissions.find((mission) => mission.id === activeId) ?? canDoMissions[0];

  return (
    <LabShell
      eyebrow="Can-Do Missions"
      title="Every study block ends in a real action."
      description="These missions translate grammar and vocabulary into usable situations: introductions, delays, goals, reports, and customer handling."
    >
      <div className="grid gap-5 lg:grid-cols-[340px_1fr]">
        <aside className="space-y-3">
          {canDoMissions.map((mission) => (
            <button
              key={mission.id}
              type="button"
              onClick={() => setActiveId(mission.id)}
              className={`w-full rounded-2xl border p-4 text-left transition ${
                activeId === mission.id
                  ? "border-cyan-300/45 bg-cyan-300/[0.08]"
                  : "border-white/10 bg-white/[0.035] hover:border-white/20"
              }`}
            >
              <StagePill stage={mission.stage} />
              <p className="mt-3 font-black">{mission.title}</p>
            </button>
          ))}
        </aside>
        <section className="rounded-3xl border border-white/10 bg-white/[0.035] p-6">
          <div className="flex flex-wrap gap-2">
            <StagePill stage={active.stage} />
            <Link href={`/course/play/${active.moduleId}`} className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-cyan-100">
              Play linked module
            </Link>
          </div>
          <h2 className="mt-5 text-3xl font-black">{active.title}</h2>
          <p className="mt-3 text-sm leading-7 text-zinc-400">{active.situation}</p>
          <div className="mt-5 rounded-2xl border border-emerald-300/25 bg-emerald-300/[0.07] p-5">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-100">
              Can-do
            </p>
            <p className="mt-3 text-lg font-bold leading-7 text-zinc-200">{active.canDo}</p>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-zinc-500">
                Prepare
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-zinc-300">
                {active.preparation.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-purple-300/25 bg-purple-300/[0.07] p-4">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-purple-100">
                Mission
              </p>
              <p className="mt-4 text-sm leading-7 text-zinc-300">{active.mission}</p>
            </div>
          </div>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {active.phrases.map((phrase) => (
              <div key={phrase.japanese} className="rounded-2xl border border-white/10 bg-black/25 p-4">
                <p className="text-2xl font-black leading-10">
                  <AutoRuby text={phrase.japanese} level={rubyLevel(active.stage)} />
                </p>
                <p className="mt-1 text-sm text-zinc-500">{phrase.reading}</p>
                <p className="mt-3 font-semibold text-zinc-200">{phrase.english}</p>
                <p className="mt-2 text-sm leading-6 text-zinc-400">{phrase.note}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </LabShell>
  );
}

export function PronunciationClinic() {
  const [activeId, setActiveId] = useState(pronunciationClinicCards[0].id);
  const active =
    pronunciationClinicCards.find((card) => card.id === activeId) ?? pronunciationClinicCards[0];

  function speak() {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(active.practiceLine);
    utterance.lang = "ja-JP";
    utterance.rate = 0.78;
    window.speechSynthesis.speak(utterance);
  }

  return (
    <LabShell
      eyebrow="Pronunciation Clinic"
      title="Fix the American accent habits that block listening."
      description="This clinic prioritizes mora timing, long vowels, small っ, ん, and phrase rhythm before advanced pitch work."
    >
      <div className="grid gap-5 lg:grid-cols-[340px_1fr]">
        <aside className="space-y-3">
          {pronunciationClinicCards.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => setActiveId(card.id)}
              className={`w-full rounded-2xl border p-4 text-left transition ${
                activeId === card.id
                  ? "border-cyan-300/45 bg-cyan-300/[0.08]"
                  : "border-white/10 bg-white/[0.035] hover:border-white/20"
              }`}
            >
              <StagePill stage={card.stage} />
              <p className="mt-3 font-black">{card.title}</p>
            </button>
          ))}
        </aside>
        <section className="rounded-3xl border border-white/10 bg-white/[0.035] p-6">
          <div className="flex flex-wrap gap-2">
            <StagePill stage={active.stage} />
            <Link href={`/course/play/${active.moduleId}`} className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-cyan-100">
              Play linked module
            </Link>
          </div>
          <h2 className="mt-5 text-3xl font-black">{active.title}</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-500">Problem</p>
              <p className="mt-3 text-sm leading-6 text-zinc-300">{active.problem}</p>
            </div>
            <div className="rounded-2xl border border-amber-300/25 bg-amber-300/[0.07] p-4">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-100">American habit</p>
              <p className="mt-3 text-sm leading-6 text-zinc-300">{active.americanHabit}</p>
            </div>
            <div className="rounded-2xl border border-emerald-300/25 bg-emerald-300/[0.07] p-4">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-100">Correction</p>
              <p className="mt-3 text-sm leading-6 text-zinc-300">{active.correction}</p>
            </div>
          </div>
          <p className="mt-6 rounded-2xl border border-white/10 bg-black/25 p-5 text-3xl font-black leading-[1.7]">
            <AutoRuby text={active.practiceLine} level={rubyLevel(active.stage)} />
          </p>
          <p className="mt-2 text-sm text-zinc-500">{active.reading}</p>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {active.drillSteps.map((step, index) => (
              <p key={step} className="rounded-2xl border border-white/10 bg-black/25 p-4 text-sm leading-6 text-zinc-300">
                <span className="font-black text-cyan-200">{index + 1}. </span>
                {step}
              </p>
            ))}
          </div>
          <button type="button" onClick={speak} className="mt-6 rounded-2xl bg-white px-5 py-3 text-sm font-black text-zinc-950 transition hover:bg-cyan-100">
            Play practice line
          </button>
        </section>
      </div>
    </LabShell>
  );
}

export function ImmersionLadder() {
  return (
    <LabShell
      eyebrow="Immersion Ladder"
      title="Use native material without drowning in it."
      description="Each assignment has a narrow task and proof-of-work. The point is active extraction, not passive exposure."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {immersionAssignments.map((assignment) => (
          <section key={assignment.id} className="rounded-3xl border border-white/10 bg-white/[0.035] p-5">
            <div className="flex flex-wrap gap-2">
              <StagePill stage={assignment.stage} />
              <Link href={`/course/play/${assignment.moduleId}`} className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-cyan-100">
                Linked module
              </Link>
            </div>
            <h2 className="mt-4 text-2xl font-black">{assignment.title}</h2>
            <p className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-zinc-500">
              {assignment.sourceType}
            </p>
            <p className="mt-4 text-sm leading-7 text-zinc-400">{assignment.whyItWorks}</p>
            <div className="mt-5 grid gap-3">
              {assignment.tasks.map((task, index) => (
                <p key={task} className="rounded-2xl border border-white/10 bg-black/25 p-4 text-sm leading-6 text-zinc-300">
                  <span className="font-black text-cyan-200">{index + 1}. </span>
                  {task}
                </p>
              ))}
            </div>
            <p className="mt-5 rounded-2xl border border-emerald-300/25 bg-emerald-300/[0.07] p-4 text-sm font-bold leading-6 text-emerald-100">
              Proof: {assignment.proofOfWork}
            </p>
          </section>
        ))}
      </div>
    </LabShell>
  );
}

export function ExamBlueprints() {
  const [activeId, setActiveId] = useState(examBlueprints[0].id);
  const active = examBlueprints.find((blueprint) => blueprint.id === activeId) ?? examBlueprints[0];

  return (
    <LabShell
      eyebrow="Exam Blueprints"
      title="Train what the exams actually measure."
      description="These blueprints connect official JLPT and BJT task formats to daily training behaviors, with warnings for common bad study habits."
    >
      <div className="grid gap-5 lg:grid-cols-[320px_1fr]">
        <aside className="space-y-3">
          {examBlueprints.map((blueprint) => (
            <button
              key={blueprint.id}
              type="button"
              onClick={() => setActiveId(blueprint.id)}
              className={`w-full rounded-2xl border p-4 text-left transition ${
                activeId === blueprint.id
                  ? "border-cyan-300/45 bg-cyan-300/[0.08]"
                  : "border-white/10 bg-white/[0.035] hover:border-white/20"
              }`}
            >
              <StagePill stage={blueprint.stage} />
              <p className="mt-3 font-black">{blueprint.title}</p>
            </button>
          ))}
        </aside>
        <section className="rounded-3xl border border-white/10 bg-white/[0.035] p-6">
          <a
            href={active.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-cyan-100 transition hover:border-cyan-300/40"
          >
            Source: {active.sourceLabel}
          </a>
          <h2 className="mt-5 text-3xl font-black">{active.title}</h2>
          <div className="mt-5 flex flex-wrap gap-2">
            {active.sections.map((section) => (
              <span key={section} className="rounded-full bg-white/10 px-3 py-1 text-sm font-bold text-zinc-200">
                {section}
              </span>
            ))}
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-emerald-300/25 bg-emerald-300/[0.07] p-5">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-100">
                Train this
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-zinc-300">
                {active.trainThis.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-red-300/25 bg-red-300/[0.07] p-5">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-red-100">
                Avoid this
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-zinc-300">
                {active.avoidThis.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {active.moduleIds.map((moduleId) => {
              const linkedModule = learningModules.find((item) => item.id === moduleId);
              return (
                <Link key={moduleId} href={`/course/play/${moduleId}`} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-sm font-bold text-cyan-100 transition hover:border-cyan-300/40">
                  {linkedModule?.title ?? moduleId}
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </LabShell>
  );
}

export function ErrorTaxonomyLab() {
  const [stage, setStage] = useState<LearningStage>("N5");
  const visiblePatterns = errorPatterns.filter((pattern) => pattern.stage === stage);

  return (
    <LabShell
      eyebrow="Error Taxonomy"
      title="Diagnose the habit behind the mistake."
      description="This is the learner-error map for native English speakers. It turns wrong answers into repair routines instead of vague advice to study more."
    >
      <div className="mb-5 flex flex-wrap gap-2">
        {stageOrder.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setStage(item)}
            className={`rounded-full border px-4 py-2 text-sm font-bold transition ${
              stage === item
                ? "border-cyan-300/60 bg-cyan-300/15 text-white"
                : "border-white/10 bg-white/[0.035] text-zinc-400 hover:border-white/20"
            }`}
          >
            {stageMeta[item].shortLabel}
          </button>
        ))}
      </div>
      <div className="grid gap-5">
        {visiblePatterns.map((pattern) => (
          <section key={pattern.id} className="rounded-3xl border border-white/10 bg-white/[0.035] p-6">
            <div className="flex flex-wrap gap-2">
              <StagePill stage={pattern.stage} />
              <Link href={`/course/play/${pattern.moduleId}`} className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-cyan-100">
                Repair module
              </Link>
            </div>
            <h2 className="mt-4 text-2xl font-black">{pattern.title}</h2>
            <p className="mt-3 text-sm leading-7 text-zinc-400">{pattern.symptom}</p>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-amber-300/25 bg-amber-300/[0.07] p-4">
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-amber-100">
                  Why Americans do it
                </p>
                <p className="mt-3 text-sm leading-6 text-zinc-300">{pattern.whyAmericansDoIt}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-zinc-500">
                  Wrong vs right
                </p>
                <p className="mt-3 text-lg font-black text-red-100">
                  <AutoRuby text={pattern.exampleWrong} level={rubyLevel(pattern.stage)} />
                </p>
                <p className="mt-2 text-lg font-black text-emerald-100">
                  <AutoRuby text={pattern.exampleRight} level={rubyLevel(pattern.stage)} />
                </p>
              </div>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-cyan-300/25 bg-cyan-300/[0.07] p-4">
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-100">
                  Diagnosis questions
                </p>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-zinc-300">
                  {pattern.diagnosisQuestions.map((question) => (
                    <li key={question}>{question}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-emerald-300/25 bg-emerald-300/[0.07] p-4">
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-100">
                  Repair routine
                </p>
                <ol className="mt-4 space-y-3 text-sm leading-6 text-zinc-300">
                  {pattern.repairRoutine.map((step, index) => (
                    <li key={step}>
                      <span className="font-black text-emerald-100">{index + 1}. </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>
        ))}
      </div>
    </LabShell>
  );
}

export function SentenceSurgeryLab() {
  const [activeId, setActiveId] = useState(sentenceSurgeryExercises[0].id);
  const [answer, setAnswer] = useState("");
  const [revealed, setRevealed] = useState(false);
  const active =
    sentenceSurgeryExercises.find((exercise) => exercise.id === activeId) ??
    sentenceSurgeryExercises[0];
  const normalizedAnswer = normalizeJapanese(answer);
  const hits = active.requiredFixes.filter((fix) => normalizedAnswer.includes(normalizeJapanese(fix)));

  return (
    <LabShell
      eyebrow="Sentence Surgery"
      title="Repair flawed Japanese like a coach would."
      description="The learner sees an intentionally flawed sentence, rewrites it, and checks whether the critical repairs are present."
    >
      <div className="grid gap-5 lg:grid-cols-[340px_1fr]">
        <aside className="space-y-3">
          {sentenceSurgeryExercises.map((exercise) => (
            <button
              key={exercise.id}
              type="button"
              onClick={() => {
                setActiveId(exercise.id);
                setAnswer("");
                setRevealed(false);
              }}
              className={`w-full rounded-2xl border p-4 text-left transition ${
                activeId === exercise.id
                  ? "border-cyan-300/45 bg-cyan-300/[0.08]"
                  : "border-white/10 bg-white/[0.035] hover:border-white/20"
              }`}
            >
              <StagePill stage={exercise.stage} />
              <p className="mt-3 font-black">{exercise.title}</p>
            </button>
          ))}
        </aside>
        <section className="rounded-3xl border border-white/10 bg-white/[0.035] p-6">
          <div className="flex flex-wrap gap-2">
            <StagePill stage={active.stage} />
            <Link href={`/course/play/${active.moduleId}`} className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-cyan-100">
              Repair module
            </Link>
          </div>
          <h2 className="mt-5 text-2xl font-black">{active.title}</h2>
          <p className="mt-4 rounded-2xl border border-red-300/25 bg-red-300/[0.07] p-5 text-2xl font-black leading-10 text-red-100">
            <AutoRuby text={active.flawedJapanese} level={rubyLevel(active.stage)} />
          </p>
          <p className="mt-2 text-sm text-zinc-500">{active.reading}</p>
          <p className="mt-3 text-sm leading-6 text-zinc-400">Intended meaning: {active.intendedMeaning}</p>
          <textarea
            value={answer}
            onChange={(event) => setAnswer(event.target.value)}
            rows={5}
            className="mt-5 w-full rounded-2xl border border-white/10 bg-black/35 p-4 text-lg leading-8 text-white outline-none focus:border-cyan-300/50"
            placeholder="Rewrite the sentence correctly..."
          />
          <div className="mt-4 flex flex-wrap gap-2">
            {active.requiredFixes.map((fix) => (
              <span
                key={fix}
                className={`rounded-full px-3 py-1 text-sm font-bold ${
                  hits.includes(fix) ? "bg-emerald-300/15 text-emerald-100" : "bg-white/10 text-zinc-400"
                }`}
              >
                <AutoRuby text={fix} level={rubyLevel(active.stage)} />
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setRevealed((current) => !current)}
            className="mt-5 rounded-2xl bg-white px-5 py-3 text-sm font-black text-zinc-950 transition hover:bg-cyan-100"
          >
            {revealed ? "Hide correction" : "Reveal correction"}
          </button>
          {revealed && (
            <div className="mt-5 rounded-2xl border border-emerald-300/25 bg-emerald-300/[0.07] p-5">
              <p className="text-2xl font-black text-emerald-100">
                <AutoRuby text={active.correctedJapanese} level={rubyLevel(active.stage)} />
              </p>
              <p className="mt-3 text-sm leading-6 text-zinc-300">{active.explanation}</p>
            </div>
          )}
        </section>
      </div>
    </LabShell>
  );
}

export function ReviewScheduler() {
  const [progress, setProgress] = useState<LearningProgress>(emptyProgress);

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  const now = Date.now();
  const dueMastery = Object.values(progress.moduleMastery).filter(
    (item) => item.retestDueAt && new Date(item.retestDueAt).getTime() <= now,
  );
  const weakTags = Object.entries(progress.weakConceptTags).sort((a, b) => b[1] - a[1]);
  const nextModule = getNextUnlockedModule(progress.completedModuleIds);
  const weakModules = weakTags
    .map(([tag]) =>
      learningModules.find(
        (learningModule) =>
          learningModule.tags.includes(tag) ||
          learningModule.steps.some((step) => step.conceptTags?.includes(tag)) ||
          learningModule.quiz.some((question) => question.conceptTags.includes(tag)),
      ),
    )
    .filter((learningModule): learningModule is NonNullable<typeof learningModule> => Boolean(learningModule))
    .slice(0, 4);

  return (
    <LabShell
      eyebrow="Review Scheduler"
      title="Today’s queue from weak points and due retests."
      description="This pulls from local progress, due module retests, weak concept tags, and the next unlocked module so the learner gets a precise daily path."
    >
      <div className="grid gap-5 lg:grid-cols-3">
        <section className="rounded-3xl border border-cyan-300/25 bg-cyan-300/[0.07] p-5">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-100">
            1. Continue
          </p>
          <h2 className="mt-3 text-2xl font-black">{nextModule.title}</h2>
          <p className="mt-2 text-sm leading-6 text-zinc-300">{nextModule.coachFocus}</p>
          <Link href={`/course/play/${nextModule.id}`} className="mt-5 inline-flex rounded-2xl bg-white px-5 py-3 text-sm font-black text-zinc-950">
            Play next module
          </Link>
        </section>
        <section className="rounded-3xl border border-amber-300/25 bg-amber-300/[0.07] p-5">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-amber-100">
            2. Retest due
          </p>
          {dueMastery.length === 0 ? (
            <p className="mt-3 text-sm leading-6 text-zinc-300">No due retests right now.</p>
          ) : (
            <div className="mt-4 space-y-3">
              {dueMastery.map((item) => {
                const dueModule = learningModules.find((candidate) => candidate.id === item.moduleId);
                return (
                  <Link key={item.moduleId} href={`/course/play/${item.moduleId}`} className="block rounded-2xl border border-white/10 bg-black/25 p-4 transition hover:border-amber-300/35">
                    <p className="font-black">{dueModule?.title ?? item.moduleId}</p>
                    <p className="mt-1 text-xs text-zinc-500">Last score {item.lastPercent}%</p>
                  </Link>
                );
              })}
            </div>
          )}
        </section>
        <section className="rounded-3xl border border-purple-300/25 bg-purple-300/[0.07] p-5">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-purple-100">
            3. Weak tags
          </p>
          {weakTags.length === 0 ? (
            <p className="mt-3 text-sm leading-6 text-zinc-300">No weak tags saved yet.</p>
          ) : (
            <div className="mt-4 flex flex-wrap gap-2">
              {weakTags.slice(0, 10).map(([tag, count]) => (
                <span key={tag} className="rounded-full bg-white/10 px-3 py-1 text-sm font-bold text-zinc-200">
                  {tag} x {count}
                </span>
              ))}
            </div>
          )}
          <Link href="/course/review" className="mt-5 inline-flex rounded-2xl border border-white/10 px-5 py-3 text-sm font-bold text-zinc-200">
            Open weak review
          </Link>
        </section>
      </div>
      <section className="mt-5 rounded-3xl border border-white/10 bg-white/[0.035] p-5">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-zinc-500">
          Focus modules from weak tags
        </p>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {(weakModules.length > 0 ? weakModules : [nextModule]).map((learningModule) => (
            <Link key={learningModule.id} href={`/course/play/${learningModule.id}`} className="rounded-2xl border border-white/10 bg-black/25 p-4 transition hover:border-cyan-300/35">
              <StagePill stage={learningModule.stage} />
              <p className="mt-3 font-black">{learningModule.title}</p>
              <p className="mt-2 text-sm leading-6 text-zinc-400">{learningModule.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </LabShell>
  );
}

export function MasteryRubricCenter() {
  const [activeStage, setActiveStage] = useState<LearningStage>("N5");
  const active = masteryRubrics.find((rubric) => rubric.stage === activeStage) ?? masteryRubrics[0];

  return (
    <LabShell
      eyebrow="Mastery Rubric"
      title="Know exactly when to advance."
      description="Each stage has proof tasks, warning signs, and module links so advancement is based on performance rather than vibes."
    >
      <div className="mb-5 flex flex-wrap gap-2">
        {masteryRubrics.map((rubric) => (
          <button
            key={rubric.id}
            type="button"
            onClick={() => setActiveStage(rubric.stage)}
            className={`rounded-full border px-4 py-2 text-sm font-bold transition ${
              activeStage === rubric.stage
                ? "border-cyan-300/60 bg-cyan-300/15 text-white"
                : "border-white/10 bg-white/[0.035] text-zinc-400 hover:border-white/20"
            }`}
          >
            {stageMeta[rubric.stage].shortLabel}
          </button>
        ))}
      </div>
      <section className="rounded-3xl border border-white/10 bg-white/[0.035] p-6">
        <StagePill stage={active.stage} />
        <h2 className="mt-4 text-3xl font-black">{active.title}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-emerald-300/25 bg-emerald-300/[0.07] p-4">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-100">
              Advance when
            </p>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-zinc-300">
              {active.canAdvanceWhen.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-red-300/25 bg-red-300/[0.07] p-4">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-red-100">
              Warning signs
            </p>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-zinc-300">
              {active.warningSigns.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-cyan-300/25 bg-cyan-300/[0.07] p-4">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-100">
              Proof tasks
            </p>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-zinc-300">
              {active.proofTasks.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {active.moduleIds.map((moduleId) => {
            const linkedModule = learningModules.find((candidate) => candidate.id === moduleId);
            return (
              <Link key={moduleId} href={`/course/play/${moduleId}`} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-sm font-bold text-cyan-100 transition hover:border-cyan-300/40">
                {linkedModule?.title ?? moduleId}
              </Link>
            );
          })}
        </div>
      </section>
    </LabShell>
  );
}

export function QualityControlDashboard() {
  const rows = learningModules.map((learningModule) => {
    const hasMistakeTrap = learningModule.steps.some((step) => step.type === "mistakeTrap");
    const hasContrast = learningModule.steps.some((step) => step.type === "contrast");
    const hasDrill = learningModule.steps.some((step) => step.drill);
    const hasSentenceBuilder = learningModule.steps.some((step) => step.sentenceBuilder);
    const hasCheckpoint = Boolean(learningModule.checkpointHref);
    const checks = [
      learningModule.steps.length >= 8,
      learningModule.quiz.length >= 4,
      learningModule.tags.length >= 4,
      hasMistakeTrap,
      hasContrast,
      hasDrill,
      hasSentenceBuilder,
      hasCheckpoint,
      learningModule.coachFocus.length >= 80,
    ];
    return {
      module: learningModule,
      hasMistakeTrap,
      hasContrast,
      hasDrill,
      hasSentenceBuilder,
      hasCheckpoint,
      score: checks.filter(Boolean).length,
      total: checks.length,
    };
  });
  const average = Math.round(
    rows.reduce((sum, row) => sum + row.score / row.total, 0) / Math.max(1, rows.length) * 100,
  );

  return (
    <LabShell
      eyebrow="Quality Control"
      title="Audit the course for real lesson depth."
      description="This page checks whether every guided module has enough steps, quizzes, tags, mistake traps, contrasts, drills, sentence building, and full-material links."
    >
      <section className="rounded-3xl border border-cyan-300/25 bg-cyan-300/[0.07] p-6">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-100">
          Overall robustness
        </p>
        <p className="mt-3 text-6xl font-black">{average}%</p>
        <p className="mt-2 text-sm text-zinc-400">{rows.length} guided modules audited.</p>
      </section>
      <div className="mt-6 grid gap-4">
        {rows.map((row) => {
          const percent = Math.round((row.score / row.total) * 100);
          return (
            <Link key={row.module.id} href={`/course/play/${row.module.id}`} className="rounded-3xl border border-white/10 bg-white/[0.035] p-5 transition hover:border-cyan-300/35">
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div>
                  <div className="flex flex-wrap gap-2">
                    <StagePill stage={row.module.stage} />
                    <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-zinc-300">
                      {percent}% complete anatomy
                    </span>
                  </div>
                  <h2 className="mt-3 text-xl font-black">{row.module.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-zinc-400">{row.module.coachFocus}</p>
                </div>
                <div className="flex shrink-0 flex-wrap gap-2 md:max-w-sm md:justify-end">
                  {[
                    ["8+ steps", row.module.steps.length >= 8],
                    ["4+ quiz", row.module.quiz.length >= 4],
                    ["mistake trap", row.hasMistakeTrap],
                    ["contrast", row.hasContrast],
                    ["drill", row.hasDrill],
                    ["builder", row.hasSentenceBuilder],
                    ["materials", row.hasCheckpoint],
                  ].map(([label, ok]) => (
                    <span
                      key={String(label)}
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        ok ? "bg-emerald-300/15 text-emerald-100" : "bg-red-300/15 text-red-100"
                      }`}
                    >
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </LabShell>
  );
}

export function LevelMaterialsLibrary() {
  const [activeStage, setActiveStage] = useState<LearningStage>("N5");
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const active =
    stageMaterialPacks.find((pack) => pack.stage === activeStage) ?? stageMaterialPacks[0];
  const activeLadders = stageSentenceLadders.filter((ladder) => ladder.stage === activeStage);
  const activeTrapClinics = englishSpeakerTrapClinics.filter((clinic) => clinic.stage === activeStage);
  const checklistItems = [...active.weeklyProtocol, ...active.outputMissions];
  const completedCount = checklistItems.filter((item) => checkedItems[`${active.id}:${item}`]).length;
  const completionPercent =
    checklistItems.length === 0 ? 0 : Math.round((completedCount / checklistItems.length) * 100);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(levelMaterialStorageKey);
      if (raw) setCheckedItems(JSON.parse(raw) as Record<string, boolean>);
    } catch {
      setCheckedItems({});
    }
  }, []);

  function toggleItem(item: string) {
    const key = `${active.id}:${item}`;
    setCheckedItems((current) => {
      const next = { ...current, [key]: !current[key] };
      window.localStorage.setItem(levelMaterialStorageKey, JSON.stringify(next));
      return next;
    });
  }

  return (
    <LabShell
      eyebrow="All-Level Materials"
      title="Dense material packs for every stage."
      description="This is the final content expansion layer: level-specific grammar, vocabulary, kanji, reading, listening, output missions, traps, weekly protocol, and module links."
      actions={
        <Link
          href={`/course/play/${active.moduleIds[0]}`}
          className="rounded-2xl bg-white px-5 py-3 text-sm font-black text-zinc-950 transition hover:bg-cyan-100"
        >
          Play this level
        </Link>
      }
    >
      <div className="mb-5 flex flex-wrap gap-2">
        {stageMaterialPacks.map((pack) => (
          <button
            key={pack.id}
            type="button"
            onClick={() => setActiveStage(pack.stage)}
            className={`rounded-full border px-4 py-2 text-sm font-bold transition ${
              activeStage === pack.stage
                ? "border-cyan-300/60 bg-cyan-300/15 text-white"
                : "border-white/10 bg-white/[0.035] text-zinc-400 hover:border-white/20"
            }`}
          >
            {stageMeta[pack.stage].shortLabel}
          </button>
        ))}
      </div>

      <section className="rounded-3xl border border-cyan-300/25 bg-cyan-300/[0.07] p-6">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-start">
          <div>
            <StagePill stage={active.stage} />
            <h2 className="mt-4 max-w-4xl text-4xl font-black">{active.title}</h2>
            <p className="mt-4 max-w-4xl text-sm leading-7 text-zinc-300">
              {active.learnerPromise}
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-black/25 p-5 md:min-w-44 md:text-right">
            <p className="text-5xl font-black">{completionPercent}%</p>
            <p className="mt-2 text-xs font-bold uppercase tracking-[0.16em] text-zinc-500">
              Protocol done
            </p>
          </div>
        </div>
      </section>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_360px]">
        <div className="space-y-5">
          <section className="rounded-3xl border border-white/10 bg-white/[0.035] p-5">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-100">
              Grammar goals
            </p>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {active.grammarGoals.map((goal) => (
                <p key={goal} className="rounded-2xl border border-white/10 bg-black/25 p-4 text-sm leading-6 text-zinc-300">
                  {goal}
                </p>
              ))}
            </div>
          </section>

          <section className="rounded-3xl border border-white/10 bg-white/[0.035] p-5">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-100">
              Vocabulary domains
            </p>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {active.vocabularyDomains.map((domain) => (
                <div key={domain.title} className="rounded-2xl border border-white/10 bg-black/25 p-4">
                  <h3 className="text-xl font-black">{domain.title}</h3>
                  <div className="mt-4 space-y-3">
                    {domain.words.map((word) => (
                      <div key={word.japanese} className="rounded-xl bg-white/[0.04] p-3">
                        <p className="text-lg font-black">
                          <AutoRuby text={word.japanese} level={rubyLevel(active.stage)} />
                        </p>
                        <p className="mt-1 text-xs text-zinc-500">{word.reading} / {word.english}</p>
                        <p className="mt-2 text-sm leading-6 text-zinc-300">{word.useItFor}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {activeLadders.length > 0 && (
            <section className="rounded-3xl border border-cyan-300/25 bg-cyan-300/[0.06] p-5">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-100">
                Sentence ladders
              </p>
              <div className="mt-4 space-y-5">
                {activeLadders.map((ladder) => (
                  <div key={ladder.id} className="rounded-3xl border border-white/10 bg-black/25 p-5">
                    <div className="flex flex-col justify-between gap-3 md:flex-row md:items-start">
                      <div>
                        <h3 className="text-2xl font-black">{ladder.title}</h3>
                        <p className="mt-2 text-sm font-bold text-cyan-100">{ladder.focus}</p>
                        <p className="mt-2 text-sm leading-6 text-zinc-400">{ladder.scaffoldNote}</p>
                      </div>
                      <Link
                        href={`/course/play/${ladder.linkedModuleId}`}
                        className="rounded-full border border-cyan-300/30 px-3 py-1 text-xs font-black text-cyan-100 transition hover:border-cyan-200"
                      >
                        Linked module
                      </Link>
                    </div>
                    <div className="mt-5 space-y-3">
                      {ladder.steps.map((step, index) => (
                        <div key={`${ladder.id}-${step.japanese}`} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full bg-cyan-300/15 px-3 py-1 text-xs font-black text-cyan-100">
                              Step {index + 1}
                            </span>
                            <span className="text-xs font-bold text-zinc-500">{step.english}</span>
                          </div>
                          <p className="mt-3 text-2xl font-black leading-[1.7]">
                            <AutoRuby text={step.japanese} level={rubyLevel(active.stage)} />
                          </p>
                          <p className="mt-1 text-xs text-zinc-500">
                            {step.reading}
                            {step.romaji ? ` / ${step.romaji}` : ""}
                          </p>
                          <p className="mt-3 text-sm leading-6 text-amber-100">{step.coachNote}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {activeTrapClinics.length > 0 && (
            <section className="rounded-3xl border border-red-300/25 bg-red-300/[0.06] p-5">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-red-100">
                English-speaker trap clinic
              </p>
              <div className="mt-4 grid gap-4">
                {activeTrapClinics.map((clinic) => (
                  <div key={clinic.id} className="rounded-3xl border border-white/10 bg-black/25 p-5">
                    <div className="flex flex-col justify-between gap-3 md:flex-row md:items-start">
                      <div>
                        <h3 className="text-2xl font-black">{clinic.title}</h3>
                        <p className="mt-3 text-sm leading-6 text-red-50">
                          <span className="font-black text-red-100">False English instinct: </span>
                          {clinic.falseEnglishInstinct}
                        </p>
                        <p className="mt-2 text-sm leading-6 text-zinc-300">
                          <span className="font-black text-zinc-100">Japanese reality: </span>
                          {clinic.japaneseReality}
                        </p>
                        <p className="mt-2 text-sm leading-6 text-cyan-100">
                          <span className="font-black">Repair move: </span>
                          {clinic.repairMove}
                        </p>
                      </div>
                      <Link
                        href={`/course/play/${clinic.linkedModuleId}`}
                        className="rounded-full border border-red-300/30 px-3 py-1 text-xs font-black text-red-100 transition hover:border-red-200"
                      >
                        Repair module
                      </Link>
                    </div>
                    <div className="mt-5 grid gap-3 md:grid-cols-2">
                      {clinic.miniPairs.map((pair) => (
                        <div key={`${clinic.id}-${pair.wrong}`} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                          <p className="text-xs font-black uppercase tracking-[0.16em] text-red-200">
                            Wrong instinct
                          </p>
                          <p className="mt-2 text-lg font-black leading-8">
                            <AutoRuby text={pair.wrong} level={rubyLevel(active.stage)} />
                          </p>
                          <p className="mt-4 text-xs font-black uppercase tracking-[0.16em] text-emerald-200">
                            Better
                          </p>
                          <p className="mt-2 text-lg font-black leading-8">
                            <AutoRuby text={pair.better} level={rubyLevel(active.stage)} />
                          </p>
                          <p className="mt-3 text-sm leading-6 text-zinc-300">{pair.why}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="rounded-3xl border border-white/10 bg-white/[0.035] p-5">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-purple-100">
              Kanji focus
            </p>
            <h3 className="mt-3 text-2xl font-black">{active.kanjiFocus.title}</h3>
            <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
              {active.kanjiFocus.items.map((item) => (
                <div key={`${item.kanji}-${item.reading}`} className="rounded-2xl border border-white/10 bg-black/25 p-4">
                  <p className="text-5xl font-black">{item.kanji}</p>
                  <p className="mt-2 text-sm text-zinc-500">{item.reading}</p>
                  <p className="mt-2 font-bold text-zinc-200">{item.meaning}</p>
                  <p className="mt-3 text-xs leading-5 text-amber-100">{item.warning}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="grid gap-5 md:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/[0.035] p-5">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-100">
                Reading tasks
              </p>
              <div className="mt-4 space-y-3">
                {active.readingTasks.map((task) => (
                  <p key={task} className="rounded-2xl border border-white/10 bg-black/25 p-4 text-sm leading-6 text-zinc-300">
                    {task}
                  </p>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.035] p-5">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-purple-100">
                Listening tasks
              </p>
              <div className="mt-4 space-y-3">
                {active.listeningTasks.map((task) => (
                  <p key={task} className="rounded-2xl border border-white/10 bg-black/25 p-4 text-sm leading-6 text-zinc-300">
                    {task}
                  </p>
                ))}
              </div>
            </div>
          </section>

          <section className="rounded-3xl border border-red-300/25 bg-red-300/[0.07] p-5">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-red-100">
              English-speaker warnings
            </p>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {active.englishSpeakerWarnings.map((warning) => (
                <p key={warning} className="rounded-2xl border border-red-300/20 bg-black/20 p-4 text-sm leading-6 text-red-50">
                  {warning}
                </p>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-5">
          <section className="rounded-3xl border border-white/10 bg-white/[0.035] p-5">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-100">
              Weekly protocol
            </p>
            <div className="mt-4 space-y-3">
              {active.weeklyProtocol.map((item) => {
                const key = `${active.id}:${item}`;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleItem(item)}
                    className={`w-full rounded-2xl border p-4 text-left text-sm leading-6 transition ${
                      checkedItems[key]
                        ? "border-emerald-300/40 bg-emerald-300/[0.1] text-emerald-50"
                        : "border-white/10 bg-black/25 text-zinc-300 hover:border-emerald-300/35"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </section>

          <section className="rounded-3xl border border-white/10 bg-white/[0.035] p-5">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-amber-100">
              Output missions
            </p>
            <div className="mt-4 space-y-3">
              {active.outputMissions.map((item) => {
                const key = `${active.id}:${item}`;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleItem(item)}
                    className={`w-full rounded-2xl border p-4 text-left text-sm leading-6 transition ${
                      checkedItems[key]
                        ? "border-amber-300/40 bg-amber-300/[0.1] text-amber-50"
                        : "border-white/10 bg-black/25 text-zinc-300 hover:border-amber-300/35"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </section>

          <section className="rounded-3xl border border-white/10 bg-white/[0.035] p-5">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-zinc-500">
              Linked modules
            </p>
            <div className="mt-4 space-y-3">
              {active.moduleIds.map((moduleId) => {
                const linkedModule = learningModules.find((candidate) => candidate.id === moduleId);
                return (
                  <Link
                    key={moduleId}
                    href={`/course/play/${moduleId}`}
                    className="block rounded-2xl border border-white/10 bg-black/25 p-4 transition hover:border-cyan-300/35"
                  >
                    <p className="font-black">{linkedModule?.title ?? moduleId}</p>
                    {linkedModule && (
                      <p className="mt-2 text-xs leading-5 text-zinc-500">{linkedModule.coachFocus}</p>
                    )}
                  </Link>
                );
              })}
            </div>
          </section>
        </aside>
      </div>
    </LabShell>
  );
}

export function AdaptiveCoachConsole() {
  const [progress, setProgress] = useState<LearningProgress>(emptyProgress);

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  const nextModule = getNextUnlockedModule(progress.completedModuleIds);
  const weakTags = Object.entries(progress.weakConceptTags).sort((a, b) => b[1] - a[1]);
  const dueRetests = Object.values(progress.moduleMastery).filter(
    (item) => item.retestDueAt && new Date(item.retestDueAt).getTime() <= Date.now(),
  );
  const levelPack = stageMaterialPacks.find((pack) => pack.stage === nextModule.stage) ?? stageMaterialPacks[0];
  const roleplay = conversationRoleplays.find((item) => item.stage === nextModule.stage) ?? conversationRoleplays[0];
  const capstone = capstoneProjects.find((item) => item.stage === nextModule.stage) ?? capstoneProjects[0];

  return (
    <LabShell
      eyebrow="Adaptive Coach"
      title="One exact hour of study."
      description="This console combines your next module, weak tags, due retests, output work, roleplay, and level material into a single coached session."
      actions={
        <Link href={`/course/play/${nextModule.id}`} className="rounded-2xl bg-white px-5 py-3 text-sm font-black text-zinc-950 transition hover:bg-cyan-100">
          Start next module
        </Link>
      }
    >
      <div className="grid gap-5 lg:grid-cols-3">
        <section className="rounded-3xl border border-cyan-300/25 bg-cyan-300/[0.07] p-5">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-100">0-20 min</p>
          <h2 className="mt-3 text-2xl font-black">{nextModule.title}</h2>
          <p className="mt-2 text-sm leading-6 text-zinc-300">{nextModule.coachFocus}</p>
          <Link href={`/course/play/${nextModule.id}`} className="mt-5 inline-flex rounded-2xl bg-white px-4 py-3 text-sm font-black text-zinc-950">
            Play
          </Link>
        </section>
        <section className="rounded-3xl border border-amber-300/25 bg-amber-300/[0.07] p-5">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-amber-100">20-35 min</p>
          <h2 className="mt-3 text-2xl font-black">Repair weak points</h2>
          {weakTags.length > 0 ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {weakTags.slice(0, 8).map(([tag, count]) => (
                <span key={tag} className="rounded-full bg-white/10 px-3 py-1 text-sm font-bold text-zinc-200">
                  {tag} x {count}
                </span>
              ))}
            </div>
          ) : (
            <p className="mt-3 text-sm leading-6 text-zinc-300">No weak tags yet. Use sentence surgery for deliberate errors.</p>
          )}
          <Link href={weakTags.length > 0 ? "/course/review" : "/course/sentence-surgery"} className="mt-5 inline-flex rounded-2xl border border-white/10 px-4 py-3 text-sm font-bold text-zinc-200">
            Open repair
          </Link>
        </section>
        <section className="rounded-3xl border border-purple-300/25 bg-purple-300/[0.07] p-5">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-purple-100">35-60 min</p>
          <h2 className="mt-3 text-2xl font-black">{capstone.title}</h2>
          <p className="mt-2 text-sm leading-6 text-zinc-300">{capstone.scenario}</p>
          <Link href="/course/capstones" className="mt-5 inline-flex rounded-2xl border border-white/10 px-4 py-3 text-sm font-bold text-zinc-200">
            Open capstone
          </Link>
        </section>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        <section className="rounded-3xl border border-white/10 bg-white/[0.035] p-5">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-zinc-500">Due retests</p>
          <p className="mt-3 text-4xl font-black">{dueRetests.length}</p>
          <Link href="/course/review-scheduler" className="mt-5 inline-flex rounded-2xl border border-white/10 px-4 py-3 text-sm font-bold text-zinc-200">
            Scheduler
          </Link>
        </section>
        <section className="rounded-3xl border border-white/10 bg-white/[0.035] p-5">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-zinc-500">Level material</p>
          <h2 className="mt-3 text-xl font-black">{levelPack.title}</h2>
          <Link href="/course/level-materials" className="mt-5 inline-flex rounded-2xl border border-white/10 px-4 py-3 text-sm font-bold text-zinc-200">
            Open pack
          </Link>
        </section>
        <section className="rounded-3xl border border-white/10 bg-white/[0.035] p-5">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-zinc-500">Roleplay</p>
          <h2 className="mt-3 text-xl font-black">{roleplay.title}</h2>
          <Link href="/course/roleplay" className="mt-5 inline-flex rounded-2xl border border-white/10 px-4 py-3 text-sm font-bold text-zinc-200">
            Practice
          </Link>
        </section>
      </div>
    </LabShell>
  );
}

export function CapstoneProjects() {
  const [activeStage, setActiveStage] = useState<LearningStage>("N5");
  const active = capstoneProjects.find((item) => item.stage === activeStage) ?? capstoneProjects[0];

  return (
    <LabShell eyebrow="Capstones" title="End every level with proof." description="Each capstone produces an artifact: writing, speech, analysis, or workplace response. This is how the course avoids passive completion.">
      <div className="mb-5 flex flex-wrap gap-2">
        {capstoneProjects.map((project) => (
          <button key={project.id} type="button" onClick={() => setActiveStage(project.stage)} className={`rounded-full border px-4 py-2 text-sm font-bold transition ${activeStage === project.stage ? "border-cyan-300/60 bg-cyan-300/15 text-white" : "border-white/10 bg-white/[0.035] text-zinc-400 hover:border-white/20"}`}>
            {stageMeta[project.stage].shortLabel}
          </button>
        ))}
      </div>
      <section className="rounded-3xl border border-white/10 bg-white/[0.035] p-6">
        <StagePill stage={active.stage} />
        <h2 className="mt-4 text-3xl font-black">{active.title}</h2>
        <p className="mt-3 text-sm leading-7 text-zinc-400">{active.scenario}</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-cyan-300/25 bg-cyan-300/[0.07] p-4">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-100">Deliverables</p>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-zinc-300">{active.deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div className="rounded-2xl border border-emerald-300/25 bg-emerald-300/[0.07] p-4">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-100">Rubric</p>
            <div className="mt-4 space-y-3">{active.rubric.map((row) => <div key={row.criterion} className="rounded-xl bg-black/20 p-3 text-sm leading-6"><p className="font-black">{row.criterion}</p><p className="mt-1 text-emerald-100">{row.excellent}</p><p className="mt-1 text-red-100">{row.needsWork}</p></div>)}</div>
          </div>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">{active.moduleIds.map((moduleId) => <Link key={moduleId} href={`/course/play/${moduleId}`} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-sm font-bold text-cyan-100">{learningModules.find((m) => m.id === moduleId)?.title ?? moduleId}</Link>)}</div>
      </section>
    </LabShell>
  );
}

export function ConversationRoleplayLab() {
  const [activeId, setActiveId] = useState(conversationRoleplays[0].id);
  const [choiceId, setChoiceId] = useState<string | null>(null);
  const active = conversationRoleplays.find((item) => item.id === activeId) ?? conversationRoleplays[0];
  const selected = active.learnerChoices.find((choice) => choice.id === choiceId);

  return (
    <LabShell eyebrow="Roleplay" title="Choose a response in context." description="Practice conversation decisions with coaching notes, not isolated phrases.">
      <div className="grid gap-5 lg:grid-cols-[320px_1fr]">
        <aside className="space-y-3">{conversationRoleplays.map((item) => <button key={item.id} type="button" onClick={() => { setActiveId(item.id); setChoiceId(null); }} className={`w-full rounded-2xl border p-4 text-left transition ${activeId === item.id ? "border-cyan-300/45 bg-cyan-300/[0.08]" : "border-white/10 bg-white/[0.035] hover:border-white/20"}`}><StagePill stage={item.stage} /><p className="mt-3 font-black">{item.title}</p></button>)}</aside>
        <section className="rounded-3xl border border-white/10 bg-white/[0.035] p-6">
          <div className="flex flex-wrap gap-2"><StagePill stage={active.stage} /><Link href={`/course/play/${active.moduleId}`} className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-cyan-100">Linked module</Link></div>
          <h2 className="mt-5 text-3xl font-black">{active.title}</h2>
          <p className="mt-2 text-sm leading-6 text-zinc-400">{active.setting}</p>
          <div className="mt-5 space-y-3">{active.turns.map((turn, index) => <div key={`${turn.speaker}-${index}`} className="rounded-2xl border border-white/10 bg-black/25 p-4"><p className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-500">{turn.speaker}</p><p className="mt-2 text-2xl font-black leading-10"><AutoRuby text={turn.japanese} level={rubyLevel(active.stage)} /></p><p className="mt-1 text-sm text-zinc-500">{turn.reading}</p><p className="mt-2 text-sm text-zinc-300">{turn.english}</p><p className="mt-2 text-sm text-cyan-100">{turn.coachingNote}</p></div>)}</div>
          <div className="mt-5 grid gap-3">{active.learnerChoices.map((choice) => <button key={choice.id} type="button" onClick={() => setChoiceId(choice.id)} className={`rounded-2xl border p-4 text-left transition ${choiceId === choice.id ? "border-purple-300/60 bg-purple-300/15" : "border-white/10 bg-black/25 hover:border-purple-300/35"}`}><p className="text-lg font-black leading-8"><AutoRuby text={choice.response} level={rubyLevel(active.stage)} /></p><p className="mt-1 text-xs text-zinc-500">{choice.reading}</p></button>)}</div>
          {selected && <div className={`mt-5 rounded-2xl border p-4 ${selected.best ? "border-emerald-300/25 bg-emerald-300/[0.07] text-emerald-100" : "border-amber-300/25 bg-amber-300/[0.07] text-amber-100"}`}><p className="font-black">{selected.best ? "Best response" : "Review this choice"}</p><p className="mt-2 text-sm leading-6">{selected.feedback}</p></div>}
        </section>
      </div>
    </LabShell>
  );
}

export function WritingClinic() {
  const [activeId, setActiveId] = useState(writingClinicPrompts[0].id);
  const [draft, setDraft] = useState("");
  const active = writingClinicPrompts.find((item) => item.id === activeId) ?? writingClinicPrompts[0];

  return (
    <LabShell eyebrow="Writing Clinic" title="Write, check, compare." description="Stage-specific writing prompts with checklists, model answers, and common-failure warnings.">
      <div className="grid gap-5 lg:grid-cols-[320px_1fr]">
        <aside className="space-y-3">{writingClinicPrompts.map((item) => <button key={item.id} type="button" onClick={() => { setActiveId(item.id); setDraft(""); }} className={`w-full rounded-2xl border p-4 text-left transition ${activeId === item.id ? "border-cyan-300/45 bg-cyan-300/[0.08]" : "border-white/10 bg-white/[0.035] hover:border-white/20"}`}><StagePill stage={item.stage} /><p className="mt-3 font-black">{item.title}</p></button>)}</aside>
        <section className="rounded-3xl border border-white/10 bg-white/[0.035] p-6">
          <div className="flex flex-wrap gap-2"><StagePill stage={active.stage} /><Link href={`/course/play/${active.moduleId}`} className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-cyan-100">Linked module</Link></div>
          <h2 className="mt-5 text-2xl font-black">{active.prompt}</h2>
          <textarea value={draft} onChange={(event) => setDraft(event.target.value)} rows={7} className="mt-5 w-full rounded-2xl border border-white/10 bg-black/35 p-4 text-lg leading-8 text-white outline-none focus:border-cyan-300/50" placeholder="Write your answer here..." />
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-cyan-300/25 bg-cyan-300/[0.07] p-4"><p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-100">Checklist</p><ul className="mt-4 space-y-3 text-sm leading-6 text-zinc-300">{active.checklist.map((item) => <li key={item}>{item}</li>)}</ul></div>
            <div className="rounded-2xl border border-emerald-300/25 bg-emerald-300/[0.07] p-4"><p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-100">Model</p><p className="mt-3 text-xl font-black leading-9"><AutoRuby text={active.modelAnswer} level={rubyLevel(active.stage)} /></p><p className="mt-2 text-sm text-zinc-500">{active.reading}</p><p className="mt-3 text-sm leading-6 text-red-100">{active.commonFailure}</p></div>
          </div>
        </section>
      </div>
    </LabShell>
  );
}

export function RegisterMatrix() {
  return (
    <LabShell eyebrow="Register Matrix" title="Say the same meaning at the right social distance." description="This table makes register visible: friend, teacher, workplace, and customer Japanese side by side.">
      <div className="grid gap-5">
        {registerMatrixItems.map((item) => (
          <section key={item.id} className="rounded-3xl border border-white/10 bg-white/[0.035] p-5">
            <div className="flex flex-wrap gap-2"><span className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-zinc-300">{item.meaning}</span><Link href={`/course/play/${item.moduleId}`} className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-cyan-100">Linked module</Link></div>
            <div className="mt-5 grid gap-3 md:grid-cols-4">
              {[["Friend", item.friend], ["Teacher", item.teacher], ["Workplace", item.workplace], ["Customer", item.customer]].map(([label, value]) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-black/25 p-4">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-500">{label}</p>
                  <p className="mt-3 text-xl font-black leading-8"><AutoRuby text={value} level="ALL" /></p>
                </div>
              ))}
            </div>
            <p className="mt-4 rounded-2xl border border-amber-300/25 bg-amber-300/[0.07] p-4 text-sm leading-6 text-amber-100">{item.warning}</p>
          </section>
        ))}
      </div>
    </LabShell>
  );
}

export function KanjiComponentLadder() {
  return (
    <LabShell eyebrow="Kanji Component Ladder" title="Learn kanji by reusable parts." description="This ladder groups kanji by component so new characters feel related instead of random.">
      <div className="grid gap-5 md:grid-cols-2">
        {kanjiComponentPaths.map((path) => (
          <section key={path.id} className="rounded-3xl border border-white/10 bg-white/[0.035] p-5">
            <p className="text-5xl font-black">{path.component}</p>
            <h2 className="mt-3 text-2xl font-black">{path.meaning}</h2>
            <p className="mt-3 text-sm leading-6 text-zinc-400">{path.memoryHook}</p>
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {path.examples.map((example) => (
                <div key={example.kanji} className="rounded-2xl border border-white/10 bg-black/25 p-4">
                  <p className="text-5xl font-black">{example.kanji}</p>
                  <p className="mt-2 text-sm text-zinc-500">{example.reading} / {example.meaning}</p>
                  <p className="mt-3 text-sm leading-6 text-zinc-300">{example.whyItMatters}</p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </LabShell>
  );
}

export function ReadingDissectionLab() {
  const [activeId, setActiveId] = useState(readingDissections[0].id);
  const active = readingDissections.find((item) => item.id === activeId) ?? readingDissections[0];

  return (
    <LabShell eyebrow="Reading Dissection" title="Read by sentence job, not word panic." description="Each passage is broken into parts, jobs, traps, and output tasks.">
      <div className="grid gap-5 lg:grid-cols-[320px_1fr]">
        <aside className="space-y-3">{readingDissections.map((item) => <button key={item.id} type="button" onClick={() => setActiveId(item.id)} className={`w-full rounded-2xl border p-4 text-left transition ${activeId === item.id ? "border-cyan-300/45 bg-cyan-300/[0.08]" : "border-white/10 bg-white/[0.035] hover:border-white/20"}`}><StagePill stage={item.stage} /><p className="mt-3 font-black">{item.title}</p></button>)}</aside>
        <section className="rounded-3xl border border-white/10 bg-white/[0.035] p-6">
          <div className="flex flex-wrap gap-2"><StagePill stage={active.stage} /><Link href={`/course/play/${active.moduleId}`} className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-cyan-100">Linked module</Link></div>
          <p className="mt-6 rounded-2xl border border-white/10 bg-black/25 p-5 text-2xl font-black leading-[1.8]"><AutoRuby text={active.passage} level={rubyLevel(active.stage)} /></p>
          <p className="mt-2 text-sm text-zinc-500">{active.reading}</p>
          <p className="mt-3 text-sm leading-6 text-zinc-300">{active.english}</p>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {active.sentenceMap.map((row) => <div key={row.part} className="rounded-2xl border border-white/10 bg-black/25 p-4"><p className="text-xl font-black"><AutoRuby text={row.part} level={rubyLevel(active.stage)} /></p><p className="mt-2 text-sm text-cyan-100">{row.job}</p><p className="mt-2 text-sm leading-6 text-amber-100">{row.learnerTrap}</p></div>)}
          </div>
          <div className="mt-5 grid gap-3 md:grid-cols-3">{active.tasks.map((task) => <p key={task} className="rounded-2xl border border-emerald-300/25 bg-emerald-300/[0.07] p-4 text-sm leading-6 text-emerald-50">{task}</p>)}</div>
        </section>
      </div>
    </LabShell>
  );
}

export function GradedVocabularyDecks() {
  const [activeStage, setActiveStage] = useState<LearningStage>("N5");
  const [activeCategory, setActiveCategory] = useState("All");
  const [showRomaji, setShowRomaji] = useState(true);
  const [focusedCardId, setFocusedCardId] = useState<string | null>(null);
  const active = gradedVocabDecks.find((deck) => deck.stage === activeStage) ?? gradedVocabDecks[0];
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(active.cards.map((card) => card.category ?? "Core")))],
    [active],
  );
  const visibleCards = useMemo(
    () =>
      activeCategory === "All"
        ? active.cards
        : active.cards.filter((card) => (card.category ?? "Core") === activeCategory),
    [active.cards, activeCategory],
  );
  const focusedCard =
    active.cards.find((card) => card.id === focusedCardId) ?? visibleCards[0] ?? active.cards[0];
  const romajiCount = active.cards.filter((card) => card.romaji || card.sampleRomaji).length;
  const averageDifficulty = Math.round(
    active.cards.reduce((sum, card) => sum + card.difficulty, 0) / Math.max(1, active.cards.length),
  );

  useEffect(() => {
    setActiveCategory("All");
    setFocusedCardId(null);
  }, [activeStage]);

  return (
    <LabShell
      eyebrow="Graded Vocabulary"
      title="Vocabulary that slowly removes the training wheels."
      description="N5 has hiragana and romaji. N4 starts fading romaji. Slang and Kansai-ben are recognition-first. Bridge and above use readings without romaji so kana and kanji become natural."
      actions={
        <Link
          href="/course/vocab-production"
          className="rounded-2xl border border-cyan-300/30 bg-cyan-300/[0.08] px-5 py-3 text-sm font-black text-cyan-50 transition hover:border-cyan-200"
        >
          Production drills
        </Link>
      }
    >
      <div className="mb-5 flex flex-wrap gap-2">
        {gradedVocabDecks.map((deck) => (
          <button
            key={deck.id}
            type="button"
            onClick={() => setActiveStage(deck.stage)}
            className={`rounded-full border px-4 py-2 text-sm font-bold transition ${
              activeStage === deck.stage
                ? "border-cyan-300/60 bg-cyan-300/15 text-white"
                : "border-white/10 bg-white/[0.035] text-zinc-400 hover:border-white/20"
            }`}
          >
            {stageMeta[deck.stage].shortLabel}
          </button>
        ))}
      </div>

      <section className="grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
        <div className="rounded-3xl border border-cyan-300/25 bg-cyan-300/[0.07] p-6">
          <StagePill stage={active.stage} />
          <h2 className="mt-4 text-3xl font-black">{active.title}</h2>
          <p className="mt-3 text-sm leading-7 text-zinc-300">{active.scaffoldNote}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-3 py-2 text-xs font-bold transition ${
                  activeCategory === category
                    ? "border-white/40 bg-white/15 text-white"
                    : "border-white/10 bg-black/20 text-zinc-400 hover:border-white/25"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <aside className="rounded-3xl border border-white/10 bg-white/[0.035] p-6">
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-zinc-500">
            Deck controls
          </p>
          <div className="mt-4 grid grid-cols-3 gap-3 text-center">
            <div className="rounded-2xl border border-white/10 bg-black/20 p-3">
              <p className="text-2xl font-black">{active.cards.length}</p>
              <p className="mt-1 text-xs text-zinc-500">cards</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/20 p-3">
              <p className="text-2xl font-black">D{averageDifficulty}</p>
              <p className="mt-1 text-xs text-zinc-500">avg</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/20 p-3">
              <p className="text-2xl font-black">{romajiCount}</p>
              <p className="mt-1 text-xs text-zinc-500">romaji</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowRomaji((current) => !current)}
            className="mt-4 w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm font-black text-zinc-100 transition hover:border-cyan-300/40"
          >
            {showRomaji ? "Hide romaji support" : "Show romaji support"}
          </button>
          <p className="mt-3 text-xs leading-5 text-zinc-500">
            Use romaji as a pronunciation checksum, then hide it and read the kana line first.
          </p>
        </aside>
      </section>

      {focusedCard && (
        <section className="mt-6 rounded-3xl border border-amber-300/25 bg-amber-300/[0.07] p-6">
          <div className="flex flex-wrap items-center gap-2">
            <StagePill stage={focusedCard.stage} />
            <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-zinc-300">
              {focusedCard.category ?? "Core"}
            </span>
            <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-zinc-300">
              D{focusedCard.difficulty}
            </span>
          </div>
          <div className="mt-5 grid gap-5 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="text-5xl font-black">
                <AutoRuby text={focusedCard.japanese} level={rubyLevel(focusedCard.stage)} />
              </p>
              <p className="mt-2 text-sm text-zinc-400">
                {focusedCard.reading}
                {showRomaji && focusedCard.romaji && focusedCard.romajiPhase !== "none"
                  ? ` / ${focusedCard.romaji}`
                  : ""}
              </p>
              <p className="mt-4 text-lg font-black text-zinc-100">
                {focusedCard.english}
              </p>
              <p className="mt-1 text-sm text-zinc-500">{focusedCard.partOfSpeech}</p>
            </div>
            <div className="space-y-3">
              {focusedCard.productionPrompt && (
                <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-200">
                    Produce it
                  </p>
                  <p className="mt-2 text-sm leading-6 text-zinc-100">
                    {focusedCard.productionPrompt}
                  </p>
                </div>
              )}
              {focusedCard.englishSpeakerHint && (
                <div className="rounded-2xl border border-cyan-300/25 bg-cyan-300/[0.07] p-4">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-200">
                    English speaker hint
                  </p>
                  <p className="mt-2 text-sm leading-6 text-cyan-50">
                    {focusedCard.englishSpeakerHint}
                  </p>
                </div>
              )}
              {focusedCard.mistakeTrap && (
                <div className="rounded-2xl border border-red-300/25 bg-red-300/[0.07] p-4">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-200">
                    Trap
                  </p>
                  <p className="mt-2 text-sm leading-6 text-red-50">
                    {focusedCard.mistakeTrap}
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {visibleCards.map((card) => {
          const cardShowsRomaji = showRomaji && card.romajiPhase !== "none";

          return (
          <button
            key={card.id}
            type="button"
            onClick={() => setFocusedCardId(card.id)}
            className={`rounded-3xl border p-5 text-left transition hover:-translate-y-0.5 ${
              focusedCard?.id === card.id
                ? "border-amber-300/55 bg-amber-300/[0.08]"
                : "border-white/10 bg-white/[0.035] hover:border-cyan-300/30"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-4xl font-black">
                  <AutoRuby text={card.japanese} level={rubyLevel(card.stage)} />
                </p>
                <p className="mt-2 text-sm text-zinc-500">
                  {card.reading}
                  {cardShowsRomaji && card.romaji ? ` / ${card.romaji}` : ""}
                </p>
              </div>
              <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-zinc-300">D{card.difficulty}</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-zinc-300">
                {card.category ?? "Core"}
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-zinc-300">
                {card.romajiPhase ?? (card.romaji ? "full" : "none")}
              </span>
            </div>
            <p className="mt-3 font-bold text-zinc-200">{card.english} / {card.partOfSpeech}</p>
            <div className="mt-4 rounded-2xl border border-white/10 bg-black/25 p-4">
              <p className="text-lg font-black leading-8"><AutoRuby text={card.sampleJapanese} level={rubyLevel(card.stage)} /></p>
              <p className="mt-1 text-xs text-zinc-500">{card.sampleReading}</p>
              {cardShowsRomaji && card.sampleRomaji && <p className="mt-1 text-xs text-zinc-600">{card.sampleRomaji}</p>}
              <p className="mt-2 text-sm text-zinc-300">{card.sampleEnglish}</p>
            </div>
            {card.collocations && card.collocations.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {card.collocations.slice(0, 3).map((item) => (
                  <span key={item} className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-zinc-400">
                    {item}
                  </span>
                ))}
              </div>
            )}
            <p className="mt-4 text-sm leading-6 text-cyan-100">{card.usageTip}</p>
          </button>
          );
        })}
      </div>
    </LabShell>
  );
}
