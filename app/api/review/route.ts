import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { SESSION_MODE_VALUES, SessionMode } from "@/lib/domain";

/**
 * SuperMemo-2-lite update.
 *   - easeFactor starts at 2.5, min 1.3
 *   - correct answer: interval = prev × EF (capped at 365 days)
 *   - wrong answer: interval resets to 1 day, EF reduced
 */
function srsUpdate(
  prev: { easeFactor: number; intervalDays: number; mastery: number },
  correct: boolean,
): { easeFactor: number; intervalDays: number; mastery: number; nextReviewAt: Date } {
  let ef = prev.easeFactor;
  let interval = prev.intervalDays;

  if (correct) {
    if (interval === 0) interval = 1;
    else if (interval === 1) interval = 3;
    else interval = Math.min(365, Math.round(interval * ef));
    ef = Math.min(3.0, ef + 0.05);
  } else {
    interval = 1;
    ef = Math.max(1.3, ef - 0.2);
  }

  const mastery = Math.min(100, Math.max(0, prev.mastery + (correct ? 4 : -7)));
  const nextReviewAt = new Date(Date.now() + interval * 86_400_000);

  return { easeFactor: ef, intervalDays: interval, mastery, nextReviewAt };
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const cardId = body?.cardId as string | undefined;
  const correct = Boolean(body?.correct);
  const responseMs = Number(body?.responseMs ?? 0);
  const mode = (body?.mode as string | undefined) ?? SessionMode.REVIEW;

  if (!cardId) {
    return NextResponse.json({ error: "cardId required" }, { status: 400 });
  }
  if (!SESSION_MODE_VALUES.includes(mode as SessionMode)) {
    return NextResponse.json({ error: "invalid mode" }, { status: 400 });
  }

  const card = await prisma.card.findUnique({ where: { id: cardId } });
  if (!card) {
    return NextResponse.json({ error: "card not found" }, { status: 404 });
  }

  await prisma.review.create({
    data: {
      cardId,
      correct,
      responseMs: Number.isFinite(responseMs) ? responseMs : 0,
      mode,
    },
  });

  const newCorrect = card.correctCount + (correct ? 1 : 0);
  const newWrong = card.wrongCount + (correct ? 0 : 1);
  const newTotal = newCorrect + newWrong;
  const prevTotal = card.correctCount + card.wrongCount;
  const avgMs =
    newTotal === 0
      ? card.averageResponseMs
      : Math.round((card.averageResponseMs * prevTotal + responseMs) / newTotal);

  const srs = srsUpdate(
    { easeFactor: card.easeFactor, intervalDays: card.intervalDays, mastery: card.mastery },
    correct,
  );

  const updated = await prisma.card.update({
    where: { id: cardId },
    data: {
      mastery: srs.mastery,
      easeFactor: srs.easeFactor,
      intervalDays: srs.intervalDays,
      nextReviewAt: srs.nextReviewAt,
      correctCount: newCorrect,
      wrongCount: newWrong,
      averageResponseMs: avgMs,
    },
  });

  return NextResponse.json({ ok: true, card: updated });
}

/**
 * GET: fetch up to `limit` cards that are due for review.
 * Optional query params: ?limit=20&type=VOCAB&level=N5
 */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const limit = Math.min(200, Math.max(1, Number(url.searchParams.get("limit") ?? 40)));
  const type = url.searchParams.get("type");
  const level = url.searchParams.get("level");

  const where: Record<string, unknown> = { nextReviewAt: { lte: new Date() } };
  if (type) where.type = type;
  if (level) where.level = level;

  const cards = await prisma.card.findMany({
    where,
    orderBy: [{ nextReviewAt: "asc" }, { mastery: "asc" }],
    take: limit,
  });

  const totalDue = await prisma.card.count({ where });

  return NextResponse.json({ cards, totalDue });
}
