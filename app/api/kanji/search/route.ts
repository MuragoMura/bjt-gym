import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/**
 * Kanji search against KanjiEntry.
 * Query: ?q=日&limit=20
 */
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const query = (searchParams.get("q") ?? "").trim();
  const limit = Math.min(100, Math.max(1, Number(searchParams.get("limit") ?? 30)));

  if (!query) {
    return NextResponse.json({ results: [] });
  }

  try {
    const results = await prisma.kanjiEntry.findMany({
      where: {
        OR: [
          { kanji: { contains: query } },
          { onyomi: { contains: query } },
          { kunyomi: { contains: query } },
          { meanings: { contains: query } },
        ],
      },
      take: limit,
      orderBy: [{ frequency: "asc" }],
    });

    return NextResponse.json({ results });
  } catch (error) {
    console.error("Kanji search error:", error);
    return NextResponse.json({ error: "Search failed", results: [] }, { status: 500 });
  }
}
