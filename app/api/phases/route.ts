import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { refreshPhaseReadinessScores } from "@/lib/phaseSync";

export async function GET() {
  await refreshPhaseReadinessScores(prisma);
  const phases = await prisma.phaseProgress.findMany();
  return NextResponse.json(phases);
}

/**
 * Toggle a phase's unlocked state or mark complete.
 * body: { phase: "JLPT_N5_VOCAB", unlocked?: boolean, completedAt?: Date|null }
 */
export async function PATCH(req: Request) {
  const body = await req.json().catch(() => ({}));
  const phase = String(body?.phase ?? "");
  if (!phase) {
    return NextResponse.json({ error: "phase required" }, { status: 400 });
  }

  const data: Record<string, unknown> = {};
  if (typeof body.unlocked === "boolean") data.unlocked = body.unlocked;
  if (body.completedAt !== undefined) {
    data.completedAt = body.completedAt ? new Date(body.completedAt as string) : null;
  }
  if (typeof body.hoursLogged === "number") data.hoursLogged = body.hoursLogged;

  const updated = await prisma.phaseProgress.update({ where: { phase }, data });
  return NextResponse.json(updated);
}
