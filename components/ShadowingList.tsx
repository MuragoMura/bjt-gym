"use client";

import { useState } from "react";

type Line = {
  id: string;
  japanese: string;
  romaji: string | null;
  english: string | null;
  audioPrompt: { title: string } | null;
};

export function ShadowingList({ lines }: { lines: Line[] }) {
  return (
    <div className="space-y-4">
      {lines.map((line, i) => (
        <ShadowingCard key={line.id} line={line} index={i} />
      ))}
      {lines.length === 0 && (
        <div className="rounded-3xl border border-[#2d2a26] bg-[#161513] p-12 text-center ink-wash">
          <p className="text-[#9e9a90]">No shadowing lines yet. Run <code className="rounded bg-[#201e1b] px-1.5 py-0.5 text-xs text-[#c9a96e]">npm run db:seed</code>.</p>
        </div>
      )}
    </div>
  );
}

function ShadowingCard({ line, index }: { line: Line; index: number }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="card-lift rounded-2xl border border-[#2d2a26] bg-[#161513] p-5 sm:p-6 ink-wash">
      <div className="flex items-center gap-3 mb-3">
        <span className="rounded-full bg-[#201e1b] border border-[#2d2a26] px-2.5 py-1 text-[10px] font-bold text-[#5a5650]">
          #{index + 1}
        </span>
        <span className="text-[10px] text-[#5a5650]">{line.audioPrompt?.title ?? "Standalone"}</span>
      </div>
      <p className="text-2xl font-semibold text-[#f5f0e6]">{line.japanese}</p>
      <button
        onClick={() => setExpanded(v => !v)}
        className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#4a6fa5] hover:text-[#7aa3d1] transition-colors"
      >
        {expanded ? "Hide" : "Show"} details
        <svg className={`h-3 w-3 transition-transform ${expanded ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </button>
      {expanded && (
        <div className="mt-4 space-y-2 border-t border-[#2d2a26] pt-4 animate-fade-in-up">
          {line.romaji && <p className="text-sm text-[#9e9a90]">{line.romaji}</p>}
          {line.english && <p className="text-sm text-[#f5f0e6]">{line.english}</p>}
        </div>
      )}
    </article>
  );
}
