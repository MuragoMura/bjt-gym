import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/**
 * Dictionary search across DictionaryEntry.
 * Query: ?q=会社&limit=20
 */
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const query = (searchParams.get("q") ?? "").trim();
  const limit = Math.min(100, Math.max(1, Number(searchParams.get("limit") ?? 30)));

  if (!query) {
    return NextResponse.json({ results: [] });
  }

  try {
    const results = await prisma.dictionaryEntry.findMany({
      where: {
        OR: [
          { kanji: { contains: query } },
          { kana: { contains: query } },
          { romaji: { contains: query } },
          { english: { contains: query } },
        ],
      },
      take: limit,
      orderBy: [{ common: "desc" }, { jlptLevel: "asc" }],
    });

    return NextResponse.json({ results });
  } catch (error) {
    console.error("Dictionary search error:", error);
    return NextResponse.json({ error: "Search failed", results: [] }, { status: 500 });
  }
}
