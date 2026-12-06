import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const blocks = await prisma.timerBlock.findMany({ orderBy: { createdAt: "asc" } });
  return NextResponse.json(blocks);
}

export async function PATCH(req: Request) {
  const body = await req.json();
  const id = body?.id as string | undefined;
  if (!id) return NextResponse.json({ error: "id required" }, { status: 400 });

  const { status, minutesDone } = body;
  const updated = await prisma.timerBlock.update({
    where: { id },
    data: {
      ...(typeof status === "string" ? { status } : {}),
      ...(typeof minutesDone === "number" ? { minutesDone } : {}),
    },
  });

  return NextResponse.json(updated);
}
