import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { CoursePhase, SESSION_MODE_VALUES, SessionMode } from "@/lib/domain";
import { refreshPhaseReadinessScores } from "@/lib/phaseSync";

/**
 * Map a session (mode + category) to the CoursePhase whose hoursLogged should tick up.
 * The matching is heuristic — category strings like "N5 Vocab" or "Particles · N3" take priority,
 * falling back to the session mode.
 */
function phaseForSession(mode: string, category: string): CoursePhase | null {
  const c = category.toLowerCase();

  if (c.includes("kana")) return CoursePhase.KANA_BOOTCAMP;
  if (c.includes("particle")) return CoursePhase.SURVIVAL_A1;

  if (c.includes("n5") && c.includes("grammar")) return CoursePhase.JLPT_N5_GRAMMAR;
  if (c.includes("n5") && (c.includes("read") || c.includes("listen"))) return CoursePhase.JLPT_N5_LISTENING_READING;
  if (c.includes("n5")) return CoursePhase.JLPT_N5_VOCAB;

  if (c.includes("n4") && c.includes("grammar")) return CoursePhase.JLPT_N4_GRAMMAR;
  if (c.includes("n4") && (c.includes("read") || c.includes("listen"))) return CoursePhase.JLPT_N4_LISTENING_READING;
  if (c.includes("n4")) return CoursePhase.JLPT_N4_VOCAB;

  if (c.includes("n3") && c.includes("grammar")) return CoursePhase.JLPT_N3_GRAMMAR;
  if (c.includes("n3") && (c.includes("read") || c.includes("listen"))) return CoursePhase.JLPT_N3_LISTENING_READING;
  if (c.includes("n3")) return CoursePhase.JLPT_N3_VOCAB;

  if (c.includes("n2") && c.includes("grammar")) return CoursePhase.JLPT_N2_GRAMMAR;
  if (c.includes("n2") && (c.includes("read") || c.includes("listen") || c.includes("mock"))) return CoursePhase.JLPT_N2_LISTENING_READING;
  if (c.includes("n2")) return CoursePhase.JLPT_N2_VOCAB;

  if (c.includes("keigo")) return CoursePhase.KEIGO_DIRECTION;
  if (c.includes("chart")) return CoursePhase.BJT_400_TRAINING;
  if (c.includes("business response") || c.includes("written response")) return CoursePhase.BUSINESS_OUTPUT;
  if (c.includes("pitch") || c.includes("shadowing")) return CoursePhase.BUSINESS_OUTPUT;
  if (c.includes("diagnostic")) return CoursePhase.BEGINNER_DIAGNOSTIC;

  switch (mode) {
    case SessionMode.BJT_LISTENING:
    case SessionMode.BJT_LISTENING_READING:
    case SessionMode.BJT_READING:
    case SessionMode.CHART_READING:
      return CoursePhase.BJT_400_TRAINING;
    case SessionMode.KEIGO_DIRECTION:
      return CoursePhase.KEIGO_DIRECTION;
    case SessionMode.BUSINESS_RESPONSE:
    case SessionMode.FOUNDER_PITCH:
    case SessionMode.SHADOWING:
      return CoursePhase.BUSINESS_OUTPUT;
    case SessionMode.VOCAB_SPRINT:
      return CoursePhase.SPRINT_1000_HOURS;
    case SessionMode.GRAMMAR_COMPRESSION:
      return CoursePhase.JLPT_N3_GRAMMAR;
    default:
      return null;
  }
}

/**
 * Estimate the hours logged for a session.
 * Prefer explicit `durationSec` from the client; otherwise use `totalQuestions × averageResponseMs`.
 * Minimum 1 minute to avoid zero-credit sessions.
 */
function estimateHours(body: Record<string, unknown>): number {
  const explicitSec = Number(body.durationSec ?? 0);
  if (Number.isFinite(explicitSec) && explicitSec > 0) {
    return explicitSec / 3600;
  }

  const total = Number(body.totalQuestions ?? 0);
  const avgMs = Number(body.averageResponseMs ?? 0);
  if (total > 0 && avgMs > 0) {
    return Math.max(1 / 60, (total * avgMs) / 3_600_000);
  }

  // default: 1 minute credit for a logged session
  return 1 / 60;
}

async function autoUnlockPhases() {
  const phases = await prisma.phaseProgress.findMany();
  // Unlock the next phase when any phase's readiness ≥ 75%.
  // Safe because schema defaults `unlocked: true`; this is idempotent.
  for (const p of phases) {
    if (p.readinessScore >= 75 && !p.unlocked) {
      await prisma.phaseProgress.update({
        where: { phase: p.phase },
        data: { unlocked: true },
      });
    }
  }
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const mode = (body?.mode as string | undefined) ?? SessionMode.REVIEW;

  if (!SESSION_MODE_VALUES.includes(mode as SessionMode)) {
    return NextResponse.json({ error: "invalid mode" }, { status: 400 });
  }

  const category = String(body?.category ?? "General");
  const totalQuestions = Number(body?.totalQuestions ?? 0);
  const correctQuestions = Number(body?.correctQuestions ?? 0);
  const averageResponseMs = Number(body?.averageResponseMs ?? 0);

  const session = await prisma.studySession.create({
    data: {
      mode,
      category,
      totalQuestions,
      correctQuestions,
      averageResponseMs,
      endedAt: body?.endedAt ? new Date(body.endedAt as string) : new Date(),
    },
  });

  // Auto-track hours for the mapped phase
  const hours = estimateHours(body);
  const phase = phaseForSession(mode, category);
  if (phase && hours > 0) {
    await prisma.phaseProgress
      .update({
        where: { phase },
        data: { hoursLogged: { increment: hours } },
      })
      .catch(() => {
        // phase row may not exist yet in rare cases; ignore
      });
  }

  // Refresh readiness scores (reads Card aggregates) + auto-unlock
  try {
    await refreshPhaseReadinessScores(prisma);
    await autoUnlockPhases();
  } catch (e) {
    console.error("phase sync error:", e);
  }

  return NextResponse.json({
    ...session,
    _tracked: phase ? { phase, hours: Number(hours.toFixed(3)) } : null,
  });
}

export async function GET() {
  const sessions = await prisma.studySession.findMany({
    orderBy: { startedAt: "desc" },
    take: 50,
  });
  return NextResponse.json(sessions);
}
