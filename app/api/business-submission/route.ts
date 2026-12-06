import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const scenarioId = String(body?.scenarioId ?? "");
  const responseJa = String(body?.responseJa ?? "");
  const scoreSelf = body?.scoreSelf != null ? Math.max(0, Math.min(5, Number(body.scoreSelf))) : null;
  const feedback = body?.feedback != null ? String(body.feedback) : null;

  if (!scenarioId || !responseJa) {
    return NextResponse.json({ error: "scenarioId and responseJa required" }, { status: 400 });
  }

  const sub = await prisma.businessSubmission.create({
    data: { scenarioId, responseJa, scoreSelf, feedback },
  });
  return NextResponse.json(sub);
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const scenarioId = url.searchParams.get("scenarioId");
  const where = scenarioId ? { scenarioId } : {};
  const subs = await prisma.businessSubmission.findMany({
    where,
    orderBy: { createdAt: "desc" },
    take: 50,
  });
  return NextResponse.json(subs);
}
