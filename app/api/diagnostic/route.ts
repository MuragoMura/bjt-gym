import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { CoursePhase } from "@/lib/domain";

/**
 * GET: sample a stratified diagnostic set.
 *   ~5 N5 vocab, 5 N4 vocab, 5 N3 vocab, 5 Business/Keigo cards
 * Each item is returned as a {front, back, choices, correctIndex, level}.
 */
export async function GET() {
  const [n5, n4, n3, biz] = await Promise.all([
    prisma.card.findMany({ where: { level: "N5", type: "VOCAB" }, take: 5, orderBy: { createdAt: "asc" } }),
    prisma.card.findMany({ where: { level: "N4", type: "VOCAB" }, take: 5, orderBy: { createdAt: "asc" } }),
    prisma.card.findMany({ where: { level: "N3", type: "VOCAB" }, take: 5, orderBy: { createdAt: "asc" } }),
    prisma.card.findMany({
      where: { OR: [{ type: "KEIGO" }, { businessContext: { not: null } }] },
      take: 5,
      orderBy: { createdAt: "asc" },
    }),
  ]);

  function build(cards: typeof n5, level: string, pool: typeof n5) {
    return cards.map(c => {
      const distractors = pool
        .filter(o => o.id !== c.id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map(o => o.back);
      const choices = [c.back, ...distractors].sort(() => Math.random() - 0.5);
      return {
        id: c.id,
        cardId: c.id,
        front: c.front,
        reading: c.reading ?? null,
        back: c.back,
        level,
        choices,
        correctIndex: choices.indexOf(c.back),
      };
    });
  }

  const n5Items = build(n5, "N5", n5.length >= 4 ? n5 : [...n5, ...n4]);
  const n4Items = build(n4, "N4", n4.length >= 4 ? n4 : [...n4, ...n5]);
  const n3Items = build(n3, "N3", n3.length >= 4 ? n3 : [...n3, ...n4]);
  const bizItems = build(biz, "BIZ", biz.length >= 4 ? biz : [...biz, ...n3]);

  return NextResponse.json({
    items: [...n5Items, ...n4Items, ...n3Items, ...bizItems],
    counts: { n5: n5Items.length, n4: n4Items.length, n3: n3Items.length, biz: bizItems.length },
  });
}

/**
 * POST results.
 * body: { responses: [{ cardId, level, correct }] }
 * Writes per-level accuracy into the appropriate PhaseProgress rows as a floor.
 */
export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const responses: { cardId?: string; level?: string; correct?: boolean }[] = Array.isArray(body?.responses)
    ? body.responses
    : [];

  if (responses.length === 0) {
    return NextResponse.json({ error: "no responses" }, { status: 400 });
  }

  const byLevel: Record<string, { correct: number; total: number }> = {};
  for (const r of responses) {
    const lv = String(r.level ?? "");
    byLevel[lv] ??= { correct: 0, total: 0 };
    byLevel[lv].total += 1;
    if (r.correct) byLevel[lv].correct += 1;
  }

  const scores: Record<string, number> = {};
  for (const [lv, agg] of Object.entries(byLevel)) {
    scores[lv] = agg.total === 0 ? 0 : Math.round((agg.correct / agg.total) * 100);
  }

  // Map level scores → phase rows; only raise, never lower a higher score.
  const mapping: Record<string, CoursePhase[]> = {
    N5: [CoursePhase.JLPT_N5_VOCAB, CoursePhase.JLPT_N5_GRAMMAR, CoursePhase.JLPT_N5_LISTENING_READING],
    N4: [CoursePhase.JLPT_N4_VOCAB, CoursePhase.JLPT_N4_GRAMMAR, CoursePhase.JLPT_N4_LISTENING_READING],
    N3: [CoursePhase.JLPT_N3_VOCAB, CoursePhase.JLPT_N3_GRAMMAR, CoursePhase.JLPT_N3_LISTENING_READING],
    BIZ: [CoursePhase.BUSINESS_FOUNDATION, CoursePhase.KEIGO_DIRECTION],
  };

  for (const [level, phases] of Object.entries(mapping)) {
    const score = scores[level];
    if (typeof score !== "number") continue;
    for (const ph of phases) {
      const row = await prisma.phaseProgress.findUnique({ where: { phase: ph } });
      if (!row) continue;
      const newScore = Math.max(row.readinessScore, score);
      await prisma.phaseProgress.update({
        where: { phase: ph },
        data: { readinessScore: newScore, unlocked: true },
      });
    }
  }

  // Also set BEGINNER_DIAGNOSTIC to the average as a one-shot signal.
  const totalTotal = Object.values(byLevel).reduce((s, a) => s + a.total, 0);
  const totalCorrect = Object.values(byLevel).reduce((s, a) => s + a.correct, 0);
  const overall = totalTotal === 0 ? 0 : Math.round((totalCorrect / totalTotal) * 100);
  await prisma.phaseProgress.update({
    where: { phase: CoursePhase.BEGINNER_DIAGNOSTIC },
    data: { readinessScore: overall, completedAt: new Date() },
  });

  return NextResponse.json({ ok: true, scores, overall });
}
