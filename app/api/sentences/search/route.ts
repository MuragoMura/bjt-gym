import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/**
 * Example sentence search against ExampleSentence.
 * Query: ?q=会議&limit=20
 */
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const query = (searchParams.get("q") ?? "").trim();
  const limit = Math.min(100, Math.max(1, Number(searchParams.get("limit") ?? 30)));

  if (!query) {
    return NextResponse.json({ results: [] });
  }

  try {
    const results = await prisma.exampleSentence.findMany({
      where: {
        OR: [
          { japanese: { contains: query } },
          { english: { contains: query } },
        ],
      },
      take: limit,
      orderBy: [{ difficulty: "asc" }],
    });

    return NextResponse.json({ results });
  } catch (error) {
    console.error("Sentence search error:", error);
    return NextResponse.json({ error: "Search failed", results: [] }, { status: 500 });
  }
}
