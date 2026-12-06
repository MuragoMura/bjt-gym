import type { PrismaClient } from "@prisma/client";
import { CardType, CoursePhase } from "@/lib/domain";

function avgMastery(cards: { mastery: number }[]): number {
  if (cards.length === 0) return 0;
  return Math.round(cards.reduce((s, c) => s + c.mastery, 0) / cards.length);
}

function avgForTypes(cards: { type: string; mastery: number }[], types: CardType[]): number {
  const subset = cards.filter(c => types.includes(c.type as CardType));
  return avgMastery(subset);
}

/**
 * Recomputes `PhaseProgress.readinessScore` from Card aggregates.
 * N2 phases use the same card pool as N3 (no separate N2 content yet) but
 * weighted toward listening/grammar mastery to reflect the harder level.
 */
export async function refreshPhaseReadinessScores(db: PrismaClient): Promise<void> {
  const allCards = await db.card.findMany({
    select: { phase: true, type: true, mastery: true, level: true },
  });

  const byPhase = (p: CoursePhase) => allCards.filter(c => c.phase === p);

  const n5Cards = allCards.filter(c => c.level.startsWith("N5"));
  const n4Cards = allCards.filter(c => c.level.startsWith("N4"));
  const n3Cards = allCards.filter(c => c.level.startsWith("N3"));
  const n2Cards = allCards.filter(c => c.level.startsWith("N2") || c.level.startsWith("BJT"));

  const businessCards = allCards.filter(
    c =>
      c.type === CardType.KEIGO ||
      c.type === CardType.CHART ||
      c.type === CardType.LISTENING ||
      c.type === CardType.PITCH,
  );

  const kanaBoot = byPhase(CoursePhase.KANA_BOOTCAMP);
  const surv = byPhase(CoursePhase.SURVIVAL_A1);
  const bizFound = byPhase(CoursePhase.BUSINESS_FOUNDATION);

  // N2 proxy: use N3 + business cards since we don't have separate N2 content yet
  const n2Proxy = n2Cards.length > 0 ? n2Cards : [...n3Cards, ...businessCards];

  const updates: { phase: CoursePhase; score: number }[] = [
    {
      phase: CoursePhase.BEGINNER_DIAGNOSTIC,
      score: Math.round((avgForTypes(allCards, [CardType.VOCAB, CardType.GRAMMAR]) + avgMastery(n5Cards)) / 2),
    },
    {
      phase: CoursePhase.KANA_BOOTCAMP,
      score: kanaBoot.length ? avgMastery(kanaBoot) : 35,
    },
    {
      phase: CoursePhase.SURVIVAL_A1,
      score: surv.length ? avgMastery(surv) : avgForTypes(allCards, [CardType.VOCAB]),
    },
    {
      phase: CoursePhase.JLPT_N5_VOCAB,
      score: avgForTypes(n5Cards.length ? n5Cards : allCards, [CardType.VOCAB, CardType.KANJI]),
    },
    {
      phase: CoursePhase.JLPT_N5_GRAMMAR,
      score: avgForTypes(n5Cards.length ? n5Cards : allCards, [CardType.GRAMMAR]),
    },
    {
      phase: CoursePhase.JLPT_N5_LISTENING_READING,
      score: Math.round(
        (avgForTypes(n5Cards.length ? n5Cards : allCards, [CardType.LISTENING]) +
          avgForTypes(n5Cards.length ? n5Cards : allCards, [CardType.VOCAB])) / 2,
      ),
    },
    {
      phase: CoursePhase.JLPT_N4_VOCAB,
      score: avgForTypes(n4Cards.length ? n4Cards : allCards, [CardType.VOCAB]),
    },
    {
      phase: CoursePhase.JLPT_N4_GRAMMAR,
      score: avgForTypes(n4Cards.length ? n4Cards : allCards, [CardType.GRAMMAR]),
    },
    {
      phase: CoursePhase.JLPT_N4_LISTENING_READING,
      score: Math.round(
        (avgForTypes(n4Cards.length ? n4Cards : allCards, [CardType.LISTENING]) +
          avgForTypes(n4Cards.length ? n4Cards : allCards, [CardType.VOCAB])) / 2,
      ),
    },
    {
      phase: CoursePhase.N4_TO_N3_BRIDGE,
      score: (() => {
        const bridge = [...n4Cards, ...n3Cards];
        return bridge.length ? avgMastery(bridge) : avgMastery(allCards);
      })(),
    },
    {
      phase: CoursePhase.JLPT_N3_VOCAB,
      score: avgForTypes(n3Cards.length ? n3Cards : allCards, [CardType.VOCAB]),
    },
    {
      phase: CoursePhase.JLPT_N3_GRAMMAR,
      score: avgForTypes(n3Cards.length ? n3Cards : allCards, [CardType.GRAMMAR]),
    },
    {
      phase: CoursePhase.JLPT_N3_LISTENING_READING,
      score: Math.round(
        (avgForTypes(n3Cards.length ? n3Cards : allCards, [CardType.LISTENING]) +
          avgForTypes(n3Cards.length ? n3Cards : allCards, [CardType.VOCAB])) / 2,
      ),
    },
    {
      phase: CoursePhase.BUSINESS_FOUNDATION,
      score: businessCards.length
        ? avgMastery(businessCards)
        : bizFound.length
          ? avgMastery(bizFound)
          : avgMastery(allCards),
    },
    {
      phase: CoursePhase.KEIGO_DIRECTION,
      score: avgForTypes(allCards, [CardType.KEIGO]),
    },
    // N2 phases — proxy from N3+business mastery until dedicated N2 content is imported
    {
      phase: CoursePhase.JLPT_N2_VOCAB,
      score: Math.round(
        (avgForTypes(n2Proxy, [CardType.VOCAB]) + avgForTypes(n3Cards.length ? n3Cards : allCards, [CardType.VOCAB])) / 2,
      ),
    },
    {
      phase: CoursePhase.JLPT_N2_GRAMMAR,
      score: Math.round(
        (avgForTypes(n2Proxy, [CardType.GRAMMAR]) + avgForTypes(n3Cards.length ? n3Cards : allCards, [CardType.GRAMMAR])) / 2,
      ),
    },
    {
      phase: CoursePhase.JLPT_N2_LISTENING_READING,
      score: Math.round(
        (avgForTypes(n2Proxy, [CardType.LISTENING]) + avgForTypes(businessCards, [CardType.LISTENING])) / 2,
      ),
    },
    {
      phase: CoursePhase.BJT_400_TRAINING,
      score: Math.round(
        (avgForTypes(allCards, [CardType.LISTENING]) +
          avgForTypes(allCards, [CardType.CHART]) +
          avgForTypes(allCards, [CardType.GRAMMAR])) / 3,
      ),
    },
    {
      phase: CoursePhase.BUSINESS_OUTPUT,
      score: Math.round((avgForTypes(allCards, [CardType.PITCH]) + avgForTypes(allCards, [CardType.KEIGO])) / 2),
    },
    { phase: CoursePhase.SPRINT_1000_HOURS, score: avgMastery(allCards) },
  ];

  await Promise.all(
    updates.map(u =>
      db.phaseProgress.update({
        where: { phase: u.phase },
        data: { readinessScore: Math.min(100, Math.max(0, u.score)) },
      }).catch(() => {
        // Phase row may not exist yet — safe to ignore
      }),
    ),
  );
}
