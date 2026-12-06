import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const cards = await prisma.card.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(cards);
}

export async function POST(req: Request) {
  const body = await req.json();
  const {
    type = "VOCAB",
    front,
    back,
    reading,
    english,
    example,
    businessContext,
    tags = "[]",
    level = "N3",
    phase = "JLPT_N3_VOCAB",
    difficulty = "N3_MID",
    perspective = "NEUTRAL",
  } = body ?? {};

  if (!front || !back) {
    return NextResponse.json({ error: "front and back required" }, { status: 400 });
  }

  const card = await prisma.card.create({
    data: {
      type,
      front,
      back,
      reading: reading ?? null,
      english: english ?? null,
      example: example ?? null,
      businessContext: businessContext ?? null,
      tags: typeof tags === "string" ? tags : JSON.stringify(tags),
      level,
      phase,
      difficulty,
      perspective,
    },
  });

  return NextResponse.json(card);
}
