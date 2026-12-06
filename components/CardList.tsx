"use client";

import { useMemo, useState } from "react";

 type Card = {
  id: string;
  type: string;
  front: string;
  back: string;
  reading: string | null;
  english: string | null;
  example: string | null;
  businessContext: string | null;
  tags: string;
  mastery: number;
  level: string;
};

function parseTags(raw: string): string[] {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

const typeColors: Record<string, { bg: string; text: string; border: string }> = {
  VOCAB: { bg: "bg-[#4a6fa5]/10", text: "text-[#7aa3d1]", border: "border-[#4a6fa5]/20" },
  KANJI: { bg: "bg-[#c9a96e]/10", text: "text-[#d4b87a]", border: "border-[#c9a96e]/20" },
  GRAMMAR: { bg: "bg-[#6b8e5a]/10", text: "text-[#8fb87c]", border: "border-[#6b8e5a]/20" },
  KEIGO: { bg: "bg-[#c84a3e]/10", text: "text-[#e07060]", border: "border-[#c84a3e]/20" },
  CHART: { bg: "bg-[#4a6fa5]/10", text: "text-[#7aa3d1]", border: "border-[#4a6fa5]/20" },
  LISTENING: { bg: "bg-[#6b8e5a]/10", text: "text-[#8fb87c]", border: "border-[#6b8e5a]/20" },
  PITCH: { bg: "bg-[#c9a96e]/10", text: "text-[#d4b87a]", border: "border-[#c9a96e]/20" },
};

const masteryRing = (m: number) => {
  if (m >= 80) return { color: "text-[#6b8e5a]", bg: "bg-[#6b8e5a]/10", border: "border-[#6b8e5a]/30" };
  if (m >= 50) return { color: "text-[#c9a96e]", bg: "bg-[#c9a96e]/10", border: "border-[#c9a96e]/30" };
  return { color: "text-[#c84a3e]", bg: "bg-[#c84a3e]/10", border: "border-[#c84a3e]/30" };
};

export function CardList({ cards }: { cards: Card[] }) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("ALL");
  const [level, setLevel] = useState("ALL");
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  const filtered = useMemo(() => {
    return cards.filter(card => {
      const text = `${card.front} ${card.back} ${card.reading ?? ""} ${card.english ?? ""}`.toLowerCase();
      const matchesQuery = query === "" || text.includes(query.toLowerCase());
      const matchesType = type === "ALL" || card.type === type;
      const matchesLevel = level === "ALL" || card.level === level;
      return matchesQuery && matchesType && matchesLevel;
    });
  }, [cards, query, type, level]);

  const levels = useMemo(() => Array.from(new Set(cards.map(c => c.level))).sort(), [cards]);

  function toggleExpand(id: string) {
    setExpanded(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div className="space-y-5">
      {/* Filters */}
      <div className="flex flex-col gap-3 md:flex-row">
        <div className="relative flex-1">
          <svg className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5a5650]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
          </svg>
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search Japanese, reading, English..."
            className="w-full rounded-xl border border-[#2d2a26] bg-[#161513] pl-10 pr-4 py-3 text-sm text-[#f5f0e6] placeholder-[#5a5650] hover:border-[#3a3632] focus:border-[#4a6fa5]/50 transition-colors"
          />
        </div>
        <select
          value={type}
          onChange={e => setType(e.target.value)}
          className="rounded-xl border border-[#2d2a26] bg-[#161513] px-4 py-3 text-sm text-[#f5f0e6] hover:border-[#3a3632] focus:border-[#4a6fa5]/50 transition-colors cursor-pointer"
        >
          <option value="ALL">All Types</option>
          <option value="VOCAB">Vocab</option>
          <option value="KANJI">Kanji</option>
          <option value="GRAMMAR">Grammar</option>
          <option value="KEIGO">Keigo</option>
          <option value="CHART">Chart</option>
          <option value="LISTENING">Listening</option>
          <option value="PITCH">Pitch</option>
        </select>
        <select
          value={level}
          onChange={e => setLevel(e.target.value)}
          className="rounded-xl border border-[#2d2a26] bg-[#161513] px-4 py-3 text-sm text-[#f5f0e6] hover:border-[#3a3632] focus:border-[#4a6fa5]/50 transition-colors cursor-pointer"
        >
          <option value="ALL">All Levels</option>
          {levels.map(l => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>
      </div>

      <p className="text-sm text-[#5a5650]">
        <span className="text-[#f5f0e6] font-semibold">{filtered.length}</span> of {cards.length} cards
      </p>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map(card => {
          const tags = parseTags(card.tags);
          const tc = typeColors[card.type] ?? typeColors.VOCAB;
          const mc = masteryRing(card.mastery);
          const isExpanded = expanded.has(card.id);

          return (
            <button
              key={card.id}
              onClick={() => toggleExpand(card.id)}
              className={`card-lift text-left rounded-2xl border border-[#2d2a26] bg-[#161513] p-5 hover:border-[#3a3632] transition-all ${isExpanded ? "ring-1 ring-[#4a6fa5]/20" : ""}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider border ${tc.bg} ${tc.text} ${tc.border}`}>
                      {card.type}
                    </span>
                    <span className="text-[10px] text-[#5a5650]">{card.level}</span>
                  </div>
                  <h2 className="mt-2 text-2xl font-bold text-[#f5f0e6]">{card.front}</h2>
                  {card.reading && <p className="mt-1 text-sm text-[#9e9a90]">{card.reading}</p>}
                </div>
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${mc.bg} ${mc.color} ${mc.border}`}>
                  {Math.round(card.mastery)}
                </span>
              </div>

              <p className="mt-3 text-sm text-[#9e9a90]">{card.english ?? card.back}</p>

              {isExpanded && (
                <div className="mt-4 space-y-3 border-t border-[#2d2a26] pt-4 animate-fade-in-up">
                  <p className="text-sm text-[#f5f0e6]">
                    <span className="text-[#5a5650]">Answer: </span>{card.back}
                  </p>
                  {card.example && (
                    <div className="rounded-xl bg-[#201e1b] border border-[#2d2a26] p-3">
                      <p className="text-xs text-[#5a5650] mb-1">Example</p>
                      <p className="text-sm text-[#9e9a90]">{card.example}</p>
                    </div>
                  )}
                  {card.businessContext && (
                    <p className="text-xs text-[#5a5650]">{card.businessContext}</p>
                  )}
                  {tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {tags.map(tag => (
                        <span key={tag} className="rounded-md bg-[#201e1b] border border-[#2d2a26] px-2 py-0.5 text-[10px] text-[#5a5650]">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {!isExpanded && (
                <p className="mt-3 text-xs text-[#5a5650]">Tap to expand</p>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
