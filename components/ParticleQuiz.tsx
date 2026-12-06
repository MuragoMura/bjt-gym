"use client";

import { useMemo, useState, Fragment } from "react";
import { LessonRunner, type LessonQuestion } from "./LessonRunner";
import { AutoRuby } from "./AutoRuby";

type Drill = {
  id: string;
  sentence: string;
  blankedSentence: string;
  correctParticle: string;
  explanation: string;
  english: string;
  category: string;
  difficulty: string;
  options: string[];
};

const DIFFICULTIES: { key: string; label: string }[] = [
  { key: "ALL", label: "All" },
  { key: "N5", label: "N5" },
  { key: "N4", label: "N4" },
  { key: "N3", label: "N3" },
  { key: "BJT", label: "BJT" },
];

// Map the difficulty filter to an AutoRuby density.
// N5 shows ruby on every known kanji, N4 hides N5 words, etc.
type RubyLevel = "N5" | "N4" | "N3" | "BIZ" | "ALL";
const LEVEL_TO_RUBY: Record<string, RubyLevel> = {
  ALL: "ALL",
  N5: "ALL",   // beginner — furigana on every kanji
  N4: "ALL",   // beginner bridge: keep furigana dense through N4
  N3: "N3",    // hide N5/N4-level, keep N3+
  BJT: "BIZ",  // only business/unknown get ruby
};

/**
 * Split a blanked sentence on "___" or "＿＿" markers and render each kanji-containing
 * chunk through AutoRuby so beginners see furigana on every unknown kanji.
 */
function renderBlankedWithRuby(
  blankedSentence: string,
  level: RubyLevel,
): React.ReactNode {
  // Accept both ASCII "___" and full-width "＿＿" / "＿＿＿" as the blank marker
  const parts = blankedSentence.split(/(_{2,}|＿{2,})/);
  return (
    <>
      {parts.map((part, i) => {
        if (/^(_{2,}|＿{2,})$/.test(part)) {
          return (
            <span
              key={i}
              className="mx-1 inline-block rounded bg-[#c84a3e]/10 px-2 py-0.5 text-[#c9a96e] font-semibold tabular-nums"
            >
              ＿＿
            </span>
          );
        }
        if (!part) return null;
        return (
          <Fragment key={i}>
            <AutoRuby text={part} level={level} />
          </Fragment>
        );
      })}
    </>
  );
}

export function ParticleQuiz({ items }: { items: Drill[] }) {
  const [filter, setFilter] = useState<string>("N5");
  const [running, setRunning] = useState(false);

  const filtered = useMemo(() => {
    if (filter === "ALL") return items;
    return items.filter(i => i.difficulty.startsWith(filter));
  }, [items, filter]);

  const rubyLevel: RubyLevel = LEVEL_TO_RUBY[filter] ?? "ALL";

  const questions: LessonQuestion[] = useMemo(() => {
    return filtered.map(d => {
      const correctIndex = Math.max(0, d.options.indexOf(d.correctParticle));
      return {
        kind: "mcq" as const,
        id: d.id,
        promptNode: renderBlankedWithRuby(d.blankedSentence, rubyLevel),
        promptEn: d.english,
        choices: d.options,
        correctIndex,
        explanation: d.explanation + (d.category ? ` (Category: ${d.category})` : ""),
        tag: d.difficulty.replace("_MID", "").replace("_LOW", "").replace("_HIGH", ""),
      };
    });
  }, [filtered, rubyLevel]);

  if (running) {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-xs text-[#5a5650]">{filtered.length} drills · {filter}</p>
          <button
            type="button"
            onClick={() => setRunning(false)}
            className="text-xs text-[#9e9a90] hover:text-[#f5f0e6]"
          >
            ← Back to filter
          </button>
        </div>
        <LessonRunner
          questions={questions}
          mode="REVIEW"
          category={`Particles · ${filter}`}
          title="Particle drill"
          autoRubyLevel={rubyLevel}
        />
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-[#5a5650] mb-3">Choose difficulty</p>
        <div className="flex flex-wrap gap-2">
          {DIFFICULTIES.map(d => (
            <button
              key={d.key}
              type="button"
              onClick={() => setFilter(d.key)}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all ${
                filter === d.key
                  ? "bg-[#4a6fa5]/10 border border-[#4a6fa5]/30 text-[#7aa3d1]"
                  : "border border-[#2d2a26] bg-[#201e1b] text-[#9e9a90] hover:border-[#3a3632]"
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-[#2d2a26] bg-[#161513] p-6 ink-wash space-y-4">
        <p className="text-sm text-[#9e9a90]">
          Ready to drill <strong className="text-[#f5f0e6]">{filtered.length}</strong> particle questions at{" "}
          <strong className="text-[#c9a96e]">{filter}</strong> level.{" "}
          {filter === "N5" && (
            <span className="text-[#7ad3a3]">Furigana shown on every kanji — beginner friendly.</span>
          )}
          {filter === "N4" && (
            <span className="text-[#5a6cff]">Furigana stays dense through N4 so checkpoint drills remain readable.</span>
          )}
          {(filter === "N3" || filter === "BJT") && (
            <span className="text-[#c9a96e]">Furigana only on advanced/business kanji.</span>
          )}
        </p>
        <p className="text-sm text-[#9e9a90]">
          Each question shows a sentence with one particle removed; pick the correct one. Get
          instant feedback + explanation.
        </p>
        <button
          type="button"
          onClick={() => setRunning(true)}
          disabled={filtered.length === 0}
          className="rounded-xl bg-[#4a6fa5] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#5a7eb6] disabled:opacity-50 transition-colors"
        >
          Start drill →
        </button>
      </div>

      {/* Sample preview — render with AutoRuby so the preview matches the drill */}
      {filtered.slice(0, 3).map(d => (
        <div key={d.id} className="rounded-xl border border-[#2d2a26] bg-[#161513] p-4 space-y-1">
          <div className="text-sm text-[#f5f0e6] leading-[2]">
            {renderBlankedWithRuby(d.blankedSentence, rubyLevel)}
          </div>
          <p className="text-[10px] text-[#5a5650]">
            {d.english} · {d.category}
          </p>
        </div>
      ))}
    </div>
  );
}
