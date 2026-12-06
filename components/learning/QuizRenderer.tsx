"use client";

import { useMemo, useState } from "react";
import { AutoRuby } from "@/components/AutoRuby";
import type { LearningStage, QuizQuestion } from "@/lib/learning/types";
import { AnswerChoice } from "./AnswerChoice";

type QuizRendererProps = {
  question: QuizQuestion;
  stage: LearningStage;
  eyebrow?: string;
  onAnswered?: (choiceId: string, correct: boolean) => void;
};

function rubyLevel(stage: LearningStage): "ALL" | "N5" | "N4" | "N3" | "BIZ" {
  if (stage === "N5" || stage === "SLANG_KANSAI" || stage === "N4" || stage === "BRIDGE") return "ALL";
  if (stage === "N3") return "N3";
  return "BIZ";
}

export function QuizRenderer({
  question,
  stage,
  eyebrow = "Checkpoint",
  onAnswered,
}: QuizRendererProps) {
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);

  const isCorrect = selectedChoiceId === question.correctChoiceId;

  const explanation = useMemo(() => {
    if (!revealed) return null;

    if (isCorrect) return question.explanation;

    if (
      selectedChoiceId &&
      question.wrongExplanations &&
      question.wrongExplanations[selectedChoiceId]
    ) {
      return question.wrongExplanations[selectedChoiceId];
    }

    return question.explanation;
  }, [revealed, isCorrect, selectedChoiceId, question]);

  function handleSelect(id: string) {
    if (revealed) return;
    setSelectedChoiceId(id);
  }

  function handleCheck() {
    if (!selectedChoiceId) return;
    setRevealed(true);
    onAnswered?.(selectedChoiceId, selectedChoiceId === question.correctChoiceId);
  }

  return (
    <div className="space-y-5">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300">
          {eyebrow}
        </p>
        <h3 className="mt-3 text-2xl font-black tracking-tight text-white">
          <AutoRuby text={question.prompt} level={rubyLevel(stage)} />
        </h3>
        {question.japanese && (
          <p className="mt-4 rounded-2xl border border-white/10 bg-black/30 p-4 text-3xl font-black text-white">
            <AutoRuby text={question.japanese} level={rubyLevel(stage)} />
          </p>
        )}
      </div>

      <div className="space-y-3">
        {question.choices.map((choice) => (
          <AnswerChoice
            key={choice.id}
            id={choice.id}
            text={choice.text}
            selected={selectedChoiceId === choice.id}
            correct={choice.id === question.correctChoiceId}
            revealed={revealed}
            stage={stage}
            onSelect={handleSelect}
          />
        ))}
      </div>

      {!revealed && (
        <button
          type="button"
          disabled={!selectedChoiceId}
          onClick={handleCheck}
          className="w-full rounded-2xl bg-white px-5 py-4 font-bold text-zinc-950 transition hover:bg-cyan-100 disabled:cursor-not-allowed disabled:opacity-35"
        >
          Check
        </button>
      )}

      {revealed && explanation && (
        <div
          className={`rounded-2xl border p-4 ${
            isCorrect
              ? "border-emerald-300/35 bg-emerald-300/10 text-emerald-50"
              : "border-red-300/35 bg-red-400/10 text-red-50"
          }`}
        >
          <p className="font-bold">{isCorrect ? "Correct" : "Not quite"}</p>
          <p className="mt-2 leading-7 text-zinc-200">
            <AutoRuby text={explanation} level={rubyLevel(stage)} />
          </p>
        </div>
      )}
    </div>
  );
}
