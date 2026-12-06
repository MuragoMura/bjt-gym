"use client";

import { useState } from "react";

type Item = {
  id: string;
  skill: string;
  scenarioJa: string;
  scenarioEn: string | null;
  modelAnswerJa: string;
  hints: string | null;
};

export function BusinessResponseList({ items }: { items: Item[] }) {
  if (items.length === 0) {
    return (
      <div className="rounded-3xl border border-[#2d2a26] bg-[#161513] p-12 text-center ink-wash">
        <p className="text-[#9e9a90]">No scenarios yet. Run <code className="rounded bg-[#201e1b] px-1.5 py-0.5 text-xs text-[#c9a96e]">npm run db:seed</code> to load demos.</p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {items.map(item => (
        <BusinessResponseCard key={item.id} item={item} />
      ))}
    </div>
  );
}

function BusinessResponseCard({ item }: { item: Item }) {
  const [practice, setPractice] = useState("");
  const [showAnswer, setShowAnswer] = useState(false);

  return (
    <article className="card-lift rounded-3xl border border-[#2d2a26] bg-[#161513] p-6 sm:p-8 ink-wash space-y-5">
      <div className="flex items-center gap-3">
        <span className="rounded-full bg-[#c9a96e]/10 border border-[#c9a96e]/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#c9a96e]">
          {item.skill}
        </span>
      </div>
      <p className="text-xl font-semibold text-[#f5f0e6]">{item.scenarioJa}</p>
      {item.scenarioEn && <p className="text-sm text-[#9e9a90]">{item.scenarioEn}</p>}

      <div className="rounded-2xl border border-[#2d2a26] bg-[#201e1b] p-4 space-y-3">
        <p className="text-xs font-bold uppercase tracking-wider text-[#5a5650]">Your response</p>
        <textarea
          value={practice}
          onChange={e => setPractice(e.target.value)}
          rows={4}
          className="w-full rounded-xl border border-[#2d2a26] bg-[#161513] px-3 py-2 text-sm text-[#f5f0e6] placeholder-[#5a5650] hover:border-[#3a3632] focus:border-[#4a6fa5]/50 transition-colors resize-none"
          placeholder="Type your Japanese response here..."
        />
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowAnswer(v => !v)}
            className="btn-press inline-flex items-center gap-2 rounded-lg bg-[#6b8e5a]/10 border border-[#6b8e5a]/20 px-3 py-1.5 text-xs font-semibold text-[#8fb87c] hover:bg-[#6b8e5a]/20 transition-colors"
          >
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {showAnswer ? "Hide" : "Show"} model answer
          </button>
          {practice && (
            <span className="text-xs text-[#5a5650]">{practice.length} chars</span>
          )}
        </div>
      </div>

      {showAnswer && (
        <div className="rounded-2xl border border-[#6b8e5a]/30 bg-[#6b8e5a]/5 p-5 animate-fade-in-up">
          <p className="text-xs font-bold uppercase tracking-wider text-[#8fb87c] mb-2">Model answer</p>
          <p className="whitespace-pre-wrap text-sm text-[#f5f0e6]">{item.modelAnswerJa}</p>
        </div>
      )}

      {item.hints && (
        <p className="text-xs text-[#5a5650]">Hints: {item.hints}</p>
      )}
    </article>
  );
}
