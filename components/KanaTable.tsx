"use client";

import { useState, useMemo } from "react";

type Item = {
  id: string;
  script: string;
  kana: string;
  romaji: string;
  groupName: string;
  exampleWord: string | null;
  mastery: number;
};

export function KanaTable({ items }: { items: Item[] }) {
  const [filter, setFilter] = useState<"ALL" | "HIRAGANA" | "KATAKANA">("ALL");
  const [highlight, setHighlight] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (filter === "ALL") return items;
    return items.filter(i => i.script === filter);
  }, [items, filter]);

  const groups = useMemo(() => {
    const g = new Map<string, Item[]>();
    filtered.forEach(item => {
      const list = g.get(item.groupName) ?? [];
      list.push(item);
      g.set(item.groupName, list);
    });
    return Array.from(g.entries());
  }, [filtered]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {(["ALL", "HIRAGANA", "KATAKANA"] as const).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`btn-press rounded-lg px-4 py-2 text-xs font-semibold transition-all ${
              filter === f
                ? "bg-[#c84a3e]/10 border border-[#c84a3e]/30 text-[#e07060]"
                : "bg-[#201e1b] border border-[#2d2a26] text-[#9e9a90] hover:border-[#3a3632]"
            }`}
          >
            {f === "ALL" ? "All 全て" : f === "HIRAGANA" ? "Hiragana ひらがな" : "Katakana カタカナ"}
          </button>
        ))}
      </div>

      <div className="space-y-8">
        {groups.map(([groupName, groupItems]) => (
          <div key={groupName}>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-widest text-[#5a5650]">{groupName}</h3>
            <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-2">
              {groupItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => setHighlight(h => h === item.id ? null : item.id)}
                  className={`card-lift relative rounded-xl border p-3 text-center transition-all ${
                    highlight === item.id
                      ? "border-[#c84a3e]/40 bg-[#c84a3e]/10"
                      : "border-[#2d2a26] bg-[#161513] hover:border-[#3a3632]"
                  }`}
                >
                  <p className="text-2xl font-bold text-[#f5f0e6]">{item.kana}</p>
                  <p className="mt-1 text-[10px] text-[#5a5650]">{item.romaji}</p>
                  {item.exampleWord && highlight === item.id && (
                    <p className="mt-2 text-[10px] text-[#9e9a90]">{item.exampleWord}</p>
                  )}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
