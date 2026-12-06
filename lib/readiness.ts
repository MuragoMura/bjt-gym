import type { PrismaClient } from "@prisma/client";
import { CardType, KanaScript, SessionMode } from "@/lib/domain";

/** Weighted kana readiness from sub-scores (each 0–100). */
export type KanaReadinessInput = {
  hiraganaScore: number;
  katakanaScore: number;
  typingScore: number;
  speedScore: number;
};

export function kanaReadiness(input: KanaReadinessInput): number {
  return Math.round(
    input.hiraganaScore * 0.4 +
      input.katakanaScore * 0.4 +
      input.typingScore * 0.1 +
      input.speedScore * 0.1,
  );
}

export type LevelReadinessInput = {
  vocabScore: number;
  grammarScore: number;
  listeningScore: number;
  readingScore: number;
  extraScore?: number;
};

export function n5Readiness(input: LevelReadinessInput): number {
  return Math.round(
    input.vocabScore * 0.25 +
      input.grammarScore * 0.25 +
      input.listeningScore * 0.25 +
      input.readingScore * 0.15 +
      (input.extraScore ?? 0) * 0.1,
  );
}

export function n4Readiness(input: LevelReadinessInput): number {
  return Math.round(
    input.vocabScore * 0.2 +
      input.grammarScore * 0.25 +
      input.listeningScore * 0.25 +
      input.readingScore * 0.2 +
      (input.extraScore ?? 0) * 0.1,
  );
}

export function n3Readiness(input: LevelReadinessInput): number {
  return Math.round(
    input.vocabScore * 0.25 +
      input.grammarScore * 0.25 +
      input.readingScore * 0.25 +
      input.listeningScore * 0.25,
  );
}

export type BjtReadinessInput = {
  listeningScore: number;
  listeningReadingScore: number;
  readingScore: number;
  businessVocabScore: number;
  keigoScore: number;
  speedScore: number;
  outputScore: number;
};

export function bjtReadiness(input: BjtReadinessInput): number {
  return Math.round(
    input.listeningScore * 0.25 +
      input.listeningReadingScore * 0.25 +
      input.readingScore * 0.2 +
      input.businessVocabScore * 0.1 +
      input.keigoScore * 0.1 +
      input.speedScore * 0.05 +
      input.outputScore * 0.05,
  );
}

export type ConversationReadinessInput = {
  listeningScore: number;
  shadowingScore: number;
  grammarScore: number;
  responseSpeed: number;
  naturalnessScore: number;
};

export function conversationReadiness(input: ConversationReadinessInput): number {
  return Math.round(
    input.listeningScore * 0.25 +
      input.shadowingScore * 0.25 +
      input.grammarScore * 0.15 +
      input.responseSpeed * 0.15 +
      input.naturalnessScore * 0.2,
  );
}

export function masteryToScore(cards: { mastery: number }[]): number {
  if (cards.length === 0) return 0;
  const avg = cards.reduce((sum, c) => sum + c.mastery, 0) / cards.length;
  return Math.round(avg);
}

export function readinessLabel(score: number): string {
  if (score <= 20) return "Not started";
  if (score <= 40) return "Early foundation";
  if (score <= 60) return "Building";
  if (score <= 75) return "Almost phase-ready";
  if (score <= 85) return "Phase-ready";
  return "Strong";
}

export function readinessColor(score: number): string {
  if (score <= 20) return "text-zinc-500";
  if (score <= 40) return "text-orange-400";
  if (score <= 60) return "text-yellow-400";
  if (score <= 75) return "text-blue-400";
  if (score <= 85) return "text-emerald-400";
  return "text-emerald-300";
}

/** Map avg response ms to 0–100 (faster is higher); clamps to sane bounds. */
export function speedScoreFromAvgMs(avgMs: number | null): number {
  if (!avgMs || avgMs <= 0) return 50;
  const sec = avgMs / 1000;
  if (sec <= 8) return 100;
  if (sec >= 45) return 10;
  return Math.round(100 - ((sec - 8) / (45 - 8)) * 90);
}

export type ReadinessSnapshot = {
  kana: number;
  n5: number;
  n4: number;
  n3: number;
  bjt: number;
  conversation: number;
  debtSummary: string;
};

/**
 * Aggregates Card + Review (+ KanaItem when present) into readiness dimensions.
 * Kana: from `KanaItem` mastery split by script; if no rows, returns neutral 55 via `kanaReadiness`.
 */
