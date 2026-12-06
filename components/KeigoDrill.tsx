"use client";

import { useMemo, useState } from "react";
import { LessonRunner, type LessonQuestion } from "./LessonRunner";

type Lesson = {
  id: string;
  plain: string;
  reading: string;
  teineigo: string;
  sonkeigo: string;
  kenjougo: string;
  english: string;
  example: string | null;
  exampleEn: string | null;
  category: string;
};

type Direction = "sonkeigo" | "kenjougo" | "teineigo";
type Mode = "mcq" | "input";

const DIRECTIONS: { key: Direction; label: string; ja: string; desc: string }[] = [
  { key: "sonkeigo", label: "Sonkeigo (honorific)", ja: "尊敬語", desc: "For actions done by a superior or customer" },
  { key: "kenjougo", label: "Kenjougo (humble)", ja: "謙譲語", desc: "For your own actions, toward an in-group" },
  { key: "teineigo", label: "Teineigo (polite)", ja: "丁寧語", desc: "Standard ます/です form" },
];

export function KeigoDrill({ lessons }: { lessons: Lesson[] }) {
  const [direction, setDirection] = useState<Direction>("sonkeigo");
  const [mode, setMode] = useState<Mode>("mcq");
  const [running, setRunning] = useState(false);
  const [catFilter, setCatFilter] = useState<string>("all");

  const filtered = useMemo(() => {
    let s = lessons.filter(l => {
      const ans = l[direction];
      return ans && ans !== "—";
    });
    if (catFilter !== "all") s = s.filter(l => l.category === catFilter);
    return s;
  }, [lessons, direction, catFilter]);

  const questions: LessonQuestion[] = useMemo(() => {
    const sample = [...filtered].sort(() => Math.random() - 0.5).slice(0, 20);
    return sample.map(l => {
      const correct = l[direction];
      if (mode === "input") {
        return {
          kind: "input" as const,
          id: `${l.id}-${direction}`,
          promptJa: l.plain,
          promptReading: l.reading,
          promptEn: `Convert to ${direction} — ${l.english}`,
          expected: String(correct).split("/").map(s => s.trim()),
          explanation:
            l.example && l.exampleEn
              ? `${l.example}\n${l.exampleEn}`
              : `All forms: sonkeigo ${l.sonkeigo} · kenjougo ${l.kenjougo} · teineigo ${l.teineigo}`,
          tag: l.category,
        };
      }
      const distractors = filtered
        .filter(o => o.id !== l.id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map(o => o[direction])
        .filter(x => x && x !== "—");
      const choicesSet = Array.from(new Set([String(correct), ...distractors.map(String)]));
      while (choicesSet.length < 4) choicesSet.push("—");
      const choices = choicesSet.slice(0, 4).sort(() => Math.random() - 0.5);
      return {
        kind: "mcq" as const,
        id: `${l.id}-${direction}`,
        promptJa: l.plain,
        promptReading: l.reading,
        promptEn: `Convert to ${direction} — ${l.english}`,
        choices,
        correctIndex: choices.indexOf(String(correct)),
        explanation:
          l.example && l.exampleEn
            ? `${l.example}\n${l.exampleEn}`
            : `All forms: sonkeigo ${l.sonkeigo} · kenjougo ${l.kenjougo} · teineigo ${l.teineigo}`,
        tag: l.category,
      };
    });
  }, [filtered, direction, mode]);

  const categories = Array.from(new Set(lessons.map(l => l.category)));

  if (running) {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-xs text-[#5a5650]">
            Drill · {direction} · {mode === "input" ? "typed" : "MCQ"} · {questions.length} items
          </p>
          <button
            type="button"
            onClick={() => setRunning(false)}
            className="text-xs text-[#9e9a90] hover:text-[#f5f0e6]"
          >
            ← Back to setup
          </button>
        </div>
        <LessonRunner
          questions={questions}
          mode="KEIGO_DIRECTION"
          category={`Keigo · ${direction}`}
          title="Keigo conversion"
        />
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-[#5a5650] mb-2">Direction</p>
        <div className="grid gap-2 sm:grid-cols-3">
          {DIRECTIONS.map(d => (
            <button
              key={d.key}
              type="button"
              onClick={() => setDirection(d.key)}
              className={`rounded-xl border p-3 text-left transition-all ${
                direction === d.key
                  ? "bg-[#c84a3e]/10 border-[#c84a3e]/40 text-[#e07060]"
                  : "border-[#2d2a26] bg-[#201e1b] text-[#9e9a90] hover:border-[#3a3632]"
              }`}
            >
              <p className="text-sm font-semibold">{d.label}</p>
              <p className="text-[10px] text-[#5a5650]">{d.ja} · {d.desc}</p>
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-[#5a5650] mb-2">Mode</p>
        <div className="flex gap-2">
          {(["mcq", "input"] as const).map(m => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all ${
                mode === m
                  ? "bg-[#4a6fa5]/10 border border-[#4a6fa5]/40 text-[#7aa3d1]"
                  : "border border-[#2d2a26] bg-[#201e1b] text-[#9e9a90] hover:border-[#3a3632]"
              }`}
            >
              {m === "mcq" ? "Multiple choice" : "Type the form"}
            </button>
          ))}
        </div>
      </div>

      {categories.length > 1 && (
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#5a5650] mb-2">Filter</p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCatFilter("all")}
              className={`rounded-lg px-3 py-1.5 text-xs transition-all ${
                catFilter === "all"
                  ? "bg-[#c9a96e]/10 border border-[#c9a96e]/30 text-[#d4b87a]"
                  : "border border-[#2d2a26] bg-[#201e1b] text-[#9e9a90] hover:border-[#3a3632]"
              }`}
            >
              All ({lessons.length})
            </button>
            {categories.map(cat => (
              <button
                key={cat}
                type="button"
                onClick={() => setCatFilter(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs transition-all ${
                  catFilter === cat
                    ? "bg-[#c9a96e]/10 border border-[#c9a96e]/30 text-[#d4b87a]"
                    : "border border-[#2d2a26] bg-[#201e1b] text-[#9e9a90] hover:border-[#3a3632]"
                }`}
              >
                {cat} ({lessons.filter(l => l.category === cat).length})
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="rounded-2xl border border-[#2d2a26] bg-[#161513] p-6 ink-wash space-y-4">
        <p className="text-sm text-[#9e9a90]">
          Ready to drill <strong className="text-[#f5f0e6]">{Math.min(20, filtered.length)}</strong> conversions →{" "}
          <strong className="text-[#c9a96e]">{direction}</strong> ({mode === "input" ? "typed" : "MCQ"}).
        </p>
        <button
          type="button"
          onClick={() => setRunning(true)}
          disabled={filtered.length === 0}
          className="rounded-xl bg-[#c84a3e] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#d4533e] disabled:opacity-50 transition-colors"
        >
          Start drill →
        </button>
      </div>

      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.slice(0, 9).map(l => (
          <div
            key={l.id}
            className="rounded-xl border border-[#2d2a26] bg-[#161513] p-4"
          >
            <p className="text-sm text-[#f5f0e6] font-semibold">{l.plain}</p>
            <p className="text-[10px] text-[#5a5650] mb-2">{l.english}</p>
            <p className="text-xs">
              <span className="text-[#5a5650]">→ {direction}:</span>{" "}
              <span className="text-[#c9a96e]">{String(l[direction])}</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
