"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { SessionMode } from "@/lib/domain";
import { Furigana } from "@/components/Furigana";

type Card = {
  id: string;
  type: string;
  front: string;
  back: string;
  reading: string | null;
  english: string | null;
  example: string | null;
  businessContext: string | null;
  plainForm: string | null;
  sonkeigo: string | null;
  kenjougo: string | null;
  teineigo: string | null;
};

type ResultRecord = { cardId: string; correct: boolean; responseMs: number };

export function SprintStudy({ cards }: { cards: Card[] }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [startedAt, setStartedAt] = useState(Date.now());
  const [elapsed, setElapsed] = useState(0);
  const [done, setDone] = useState(false);
  const [saving, setSaving] = useState(false);
  const results = useRef<ResultRecord[]>([]);

  const current = cards[index];

  useEffect(() => {
    if (done) return;
    const interval = setInterval(() => {
      setElapsed(Date.now() - startedAt);
    }, 250);
    return () => clearInterval(interval);
  }, [startedAt, done]);

  const seconds = Math.floor(elapsed / 1000);
  const danger = seconds >= 30;
  const expired = seconds >= 45;

  const progress = useMemo(() => {
    if (cards.length === 0) return 0;
    return Math.round(((index + 1) / cards.length) * 100);
  }, [index, cards.length]);

  const timerColor = expired
    ? { bg: "bg-[#e0463a]", text: "text-white", border: "border-[#e0463a]/50" }
    : danger
      ? { bg: "bg-[#e0463a]/15", text: "text-[#ff7a5c]", border: "border-[#e0463a]/30" }
      : { bg: "bg-[#7ad3a3]/10", text: "text-[#a8e8c4]", border: "border-[#7ad3a3]/30" };

  async function answer(correct: boolean) {
    if (!current || saving) return;
    const responseMs = elapsed;
    const isCorrect = correct && !expired;
    setSaving(true);

    results.current.push({ cardId: current.id, correct: isCorrect, responseMs });

    await fetch("/api/review", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        cardId: current.id,
        correct: isCorrect,
        responseMs,
        mode: SessionMode.VOCAB_SPRINT,
      }),
    }).catch(() => {});

    const nextIndex = index + 1;
    if (nextIndex >= cards.length) {
      const allResults = results.current;
      const totalQ = allResults.length;
      const correctQ = allResults.filter(r => r.correct).length;
      const avgMs = totalQ > 0 ? Math.round(allResults.reduce((s, r) => s + r.responseMs, 0) / totalQ) : 0;

      await fetch("/api/sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: SessionMode.VOCAB_SPRINT,
          category: "Sprint",
          totalQuestions: totalQ,
          correctQuestions: correctQ,
          averageResponseMs: avgMs,
          endedAt: new Date().toISOString(),
        }),
      }).catch(() => {});

      setDone(true);
      setSaving(false);
      return;
    }

    setFlipped(false);
    setElapsed(0);
    setStartedAt(Date.now());
    setIndex(nextIndex);
    setSaving(false);
  }

  if (cards.length === 0) {
    return (
      <div className="glass p-12 text-center">
        <p className="text-white/40">No cards available. Seed or import cards first.</p>
      </div>
    );
  }

  if (done) {
    const allResults = results.current;
    const correct = allResults.filter(r => r.correct).length;
    const accuracy = Math.round((correct / allResults.length) * 100);
    const avgSec = Math.round(allResults.reduce((s, r) => s + r.responseMs, 0) / allResults.length / 1000);

    return (
      <div className="glass-strong p-10 sm:p-14 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f5c453]/10 mb-4">
          <svg className="h-8 w-8 text-[#f5c453]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a3 3 0 01-5.007 0" />
          </svg>
        </div>
        <h2 className="jp text-3xl font-bold text-[#f4f1ea]">
          <Furigana ja="修行完了" reading="しゅぎょうかんりょう" rubyClass="text-[16px] text-white/40" />
        </h2>
        <p className="mono text-xs uppercase tracking-widest text-white/25 mt-2">Sprint Complete</p>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div className="glass p-6">
            <p className="mono text-xs text-white/25 uppercase tracking-wider">Accuracy</p>
            <p className={`mt-2 text-4xl font-bold ${accuracy >= 70 ? "text-[#a8e8c4]" : accuracy >= 40 ? "text-[#f5d68a]" : "text-[#ffb1a6]"}`}>
              {accuracy}%
            </p>
          </div>
          <div className="glass p-6">
            <p className="mono text-xs text-white/25 uppercase tracking-wider">Avg Speed</p>
            <p className="mt-2 text-4xl font-bold text-[#f4f1ea]">{avgSec}s</p>
          </div>
          <div className="glass p-6">
            <p className="mono text-xs text-white/25 uppercase tracking-wider">Cards</p>
            <p className="mt-2 text-4xl font-bold text-[#f4f1ea]">
              {correct}/{allResults.length}
            </p>
          </div>
        </div>
        <button
          onClick={() => {
            results.current = [];
            setIndex(0);
            setFlipped(false);
            setElapsed(0);
            setStartedAt(Date.now());
            setDone(false);
          }}
          className="btn btn-primary btn-press mt-10 inline-flex items-center gap-2 text-sm"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182" />
          </svg>
          Restart Sprint
        </button>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
      <section className="glass-strong p-6 sm:p-8">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="chip chip-red">
                <Furigana ja="修行" reading="しゅぎょう" rubyClass="text-[8px] text-white/50" /> · Sprint
              </span>
              <span className="chip">{current.type.toUpperCase()}</span>
            </div>
            <p className="mono text-xs text-white/20 mt-2 uppercase tracking-widest">
              Card {index + 1} / {cards.length} · {progress}%
            </p>
          </div>
          <div className={`rounded-2xl border px-5 py-3 text-2xl font-bold ${timerColor.bg} ${timerColor.text} ${timerColor.border}`}>
            {45 - Math.min(seconds, 45)}s
          </div>
        </div>

        {/* Progress bar */}
        <div className="mb-6 h-1.5 rounded-full bg-white/5 overflow-hidden">
          <div className="h-full rounded-full bg-gradient-to-r from-[#5a6cff] to-[#a87bff] transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>

        {/* Flip card */}
        <button onClick={() => setFlipped(v => !v)} className={`flip-card min-h-[360px] w-full ${flipped ? "flipped" : ""}`}>
          <div className="flip-inner relative min-h-[360px] w-full">
            <div className="flip-face absolute inset-0 glass p-8 flex flex-col items-center justify-center text-center">
              <span className="mono rounded-full bg-[#f5c453]/10 border border-[#f5c453]/20 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#f5d68a]">
                Front
              </span>
              <h2 className="mt-8 text-4xl sm:text-5xl font-bold leading-tight text-[#f4f1ea]">{current.front}</h2>
              {current.businessContext && <p className="mt-6 max-w-2xl text-white/40">{current.businessContext}</p>}
              <p className="mt-10 text-sm text-white/20 mono uppercase tracking-widest">Tap to flip</p>
            </div>
            <div className="flip-face flip-back absolute inset-0 glass-strong p-8 flex flex-col justify-center">
              <span className="mono rounded-full bg-[#7ad3a3]/10 border border-[#7ad3a3]/20 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#a8e8c4] w-fit">
                Back
              </span>
              <h2 className="mt-6 text-3xl font-bold text-[#f4f1ea]">{current.back}</h2>
              {current.reading && <p className="mt-2 text-xl jp text-white/50">{current.reading}</p>}
              {current.english && <p className="mt-4 text-white/40">{current.english}</p>}
              {current.example && (
                <div className="mt-6 glass p-4">
                  <p className="mono text-xs text-white/20 mb-1 uppercase tracking-wider">Example</p>
                  <p className="text-sm text-white/40">{current.example}</p>
                </div>
              )}
            </div>
          </div>
        </button>

        {/* Answer buttons */}
        <div className="mt-5 grid grid-cols-4 gap-3">
          <button
            onClick={() => answer(false)}
            disabled={saving}
            className="btn btn-press flex-col gap-1 py-3 text-xs"
            style={{ background: "linear-gradient(180deg, #e0463a22, #e0463a10)", borderColor: "#e0463a55", color: "white" }}
          >
            <span className="jp text-base text-[#e0463a]">
              <Furigana ja="知らない" reading="しらない" rubyClass="text-[9px] text-[#e0463a]/70" />
            </span>
            <span className="mono text-[10px] text-white/30 uppercase tracking-wider">Again · 1</span>
          </button>
          <button
            onClick={() => answer(false)}
            disabled={saving}
            className="btn btn-press flex-col gap-1 py-3 text-xs"
            style={{ background: "linear-gradient(180deg, #f5c45322, #f5c45310)", borderColor: "#f5c45355", color: "white" }}
          >
            <span className="jp text-base text-[#f5c453]">
              <Furigana ja="難しい" reading="むずかしい" rubyClass="text-[9px] text-[#f5c453]/70" />
            </span>
            <span className="mono text-[10px] text-white/30 uppercase tracking-wider">Hard · 2</span>
          </button>
          <button
            onClick={() => answer(true)}
            disabled={saving}
            className="btn btn-press flex-col gap-1 py-3 text-xs"
            style={{ background: "linear-gradient(180deg, #7ad3a322, #7ad3a310)", borderColor: "#7ad3a355", color: "white" }}
          >
            <span className="jp text-base text-[#7ad3a3]">
              <Furigana ja="良い" reading="よい" rubyClass="text-[9px] text-[#7ad3a3]/70" />
            </span>
            <span className="mono text-[10px] text-white/30 uppercase tracking-wider">Good · 3</span>
          </button>
          <button
            onClick={() => answer(true)}
            disabled={saving}
            className="btn btn-press flex-col gap-1 py-3 text-xs"
            style={{ background: "linear-gradient(180deg, #5a6cff22, #5a6cff10)", borderColor: "#5a6cff55", color: "white" }}
          >
            <span className="jp text-base text-[#5a6cff]">
              <Furigana ja="楽勝" reading="らくしょう" rubyClass="text-[9px] text-[#5a6cff]/70" />
            </span>
            <span className="mono text-[10px] text-white/30 uppercase tracking-wider">Easy · 4</span>
          </button>
        </div>
      </section>

      {/* Sidebar */}
      <aside className="space-y-4">
        <div className="glass p-5 relative overflow-hidden">
          <div className="kanji-watermark jp text-[160px] -right-5 -bottom-8 leading-none">
            <Furigana ja="敬" reading="けい" rubyClass="text-[40px] text-white/20" />
          </div>
          <h3 className="jp font-semibold text-[#f4f1ea]">
            <Furigana ja="敬語方向" reading="けいごほうこう" rubyClass="text-[10px] text-white/40" />
          </h3>
          <p className="mono text-xs text-white/20 mt-1 uppercase tracking-wider">Keigo Direction</p>
          <div className="mt-4 space-y-3 text-sm">
            {[
              { label: "Plain", value: current.plainForm },
              { label: "Sonkeigo / Client", value: current.sonkeigo },
              { label: "Kenjougo / Self", value: current.kenjougo },
              { label: "Teineigo", value: current.teineigo },
            ].map(item => (
              <div key={item.label} className="flex justify-between gap-3 py-1 border-b border-white/5 last:border-0">
                <span className="mono text-xs text-white/25 uppercase tracking-wider">{item.label}</span>
                <span className="text-white/50 font-medium">{item.value ?? "—"}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass p-5 border-l-[3px] border-l-[#e0463a]">
          <h3 className="jp font-semibold text-[#ffb1a6]">
            <Furigana ja="BJT 規則" reading="BJT きそく" rubyClass="text-[10px] text-[#ffb1a6]/70" />
          </h3>
          <p className="mt-3 text-sm text-white/40">
            Over 45 seconds counts as not test-ready. Over 30 seconds: mark for compression review.
          </p>
        </div>

        <div className="glass p-5">
          <h3 className="font-semibold text-[#f4f1ea]">Context</h3>
          <p className="mt-3 text-sm text-white/40">
            This sprint logs reviews + sessions when complete. Use it for daily warm-up or pre-meeting prep.
          </p>
        </div>
      </aside>
    </div>
  );
}