export async function computeReadinessSnapshot(db: PrismaClient): Promise<ReadinessSnapshot> {
  const cards = await db.card.findMany({
    select: { type: true, mastery: true, level: true },
  });

  const reviews = await db.review.findMany({
    select: { mode: true, responseMs: true, correct: true },
    take: 4000,
    orderBy: { createdAt: "desc" },
  });

  const kanaItems = await db.kanaItem.findMany({
    select: { script: true, mastery: true },
  });

  const avgMs =
    reviews.length > 0 ? Math.round(reviews.reduce((s, r) => s + r.responseMs, 0) / reviews.length) : null;
  const speed = speedScoreFromAvgMs(avgMs);

  const byType = (t: CardType) => cards.filter(c => c.type === t);
  const byLevelPrefix = (pfx: string) => cards.filter(c => c.level.startsWith(pfx));

  const vocabScore = masteryToScore(byType(CardType.VOCAB).concat(byType(CardType.KANJI)));
  const grammarScore = masteryToScore(byType(CardType.GRAMMAR));
  const listeningCardScore = masteryToScore(byType(CardType.LISTENING));
  const readingScore = masteryToScore(byType(CardType.VOCAB)); // proxy: vocab recognition speed for MVP

  const n5Pool = byLevelPrefix("N5");
  const n4Pool = byLevelPrefix("N4");
  const n3Pool = byLevelPrefix("N3");

  const n5 = n5Readiness({
    vocabScore:
      masteryToScore(n5Pool.filter(c => c.type === CardType.VOCAB || c.type === CardType.KANJI)) || vocabScore,
    grammarScore: masteryToScore(n5Pool.filter(c => c.type === CardType.GRAMMAR)) || grammarScore,
    listeningScore: listeningCardScore,
    readingScore: Math.round(readingScore * 0.85),
    extraScore: kanaNeutral(kanaItems),
  });

  const n4 = n4Readiness({
    vocabScore: masteryToScore(n4Pool.filter(c => c.type === CardType.VOCAB || c.type === CardType.KANJI)) ||
      Math.round((vocabScore + grammarScore) / 2),
    grammarScore: masteryToScore(n4Pool.filter(c => c.type === CardType.GRAMMAR)) || grammarScore,
    listeningScore: listeningCardScore,
    readingScore,
    extraScore: masteryToScore(byType(CardType.PITCH)),
  });

  const n3 = n3Readiness({
    vocabScore: masteryToScore(n3Pool.filter(c => c.type === CardType.VOCAB || c.type === CardType.KANJI)) || vocabScore,
    grammarScore: masteryToScore(n3Pool.filter(c => c.type === CardType.GRAMMAR)) || grammarScore,
    listeningScore: listeningCardScore,
    readingScore,
  });

  const hiraganaScore =
    kanaItems.filter(k => k.script === KanaScript.HIRAGANA).length > 0
      ? masteryToScore(kanaItems.filter(k => k.script === KanaScript.HIRAGANA))
      : 55;
  const katakanaScore =
    kanaItems.filter(k => k.script === KanaScript.KATAKANA).length > 0
      ? masteryToScore(kanaItems.filter(k => k.script === KanaScript.KATAKANA))
      : 55;

  const kana = kanaReadiness({
    hiraganaScore,
    katakanaScore,
    typingScore: 60,
    speedScore: speed,
  });

  const bjtListeningReviews = reviews.filter(r => r.mode === SessionMode.BJT_LISTENING);
  const bjtLRReviews = reviews.filter(r => r.mode === SessionMode.BJT_LISTENING_READING);
  const bjtReadingReviews = reviews.filter(r => r.mode === SessionMode.BJT_READING);

  const modeAccuracy = (subset: typeof reviews) =>
    subset.length === 0 ? listeningCardScore : Math.round((subset.filter(r => r.correct).length / subset.length) * 100);

  const bjt = bjtReadiness({
    listeningScore: modeAccuracy(bjtListeningReviews) || listeningCardScore,
    listeningReadingScore: modeAccuracy(bjtLRReviews) || Math.round((listeningCardScore + readingScore) / 2),
    readingScore: modeAccuracy(bjtReadingReviews) || readingScore,
    businessVocabScore: masteryToScore(byType(CardType.VOCAB)),
    keigoScore: masteryToScore(byType(CardType.KEIGO)),
    speedScore: speed,
    outputScore: masteryToScore(byType(CardType.PITCH)),
  });

  const shadowingScore = modeAccuracy(reviews.filter(r => r.mode === SessionMode.SHADOWING)) || listeningCardScore;

  const conversation = conversationReadiness({
    listeningScore: listeningCardScore,
    shadowingScore,
    grammarScore,
    responseSpeed: speed,
    naturalnessScore: masteryToScore(byType(CardType.KEIGO)),
  });

  const debts: string[] = [];
  if (kana < 70) debts.push("kana");
  if (n5 < 70) debts.push("N5 core");
  if (n4 < 65) debts.push("N4 bridge");
  if (bjt < 60) debts.push("BJT parts");
  const debtSummary = debts.length ? debts.join(", ") : "balanced";

  return { kana, n5, n4, n3, bjt, conversation, debtSummary };
}

function kanaNeutral(items: { mastery: number }[]): number {
  if (items.length === 0) return 55;
  return masteryToScore(items);
}
