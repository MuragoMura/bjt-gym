"use client";

import { useState } from "react";
import type { DAILY_ROUTINES } from "@/lib/curriculum";

type Routines = typeof DAILY_ROUTINES;
type RoutineKey = keyof Routines;

const pillarColors: Record<string, string> = {
  kana: "#c84a3e",
  vocab: "#a87bff",
  kanji: "#5a6cff",
  grammar: "#ffb8c5",
  listening: "#7ad3a3",
  output: "#f5c453",
};

export function DailyRoutineSelector({ routines }: { routines: Routines }) {
  const [active, setActive] = useState<RoutineKey>("normal");
  const keys = Object.keys(routines) as RoutineKey[];
  const current = routines[active];

  return (
    <section className="rounded-3xl border border-[#2d2a26] bg-[#161513] p-6 sm:p-8 ink-wash space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="h-6 w-1 rounded-full bg-[#5a6cff]" />
          <div>
            <h2 className="text-lg font-semibold text-[#f5f0e6]">Daily routine</h2>
            <p className="text-xs text-white/30">
              Pick the intensity that fits your week — the block times are proven.
            </p>
          </div>
        </div>
        <div className="inline-flex rounded-xl border border-[#2d2a26] bg-[#0c0b0a] p-1">
          {keys.map(k => (
            <button
              key={k}
              onClick={() => setActive(k)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-all ${
                active === k
                  ? "bg-[#5a6cff] text-white shadow-lg shadow-[#5a6cff]/20"
                  : "text-white/40 hover:text-white/70"
              }`}
            >
              {k}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-baseline justify-between">
        <div>
          <p className="text-sm text-white/70">{current.label}</p>
          <p className="text-xs text-white/30 mono">{current.blocks.length} blocks</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-[#f5f0e6] tabular-nums">
            {Math.floor(current.totalMin / 60)}h {current.totalMin % 60}m
          </p>
          <p className="text-xs text-white/30 mono">total daily</p>
        </div>
      </div>

      {/* Horizontal stacked bar for block proportions */}
      <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-[#0c0b0a] border border-[#2d2a26]">
        {current.blocks.map((b, i) => {
          const pct = (b.mins / current.totalMin) * 100;
          return (
            <div
              key={i}
              className="transition-all duration-500"
              style={{
                width: `${pct}%`,
                background: pillarColors[b.pillar] ?? "#666",
              }}
              title={`${b.label} — ${b.mins} min`}
            />
          );
        })}
      </div>

      {/* Block list */}
      <div className="space-y-2">
        {current.blocks.map((b, i) => (
          <div
            key={i}
            className="flex items-center gap-3 rounded-xl border border-[#2d2a26] bg-[#0c0b0a] px-3 py-2.5"
          >
            <div
              className="h-9 w-1.5 shrink-0 rounded-full"
              style={{ background: pillarColors[b.pillar] ?? "#666" }}
            />
            <div className="min-w-0 flex-1">
              <p className="text-sm text-white/85">{b.label}</p>
              <p className="text-[10px] text-white/30 uppercase tracking-widest">{b.pillar}</p>
            </div>
            <span className="mono text-sm font-bold text-white/60 tabular-nums">
              {b.mins}m
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
