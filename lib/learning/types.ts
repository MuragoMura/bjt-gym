export type LearningStage =
  | "N5"
  | "SLANG_KANSAI"
  | "N4"
  | "BRIDGE"
  | "N3"
  | "N2"
  | "BJT_400";

export type SkillType =
  | "grammar"
  | "vocabulary"
  | "kana"
  | "kanji"
  | "reading"
  | "listening"
  | "conversation"
  | "business"
  | "keigo"
  | "dialect"
  | "mixed";

export type StepType =
  | "intro"
  | "concept"
  | "englishBridge"
  | "pattern"
  | "example"
  | "contrast"
  | "mistakeTrap"
  | "tapReveal"
  | "sentenceBuilder"
  | "microDrill"
  | "checkpoint";

export type QuizChoice = {
  id: string;
  text: string;
  reading?: string;
};

export type QuizQuestion = {
  id: string;
  conceptTags: string[];
  prompt: string;
  japanese?: string;
  reading?: string;
  choices: QuizChoice[];
  correctChoiceId: string;
  explanation: string;
  wrongExplanations?: Record<string, string>;
};

export type SentenceBuilder = {
  prompt: string;
  english: string;
  tiles: string[];
  correctOrder: string[];
  explanation: string;
};

export type LessonStep = {
  id: string;
  type: StepType;
  title: string;
  body?: string;
  japanese?: string;
  reading?: string;
  english?: string;
  pattern?: string;
  conceptTags?: string[];
  bullets?: string[];
  breakdown?: {
    part: string;
    meaning: string;
  }[];
  examples?: {
    japanese: string;
    reading?: string;
    english: string;
    note?: string;
  }[];
  comparison?: {
    leftLabel: string;
    leftText: string;
    rightLabel: string;
    rightText: string;
  };
  drill?: QuizQuestion;
  revealItems?: {
    label: string;
    content: string;
  }[];
  sentenceBuilder?: SentenceBuilder;
};

export type LearningModule = {
  id: string;
  title: string;
  stage: LearningStage;
  skill: SkillType;
  estimatedMinutes: number;
  description: string;
  coachFocus: string;
  unlockAfter?: string[];
  tags: string[];
  checkpointHref?: string;
  steps: LessonStep[];
  quiz: QuizQuestion[];
};

export type ModuleResult = {
  moduleId: string;
  completedAt: string;
  score: number;
  total: number;
  percent: number;
  weakConceptTags: string[];
};

export type MasteryStatus = "review" | "passed" | "mastered";

export type ModuleMastery = {
  moduleId: string;
  status: MasteryStatus;
  attempts: number;
  lastPercent: number;
  lastCompletedAt: string;
  retestDueAt?: string;
  masteredAt?: string;
};

export type PlacementResult = {
  completedAt: string;
  recommendedStage: LearningStage;
  recommendedModuleId: string;
  score: number;
  total: number;
  percent: number;
  stageScores: Partial<Record<LearningStage, number>>;
};

export type LearningProgress = {
  startedModuleIds: string[];
  completedModuleIds: string[];
  moduleResults: Record<string, ModuleResult>;
  moduleMastery: Record<string, ModuleMastery>;
  weakConceptTags: Record<string, number>;
  lastActiveModuleId?: string;
  placementResult?: PlacementResult;
};
