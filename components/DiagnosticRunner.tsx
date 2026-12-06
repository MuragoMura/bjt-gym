"use client";

import { useState } from "react";
import Link from "next/link";
import { Furigana } from "./Furigana";

type Item = {
  id: string;
  cardId: string;
  front: string;
  reading: string | null;
  back: string;
  level: string;
  choices: string[];
  correctIndex: number;
};

type Response = { cardId: string; level: string; correct: boolean };

type Phase = "intro" | "running" | "complete";

export function DiagnosticRunner() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [items, setItems] = useState<Item[]>([]);
  const [pos, setPos] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [responses, setResponses] = useState<Response[]>([]);
  const [result, setResult] = useState<{ scores: Record<string, number>; overall: number } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function start() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/diagnostic");
      const data = await res.json();
      if (!data.items || data.items.length === 0) {
        throw new Error("No diagnostic items returned — seed the database first.");
      }
      setItems(data.items);
      setPos(0);
      setSelected(null);
      setRevealed(false);
      setResponses([]);
      setResult(null);
      setPhase("running");
    } catch (e) {
      setError(String(e));
    } finally {
      setLoading(false);
    }
  }

  async function finish(finalResponses: Response[]) {
    setLoading(true);
    try {
      const res = await fetch("/api/diagnostic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ responses: finalResponses }),
      });
      const data = await res.json();
      setResult({ scores: data.scores ?? {}, overall: data.overall ?? 0 });

      // also log a session for hour tracking
      void fetch("/api/sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "REVIEW",
          category: "Diagnostic",
          totalQuestions: finalResponses.length,
          correctQuestions: finalResponses.filter(r => r.correct).length,
          averageResponseMs: 8000,
          durationSec: finalResponses.length * 8,
        }),
      }).catch(() => {});

      setPhase("complete");
    } catch (e) {
      setError(String(e));
    } finally {
      setLoading(false);
    }
  }

  function pick(i: number) {
    if (revealed) return;
    setSelected(i);
    const cur = items[pos];
    const correct = i === cur.correctIndex;
    const newResponse: Response = { cardId: cur.cardId, level: cur.level, correct };
    setResponses(r => [...r, newResponse]);
    setRevealed(true);

    // fire-and-forget SRS update
    void fetch("/api/review", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cardId: cur.cardId, correct, responseMs: 8000, mode: "REVIEW" }),
    }).catch(() => {});
  }

  function next() {
    if (pos + 1 >= items.length) {
      finish(responses);
    } else {
      setPos(pos + 1);
      setSelected(null);
      setRevealed(false);
    }
  }

  // ── intro ──────────────────────────────────────────────
  if (phase === "intro") {
    return (
      <div className="rounded-3xl border border-[#2d2a26] bg-[#161513] p-8 ink-wash space-y-5">
        <div>
          <h2 className="text-xl font-semibold text-[#f5f0e6]">Adaptive diagnostic test</h2>
          <p className="text-xs text-[#5a5650]">
            <Furigana ja="診断テスト" reading="しんだん テスト" rubyClass="text-[8px] text-[#5a5650]/60" />
          </p>
        </div>
        <p className="text-sm text-[#9e9a90] leading-relaxed">
          A stratified sample of up to 20 vocabulary items: 5 N5, 5 N4, 5 N3, and 5 business/keigo cards.
          Pick the English meaning for each Japanese word. On completion, your per-level accuracy is
          written as a <strong className="text-[#f5f0e6]">floor</strong> on the matching phase readiness —
          it never pulls a higher score down.
        </p>
        {error && <p className="text-sm text-[#e07060]">{error}</p>}
        <button
          type="button"
          onClick={start}
          disabled={loading}
          className="rounded-xl bg-[#c84a3e] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#d4533e] disabled:opacity-40 transition-colors"
        >
          {loading ? "Loading…" : "Start diagnostic →"}
        </button>
      </div>
    );
  }

  // ── running ────────────────────────────────────────────
  if (phase === "running") {
    const cur = items[pos];
    if (!cur) return null;
    const progress = ((pos + (revealed ? 1 : 0)) / items.length) * 100;

    return (
      <div className="space-y-5">
        <div className="flex items-center justify-between text-xs text-[#5a5650]">
          <span>
            Question {pos + 1} / {items.length} ·{" "}
            <span className="text-[#c9a96e] font-semibold">{cur.level}</span>
          </span>
          <span>
            ✓ {responses.filter(r => r.correct).length} · ✗ {responses.filter(r => !r.correct).length}
          </span>
        </div>
        <div className="h-1 w-full overflow-hidden rounded-full bg-[#201e1b]">
          <div className="h-full rounded-full bg-[#c84a3e] transition-all" style={{ width: `${progress}%` }} />
        </div>

        <div className="rounded-3xl border border-[#2d2a26] bg-[#161513] p-6 sm:p-8 text-center ink-wash">
          <p className="text-[10px] uppercase tracking-widest text-[#5a5650] mb-3">
            What does this mean in English?
          </p>
          <p className="text-4xl sm:text-5xl font-bold text-[#f5f0e6]">
            {cur.reading ? <Furigana ja={cur.front} reading={cur.reading} /> : cur.front}
          </p>
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          {cur.choices.map((choice, i) => {
            const isCorrect = revealed && i === cur.correctIndex;
            const isWrong = revealed && i === selected && i !== cur.correctIndex;
            return (
              <button
                key={i}
                type="button"
                onClick={() => pick(i)}
                disabled={revealed}
                className={`rounded-xl border px-4 py-3 text-left text-sm transition-all ${
                  isCorrect
                    ? "border-[#6b8e5a]/60 bg-[#6b8e5a]/15 text-[#bcd8a8]"
                    : isWrong
                    ? "border-[#c84a3e]/60 bg-[#c84a3e]/15 text-[#f0a59a]"
                    : "border-[#2d2a26] bg-[#0c0b0a] text-[#f5f0e6] hover:border-[#3a3632]"
                }`}
              >
                <span className="text-[10px] text-[#5a5650] mr-2">{String.fromCharCode(65 + i)}.</span>
                {choice}
              </button>
            );
          })}
        </div>

        {revealed && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={next}
              className="rounded-xl bg-[#c84a3e] px-5 py-2 text-sm font-semibold text-white hover:bg-[#d4533e]"
            >
              {pos + 1 >= items.length ? "Finish →" : "Next →"}
            </button>
          </div>
        )}
      </div>
    );
  }

  // ── complete ───────────────────────────────────────────
  if (phase === "complete" && result) {
    const entries = Object.entries(result.scores);
    return (
      <div className="rounded-3xl border border-[#2d2a26] bg-[#161513] p-6 sm:p-8 ink-wash space-y-6">
        <div>
          <h2 className="text-xl font-semibold text-[#f5f0e6]">Diagnostic complete</h2>
          <p className="text-xs text-[#5a5650]">
            <Furigana ja="診断完了" reading="しんだん かんりょう" rubyClass="text-[8px] text-[#5a5650]/60" />
          </p>
        </div>

        <div className="rounded-2xl border border-[#2d2a26] bg-[#0c0b0a] p-5 text-center">
          <p className="text-[10px] uppercase tracking-widest text-[#5a5650]">Overall accuracy</p>
          <p className="mt-2 text-5xl font-bold text-[#f5f0e6]">{result.overall}%</p>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-[#5a5650]">Per-level breakdown</p>
          {entries.map(([level, score]) => (
            <LevelBar key={level} level={level} score={score} />
          ))}
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          <Recommendation entries={entries} />
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setPhase("intro")}
            className="rounded-xl bg-[#c84a3e] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#d4533e]"
          >
            Run again
          </button>
          <Link
            href="/course"
            className="rounded-xl border border-[#2d2a26] bg-[#201e1b] px-5 py-2.5 text-sm font-semibold text-[#f5f0e6] hover:border-[#3a3632]"
          >
            View course track →
          </Link>
        </div>
      </div>
    );
  }

  return null;
}

