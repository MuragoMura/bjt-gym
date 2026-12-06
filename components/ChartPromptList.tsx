"use client";

import { useState } from "react";

type Question = {
  id: string;
  promptJa: string;
  choicesJa: string;
  correctIndex: number;
  explanation: string | null;
};

type Chart = {
  id: string;
  title: string;
  descriptionJa: string;
  questions: Question[];
};

export function ChartPromptList({ charts }: { charts: Chart[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {charts.map(c => (
        <ChartPromptCard key={c.id} chart={c} />
      ))}
    </div>
  );
}

function ChartPromptCard({ chart }: { chart: Chart }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="card-lift rounded-2xl border border-[#2d2a26] bg-[#161513] p-5 ink-wash">
      <h3 className="text-lg font-semibold text-[#f5f0e6]">{chart.title}</h3>
      <p className="mt-2 whitespace-pre-wrap text-sm text-[#9e9a90]">{chart.descriptionJa}</p>
      <button
        onClick={() => setExpanded(v => !v)}
        className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#4a6fa5] hover:text-[#7aa3d1] transition-colors"
      >
        {expanded ? "Hide" : "Show"} {chart.questions.length} linked questions
        <svg className={`h-3 w-3 transition-transform ${expanded ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </button>
      {expanded && (
        <div className="mt-4 space-y-3 border-t border-[#2d2a26] pt-4 animate-fade-in-up">
          {chart.questions.map((q, i) => (
            <div key={q.id} className="rounded-xl bg-[#201e1b] border border-[#2d2a26] p-4">
              <p className="text-xs text-[#5a5650] mb-1">Q{i + 1}</p>
              <p className="text-sm text-[#f5f0e6]">{q.promptJa}</p>
            </div>
          ))}
        </div>
      )}
    </article>
  );
}
