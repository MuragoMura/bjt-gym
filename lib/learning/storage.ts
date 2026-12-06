"use client";

import type {
  LearningProgress,
  ModuleMastery,
  ModuleResult,
  PlacementResult,
} from "./types";

const STORAGE_KEY = "bjt-gym-guided-learning-progress-v1";

export const emptyProgress: LearningProgress = {
  startedModuleIds: [],
  completedModuleIds: [],
  moduleResults: {},
  moduleMastery: {},
  weakConceptTags: {},
  lastActiveModuleId: undefined,
  placementResult: undefined,
};

function normalizeProgress(progress: Partial<LearningProgress> | null): LearningProgress {
  return {
    startedModuleIds: progress?.startedModuleIds ?? [],
    completedModuleIds: progress?.completedModuleIds ?? [],
    moduleResults: progress?.moduleResults ?? {},
    moduleMastery: progress?.moduleMastery ?? {},
    weakConceptTags: progress?.weakConceptTags ?? {},
    lastActiveModuleId: progress?.lastActiveModuleId,
    placementResult: progress?.placementResult,
  };
}

export function loadProgress(): LearningProgress {
  if (typeof window === "undefined") return emptyProgress;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyProgress;
    return normalizeProgress(JSON.parse(raw) as Partial<LearningProgress>);
  } catch {
    return emptyProgress;
  }
}

export function saveProgress(progress: LearningProgress): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function markModuleStarted(moduleId: string): LearningProgress {
  const progress = loadProgress();
  const started = new Set(progress.startedModuleIds);
  started.add(moduleId);

  const next: LearningProgress = {
    ...progress,
    startedModuleIds: Array.from(started),
    lastActiveModuleId: moduleId,
  };

  saveProgress(next);
  return next;
}

export function saveModuleResult(result: ModuleResult): LearningProgress {
  const progress = loadProgress();
  const started = new Set(progress.startedModuleIds);
  const completed = new Set(progress.completedModuleIds);

  started.add(result.moduleId);
  if (result.percent >= 80) {
    completed.add(result.moduleId);
  }

  const nextWeakTags = { ...progress.weakConceptTags };
  for (const tag of result.weakConceptTags) {
    nextWeakTags[tag] = (nextWeakTags[tag] ?? 0) + 1;
  }

  const previousMastery = progress.moduleMastery[result.moduleId];
  const status: ModuleMastery["status"] =
    result.percent >= 90 && result.weakConceptTags.length === 0
      ? "mastered"
      : result.percent >= 80
        ? "passed"
        : "review";
  const retestDueAt =
    status === "mastered"
      ? undefined
      : new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();

  const next: LearningProgress = {
    startedModuleIds: Array.from(started),
    completedModuleIds: Array.from(completed),
    moduleResults: {
      ...progress.moduleResults,
      [result.moduleId]: result,
    },
    moduleMastery: {
      ...progress.moduleMastery,
      [result.moduleId]: {
        moduleId: result.moduleId,
        status,
        attempts: (previousMastery?.attempts ?? 0) + 1,
        lastPercent: result.percent,
        lastCompletedAt: result.completedAt,
        retestDueAt,
        masteredAt: status === "mastered" ? result.completedAt : previousMastery?.masteredAt,
      },
    },
    weakConceptTags: nextWeakTags,
    lastActiveModuleId: result.moduleId,
    placementResult: progress.placementResult,
  };

  saveProgress(next);
  return next;
}

export function savePlacementResult(result: PlacementResult): LearningProgress {
  const progress = loadProgress();
  const next: LearningProgress = {
    ...progress,
    placementResult: result,
    lastActiveModuleId: result.recommendedModuleId,
  };

  saveProgress(next);
  return next;
}

export function clearWeakConceptTags(tags: string[]): LearningProgress {
  const progress = loadProgress();
  const nextWeakTags = { ...progress.weakConceptTags };

  for (const tag of tags) {
    delete nextWeakTags[tag];
  }

  const next: LearningProgress = {
    ...progress,
    weakConceptTags: nextWeakTags,
  };

  saveProgress(next);
  return next;
}

export function resetLearningProgress(): LearningProgress {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(STORAGE_KEY);
  }

  return emptyProgress;
}
