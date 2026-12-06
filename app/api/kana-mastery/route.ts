import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/**
 * Update mastery for a single KanaItem.
 *  body: { id: string, correct: boolean, responseMs?: number }
 *
 * Mastery delta:
 *  +5 on correct answer (capped at 100)
 *  -8 on wrong answer (floored at 0)
 *  Wrong answers schedule the item for review in 1h, correct in 24h.
 */
export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const id = body?.id as string | undefined;
  const correct = Boolean(body?.correct);
  const responseMs = Number(body?.responseMs ?? 0);
  if (!id) {
    return NextResponse.json({ error: "id required" }, { status: 400 });
  }
  const item = await prisma.kanaItem.findUnique({ where: { id } });
  if (!item) {
    return NextResponse.json({ error: "kana item not found" }, { status: 404 });
  }

  const newCorrect = item.correctCount + (correct ? 1 : 0);
  const newWrong = item.wrongCount + (correct ? 0 : 1);
  const newTotal = newCorrect + newWrong;
  const prevTotal = item.correctCount + item.wrongCount;
  const avgMs =
    newTotal === 0
      ? item.averageResponseMs
      : Math.round((item.averageResponseMs * prevTotal + responseMs) / newTotal);

  const newMastery = Math.min(100, Math.max(0, item.mastery + (correct ? 5 : -8)));

  const updated = await prisma.kanaItem.update({
    where: { id },
    data: {
      mastery: newMastery,
      correctCount: newCorrect,
      wrongCount: newWrong,
      averageResponseMs: avgMs,
      nextReviewAt: new Date(Date.now() + (correct ? 86400000 : 3600000)),
    },
  });
  return NextResponse.json({ ok: true, item: updated });
}
