"use client";

import { AutoRuby } from "@/components/AutoRuby";
import type { LearningStage } from "@/lib/learning/types";

type AnswerChoiceProps = {
  id: string;
  text: string;
  selected: boolean;
  correct?: boolean;
  revealed?: boolean;
  stage: LearningStage;
  onSelect: (id: string) => void;
};

function rubyLevel(stage: LearningStage): "ALL" | "N5" | "N4" | "N3" | "BIZ" {
  if (stage === "N5" || stage === "SLANG_KANSAI" || stage === "N4" || stage === "BRIDGE") return "ALL";
  if (stage === "N3") return "N3";
  return "BIZ";
}

export function AnswerChoice({
  id,
  text,
  selected,
  correct,
  revealed,
  stage,
  onSelect,
}: AnswerChoiceProps) {
  const stateClass = (() => {
    if (!revealed) {
      return selected
        ? "border-cyan-300/70 bg-cyan-300/15 text-white shadow-lg shadow-cyan-950/30"
        : "border-white/10 bg-white/[0.04] text-zinc-100 hover:border-cyan-300/45 hover:bg-cyan-300/[0.08]";
    }

    if (correct) {
      return "border-emerald-300/60 bg-emerald-300/15 text-emerald-50";
    }

    if (selected && !correct) {
      return "border-red-300/60 bg-red-400/15 text-red-50";
    }

    return "border-white/10 bg-white/[0.03] text-zinc-500";
  })();

  return (
    <button
      type="button"
      onClick={() => onSelect(id)}
      className={`w-full rounded-2xl border p-4 text-left text-base transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ${stateClass}`}
    >
      <span className="font-semibold leading-7">
        <AutoRuby text={text} level={rubyLevel(stage)} />
      </span>
    </button>
  );
}
