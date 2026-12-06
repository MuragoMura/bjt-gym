"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  getNextUnlockedModule,
  getStageProgress,
  isModuleUnlocked,
  learningModules,
  stageMeta,
  stageOrder,
} from "@/data/japanese/modules";
import { implementationTasks } from "@/data/japanese/practice-labs";
import {
  emptyProgress,
  loadProgress,
  resetLearningProgress,
} from "@/lib/learning/storage";
import type { LearningModule, LearningProgress, LearningStage } from "@/lib/learning/types";

function findModuleForWeakTag(tag: string): LearningModule | undefined {
  return learningModules.find((learningModule) => {
    if (learningModule.tags.includes(tag)) return true;
    if (learningModule.steps.some((step) => step.conceptTags?.includes(tag))) return true;
    return learningModule.quiz.some((question) => question.conceptTags.includes(tag));
  });
}

function firstOpenModuleForStage(
  stage: LearningStage,
  completedModuleIds: string[],
): LearningModule {
  const stageModules = learningModules.filter((learningModule) => learningModule.stage === stage);
  return (
    stageModules.find((learningModule) => !completedModuleIds.includes(learningModule.id)) ??
    stageModules[stageModules.length - 1]
  );
}

export function CoursePlayerDashboard() {
  const [progress, setProgress] = useState<LearningProgress>(emptyProgress);

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  const nextModule = useMemo(
    () => getNextUnlockedModule(progress.completedModuleIds),
    [progress.completedModuleIds],
  );

  const completedCount = progress.completedModuleIds.length;
  const totalCount = learningModules.length;
  const percent =
    totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);
  const weakTags = Object.entries(progress.weakConceptTags)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);
  const courseTools = implementationTasks.filter((task) => task.route !== "/course");

  function handleReset() {
    setProgress(resetLearningProgress());
  }

  return (
    <section className="mt-10 rounded-[2rem] border border-white/10 bg-white/[0.035] p-6 shadow-2xl shadow-black/30 md:p-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
            Guided Player
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight md:text-5xl">
            Press Play and work through the full course.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-400">
            Every major step now has guided modules with explanations, examples,
            mistake traps, sentence building, quizzes, saved weak points, and
            links into the full checkpoint materials.
          </p>
        </div>

        <Link
          href={`/course/play/${nextModule.id}`}
          className="inline-flex shrink-0 items-center justify-center rounded-2xl bg-white px-6 py-4 text-sm font-black uppercase tracking-[0.18em] text-zinc-950 transition hover:bg-cyan-100"
        >
          Play next module
        </Link>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <Link
          href={`/course/play/${nextModule.id}`}
          className="rounded-3xl border border-white/10 bg-black/30 p-5 transition hover:border-cyan-300/45 hover:bg-cyan-300/[0.06]"
        >
          <p className="text-sm text-zinc-500">Guided progress</p>
          <p className="mt-2 text-4xl font-black">{percent}%</p>
          <p className="mt-2 text-sm text-zinc-400">
            {completedCount} of {totalCount} player modules complete
          </p>
        </Link>

        <Link
          href={`/course/play/${nextModule.id}`}
          className="rounded-3xl border border-white/10 bg-black/30 p-5 transition hover:border-emerald-300/45 hover:bg-emerald-300/[0.06] md:col-span-2"
        >
          <p className="text-sm text-zinc-500">Current module</p>
          <h3 className="mt-2 text-2xl font-black">{nextModule.title}</h3>
          <p className="mt-2 text-sm leading-6 text-zinc-400">
            {nextModule.coachFocus}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {nextModule.tags.slice(0, 7).map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-semibold text-zinc-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </Link>
      </div>

      {weakTags.length > 0 && (
        <div className="mt-6 rounded-3xl border border-amber-300/25 bg-amber-300/[0.07] p-5">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-200">
            Weak points
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {weakTags.map(([tag, count]) => {
              const weakModule = findModuleForWeakTag(tag) ?? nextModule;

              return (
                <Link
                  key={tag}
                  href={`/course/play/${weakModule.id}`}
                  className="rounded-full border border-amber-300/25 bg-amber-300/10 px-3 py-1 text-sm font-semibold text-amber-100 transition hover:border-amber-200 hover:bg-amber-300/20"
                >
                  {tag} x {count}
                </Link>
              );
            })}
          </div>
        </div>
      )}

      <div className="mt-8">
        <div className="mb-4 flex flex-col justify-between gap-2 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">
              Interactive Tools
            </p>
            <h3 className="mt-2 text-2xl font-black">Practice labs and course systems</h3>
          </div>
          <Link
            href="/course/tasks"
            className="text-sm font-bold text-cyan-200 transition hover:text-white"
          >
            View sprint task list
          </Link>
        </div>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {courseTools.map((task) => (
            <Link
              key={task.id}
              href={task.route}
              className="rounded-3xl border border-white/10 bg-black/25 p-4 transition hover:-translate-y-0.5 hover:border-emerald-300/35 hover:bg-emerald-300/[0.05]"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
                  {task.status}
                </p>
                <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-zinc-300">
                  Open
                </span>
              </div>
              <h4 className="mt-3 text-lg font-black">{task.title}</h4>
              <p className="mt-2 text-sm leading-6 text-zinc-400">{task.why}</p>
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        {stageOrder.map((stage) => {
          const stageProgress = getStageProgress(stage, progress.completedModuleIds);
          const targetModule = firstOpenModuleForStage(stage, progress.completedModuleIds);
          const stagePercent =
            stageProgress.total === 0
              ? 0
              : Math.round((stageProgress.completed / stageProgress.total) * 100);

          return (
            <Link
              key={stage}
              href={`/course/play/${targetModule.id}`}
              className="rounded-3xl border border-white/10 bg-black/25 p-4 transition hover:-translate-y-0.5 hover:border-cyan-300/35 hover:bg-cyan-300/[0.05]"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-500">
                {stageMeta[stage].shortLabel}
              </p>
              <p className="mt-3 text-2xl font-black">{stagePercent}%</p>
              <p className="mt-2 text-xs leading-5 text-zinc-400">
                {stageProgress.completed}/{stageProgress.total} modules
              </p>
            </Link>
          );
        })}
      </div>

      <div className="mt-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-purple-300">
            Full Guided Module Library
          </p>
          <h3 className="mt-3 text-2xl font-black">N5 to BJT 400+ player path</h3>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="text-left text-sm font-semibold text-zinc-500 transition hover:text-red-300 md:text-right"
        >
          Reset guided progress
        </button>
      </div>

      <div className="mt-6 space-y-8">
        {stageOrder.map((stage) => {
          const modules = learningModules.filter((learningModule) => learningModule.stage === stage);

          return (
            <div key={stage}>
              <div className="mb-3 flex flex-col justify-between gap-2 md:flex-row md:items-center">
                <div>
                  <h4 className="text-xl font-black">{stageMeta[stage].label}</h4>
                  <p className="mt-1 text-sm leading-6 text-zinc-500">
                    {stageMeta[stage].description}
                  </p>
                </div>
                <Link
                  href={`/course/play/${firstOpenModuleForStage(stage, progress.completedModuleIds).id}`}
                  className="text-sm font-bold text-cyan-200 transition hover:text-white"
                >
                  Play this step
                </Link>
              </div>

              <div className="grid gap-3">
                {modules.map((learningModule) => {
                  const completed = progress.completedModuleIds.includes(learningModule.id);
                  const started = progress.startedModuleIds.includes(learningModule.id);
                  const result = progress.moduleResults[learningModule.id];
                  const mastery = progress.moduleMastery[learningModule.id];
                  const unlocked = isModuleUnlocked(learningModule, progress.completedModuleIds);

                  return (
                    <div
                      key={learningModule.id}
                      className="rounded-3xl border border-white/10 bg-black/25 p-5 transition hover:border-white/20"
                    >
                      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-bold text-zinc-300">
                              {stageMeta[learningModule.stage].shortLabel}
                            </span>
                            <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-bold text-zinc-300">
                              {learningModule.skill}
                            </span>
                            {completed && (
                              <span className="rounded-full border border-emerald-300/25 bg-emerald-300/10 px-3 py-1 text-xs font-bold text-emerald-100">
                                Complete
                              </span>
                            )}
                            {!completed && started && (
                              <span className="rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3 py-1 text-xs font-bold text-cyan-100">
                                Started
                              </span>
                            )}
                            {!unlocked && (
                              <span className="rounded-full border border-amber-300/25 bg-amber-300/10 px-3 py-1 text-xs font-bold text-amber-100">
                                Sequence later
                              </span>
                            )}
                            {mastery && (
                              <span className="rounded-full border border-purple-300/25 bg-purple-300/10 px-3 py-1 text-xs font-bold capitalize text-purple-100">
                                {mastery.status}
                              </span>
                            )}
                          </div>
                          <h5 className="mt-3 text-xl font-black text-white">
                            {learningModule.title}
                          </h5>
                          <p className="mt-2 max-w-3xl text-sm leading-6 text-zinc-400">
                            {learningModule.description}
                          </p>
                          <p className="mt-2 max-w-3xl text-sm leading-6 text-zinc-500">
                            {learningModule.coachFocus}
                          </p>
                          <div className="mt-4 flex flex-wrap gap-2">
                            {learningModule.tags.slice(0, 8).map((tag) => (
                              <Link
                                key={tag}
                                href={`/course/play/${learningModule.id}`}
                                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-semibold text-zinc-300 transition hover:border-cyan-300/35 hover:text-white"
                              >
                                {tag}
                              </Link>
                            ))}
                          </div>
                        </div>

                        <div className="flex shrink-0 flex-col gap-2 md:min-w-44">
                          {result ? (
                            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-left md:text-right">
                              <p className="text-3xl font-black">{result.percent}%</p>
                              <p className="text-xs text-zinc-500">
                                {mastery?.status === "mastered" ? "Mastered" : "Last score"}
                              </p>
                              {mastery?.retestDueAt && (
                                <p className="mt-1 text-[11px] leading-4 text-amber-200">
                                  Retest {new Date(mastery.retestDueAt).toLocaleDateString()}
                                </p>
                              )}
                            </div>
                          ) : (
                            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-left md:text-right">
                              <p className="text-lg font-black">
                                {learningModule.estimatedMinutes} min
                              </p>
                              <p className="text-xs text-zinc-500">Guided time</p>
                            </div>
                          )}
                          <Link
                            href={`/course/play/${learningModule.id}`}
                            className="rounded-2xl bg-white px-4 py-3 text-center text-sm font-black text-zinc-950 transition hover:bg-cyan-100"
                          >
                            {completed ? "Replay" : unlocked ? "Play" : "Preview"}
                          </Link>
                          {learningModule.checkpointHref && (
                            <Link
                              href={learningModule.checkpointHref}
                              className="rounded-2xl border border-white/10 px-4 py-3 text-center text-sm font-semibold text-zinc-300 transition hover:border-amber-300/40 hover:text-amber-100"
                            >
                              Full materials
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
