"use client";

import { useEffect, useRef, useState } from "react";
import { SessionMode } from "@/lib/domain";

type Card = {
  id: string;
  type: string;
  front: string;
  back: string;
  reading: string | null;
  english: string | null;
  example: string | null;
};

export function ReviewSession({ cards }: { cards: Card[] }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [done, setDone] = useState(false);
  const [saving, setSaving] = useState(false);
  const startedAt = useRef(Date.now());

  useEffect(() => {
    startedAt.current = Date.now();
  }, [index, flipped]);

  const current = cards[index];

  async function answer(correct: boolean) {
    if (!current || saving) return;
    const responseMs = Math.max(250, Date.now() - startedAt.current);
    setSaving(true);

    await fetch("/api/review", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        cardId: current.id,
        correct,
        responseMs,
        mode: SessionMode.REVIEW,
      }),
    }).catch(() => {});

    setSaving(false);
    const next = index + 1;
    if (next >= cards.length) {
      setDone(true);
      return;
    }
    setIndex(next);
    setFlipped(false);
  }

  if (cards.length === 0) {
    return (
      <div className="rounded-3xl border border-[#2d2a26] bg-[#161513] p-12 text-center ink-wash">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#c9a96e]/10 mb-4">
          <svg className="h-8 w-8 text-[#c9a96e]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h2 className="text-xl font-bold text-[#f5f0e6]">All caught up</h2>
        <p className="mt-2 text-sm text-[#9e9a90]">No cards due for review. Try importing more or visit the sprint.</p>
      </div>
    );
  }

  if (done) {
    return (
      <div className="rounded-3xl border border-[#2d2a26] bg-[#161513] p-12 text-center ink-wash">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#6b8e5a]/10 mb-4">
          <svg className="h-8 w-8 text-[#8fb87c]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-[#f5f0e6]">Review complete</h2>
        <p className="mt-3 text-sm text-[#9e9a90]">{cards.length} cards reviewed. Great work.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Progress */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-sm text-[#5a5650]">Card</span>
          <span className="rounded-lg bg-[#201e1b] border border-[#2d2a26] px-3 py-1 text-sm font-bold text-[#f5f0e6]">
            {index + 1} / {cards.length}
          </span>
          <span className="text-xs text-[#5a5650]">{current.type}</span>
        </div>
        <div className="h-1.5 w-32 rounded-full bg-[#201e1b] border border-[#2d2a26]/50 overflow-hidden">
          <div
            className="h-full rounded-full bg-[#4a6fa5] transition-all duration-300"
            style={{ width: `${((index + 1) / cards.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Flip card */}
      <button
        onClick={() => setFlipped(v => !v)}
        className={`flip-card min-h-[360px] w-full ${flipped ? "flipped" : ""}`}
      >
        <div className="flip-inner relative min-h-[360px] w-full">
          {/* Front */}
          <div className="flip-face absolute inset-0 rounded-3xl border border-[#2d2a26] bg-[#161513] p-8 sm:p-10 ink-wash flex flex-col items-center justify-center text-center">
            <span className="rounded-full bg-[#c9a96e]/10 border border-[#c9a96e]/20 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#c9a96e]">
              Prompt
            </span>
            <h2 className="mt-8 text-5xl sm:text-6xl font-bold text-[#f5f0e6]">{current.front}</h2>
            <p className="mt-10 text-sm text-[#5a5650]">Tap card to reveal answer</p>
          </div>
          {/* Back */}
          <div className="flip-face flip-back absolute inset-0 rounded-3xl border border-[#2d2a26] bg-[#161513] p-8 sm:p-10 ink-wash flex flex-col justify-center">
            <span className="rounded-full bg-[#6b8e5a]/10 border border-[#6b8e5a]/20 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#8fb87c] w-fit">
              Answer
            </span>
            <h3 className="mt-6 text-4xl font-bold text-[#f5f0e6]">{current.back}</h3>
            {current.reading && <p className="mt-2 text-xl text-[#9e9a90]">{current.reading}</p>}
            {current.english && <p className="mt-4 text-[#9e9a90]">{current.english}</p>}
            {current.example && (
              <div className="mt-6 rounded-xl bg-[#201e1b] border border-[#2d2a26] p-4">
                <p className="text-xs text-[#5a5650] mb-1">Example</p>
                <p className="text-sm text-[#9e9a90]">{current.example}</p>
              </div>
            )}
          </div>
        </div>
      </button>

      {/* Answer buttons */}
      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => answer(false)}
          disabled={saving}
          className="btn-press rounded-2xl border border-[#c84a3e]/30 bg-[#c84a3e]/10 px-6 py-5 text-sm font-bold text-[#e07060] hover:bg-[#c84a3e]/20 hover:border-[#c84a3e]/50 disabled:opacity-40 transition-all"
        >
          <span className="flex items-center justify-center gap-2">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
            Again
          </span>
        </button>
        <button
          onClick={() => answer(true)}
          disabled={saving}
          className="btn-press rounded-2xl border border-[#6b8e5a]/30 bg-[#6b8e5a]/10 px-6 py-5 text-sm font-bold text-[#8fb87c] hover:bg-[#6b8e5a]/20 hover:border-[#6b8e5a]/50 disabled:opacity-40 transition-all"
        >
          <span className="flex items-center justify-center gap-2">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
            Good
          </span>
        </button>
      </div>
    </div>
  );
}