function LevelBar({ level, score }: { level: string; score: number }) {
  const accent =
    level === "N5" ? "#c84a3e" :
    level === "N4" ? "#c9a96e" :
    level === "N3" ? "#4a6fa5" :
    "#6b8e5a";
  const label = level === "BIZ" ? "Business / Keigo" : `JLPT ${level}`;
  return (
    <div>
      <div className="flex items-center justify-between text-sm mb-1">
        <span className="text-[#f5f0e6]">{label}</span>
        <span className="font-bold" style={{ color: accent }}>{score}%</span>
      </div>
      <div className="h-2 rounded-full bg-[#201e1b] overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ background: accent, width: `${score}%` }}
        />
      </div>
    </div>
  );
}

function Recommendation({ entries }: { entries: [string, number][] }) {
  const weakest = [...entries].sort((a, b) => a[1] - b[1])[0];
  const strongest = [...entries].sort((a, b) => b[1] - a[1])[0];
  if (!weakest || !strongest) return null;

  const routeFor = (level: string) =>
    level === "N5" ? "/n5" :
    level === "N4" ? "/n4" :
    level === "N3" ? "/n3" :
    "/keigo";

  const labelFor = (level: string) =>
    level === "BIZ" ? "Business / Keigo" : `JLPT ${level}`;

  return (
    <>
      <Link
        href={routeFor(weakest[0])}
        className="block rounded-xl border border-[#c84a3e]/30 bg-[#c84a3e]/10 p-4 hover:bg-[#c84a3e]/15 transition-colors"
      >
        <p className="text-[10px] uppercase tracking-widest text-[#e07060] font-bold">Focus here</p>
        <p className="mt-1 text-sm text-[#f5f0e6]">
          <strong>{labelFor(weakest[0])}</strong> — {weakest[1]}% accuracy
        </p>
        <p className="text-xs text-[#9e9a90]">Start drilling this level →</p>
      </Link>
      <Link
        href={routeFor(strongest[0])}
        className="block rounded-xl border border-[#6b8e5a]/30 bg-[#6b8e5a]/10 p-4 hover:bg-[#6b8e5a]/15 transition-colors"
      >
        <p className="text-[10px] uppercase tracking-widest text-[#8fb87c] font-bold">Strongest</p>
        <p className="mt-1 text-sm text-[#f5f0e6]">
          <strong>{labelFor(strongest[0])}</strong> — {strongest[1]}% accuracy
        </p>
        <p className="text-xs text-[#9e9a90]">Keep it sharp →</p>
      </Link>
    </>
  );
}
