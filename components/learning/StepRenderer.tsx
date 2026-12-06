"use client";

import { useEffect, useMemo, useState } from "react";
import { AutoRuby } from "@/components/AutoRuby";
import type { LearningStage, LessonStep } from "@/lib/learning/types";
import { QuizRenderer } from "./QuizRenderer";

type StepRendererProps = {
  step: LessonStep;
  stage: LearningStage;
};

function rubyLevel(stage: LearningStage): "ALL" | "N5" | "N4" | "N3" | "BIZ" {
  if (stage === "N5" || stage === "SLANG_KANSAI" || stage === "N4" || stage === "BRIDGE") return "ALL";
  if (stage === "N3") return "N3";
  return "BIZ";
}

function JapaneseLine({
  text,
  stage,
  className = "",
}: {
  text: string;
  stage: LearningStage;
  className?: string;
}) {
  return (
    <AutoRuby
      text={text}
      level={rubyLevel(stage)}
      rubyClass="text-[11px] text-cyan-200/90"
      className={className}
    />
  );
}

function SentenceBuilder({
  step,
  stage,
}: {
  step: LessonStep;
  stage: LearningStage;
}) {
  const builder = step.sentenceBuilder;
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);

  const tiles = useMemo(
    () =>
      (builder?.tiles ?? []).map((tile, index) => ({
        id: `${index}-${tile}`,
        text: tile,
      })),
    [builder],
  );

  useEffect(() => {
    setSelectedIds([]);
    setChecked(false);
  }, [step.id]);

  if (!builder) return null;

  const selectedTiles = selectedIds
    .map((id) => tiles.find((tile) => tile.id === id))
    .filter((tile): tile is { id: string; text: string } => Boolean(tile));

  const availableTiles = tiles.filter((tile) => !selectedIds.includes(tile.id));
  const answer = selectedTiles.map((tile) => tile.text);
  const correct =
    answer.length === builder.correctOrder.length &&
    answer.every((tile, index) => tile === builder.correctOrder[index]);

  return (
    <div className="rounded-3xl border border-cyan-300/20 bg-cyan-300/[0.06] p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-200">
        Sentence builder
      </p>
      <h3 className="mt-3 text-xl font-black text-white">{builder.prompt}</h3>
      <p className="mt-2 text-sm text-zinc-400">{builder.english}</p>

      <div className="mt-5 rounded-2xl border border-white/10 bg-black/25 p-4">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
          Your sentence
        </p>
        <div className="flex min-h-14 flex-wrap gap-2">
          {selectedTiles.length === 0 ? (
            <span className="text-sm text-zinc-600">Tap tiles below.</span>
          ) : (
            selectedTiles.map((tile) => (
              <button
                key={tile.id}
                type="button"
                onClick={() => {
                  setChecked(false);
                  setSelectedIds((current) => current.filter((id) => id !== tile.id));
                }}
                className="rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-lg font-bold text-white transition hover:border-red-300/50"
              >
                <JapaneseLine text={tile.text} stage={stage} />
              </button>
            ))
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {availableTiles.map((tile) => (
          <button
            key={tile.id}
            type="button"
            onClick={() => {
              setChecked(false);
              setSelectedIds((current) => [...current, tile.id]);
            }}
            className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-lg font-bold text-zinc-100 transition hover:border-cyan-300/50 hover:bg-cyan-300/[0.08]"
          >
            <JapaneseLine text={tile.text} stage={stage} />
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_2fr]">
        <button
          type="button"
          onClick={() => {
            setSelectedIds([]);
            setChecked(false);
          }}
          className="rounded-2xl border border-white/15 px-4 py-3 font-semibold text-zinc-200 transition hover:border-white/30"
        >
          Reset
        </button>
        <button
          type="button"
          disabled={selectedTiles.length === 0}
          onClick={() => setChecked(true)}
          className="rounded-2xl bg-white px-4 py-3 font-bold text-zinc-950 transition hover:bg-cyan-100 disabled:cursor-not-allowed disabled:opacity-35"
        >
          Check sentence
        </button>
      </div>

      {checked && (
        <div
          className={`mt-5 rounded-2xl border p-4 ${
            correct
              ? "border-emerald-300/35 bg-emerald-300/10 text-emerald-50"
              : "border-amber-300/35 bg-amber-300/10 text-amber-50"
          }`}
        >
          <p className="font-bold">{correct ? "Correct" : "Adjust the order"}</p>
          <p className="mt-2 leading-7 text-zinc-200">
            <AutoRuby text={builder.explanation} level={rubyLevel(stage)} />
          </p>
          {!correct && (
            <p className="mt-3 text-lg font-black text-white">
              <JapaneseLine text={builder.correctOrder.join("")} stage={stage} />
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export function StepRenderer({ step, stage }: StepRendererProps) {
  const [revealedItems, setRevealedItems] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setRevealedItems({});
  }, [step.id]);

  function toggleReveal(label: string) {
    setRevealedItems((current) => ({
      ...current,
      [label]: !current[label],
    }));
  }

  return (
    <div className="space-y-6">
      <div>
        <div className="mb-3 inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200">
          {step.type}
        </div>
        <h2 className="text-3xl font-black tracking-tight text-white md:text-4xl">
          {step.title}
        </h2>
        {step.body && (
          <p className="mt-4 text-lg leading-8 text-zinc-300">
            <AutoRuby text={step.body} level={rubyLevel(stage)} />
          </p>
        )}
      </div>

      {step.pattern && (
        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
            Reusable pattern
          </p>
          <p className="mt-3 font-mono text-xl font-bold text-white">
            <JapaneseLine text={step.pattern} stage={stage} />
          </p>
        </div>
      )}

      {step.japanese && (
        <div className="rounded-3xl border border-cyan-300/20 bg-black/40 p-5 text-white">
          <p className="text-3xl font-black leading-relaxed">
            <JapaneseLine text={step.japanese} stage={stage} />
          </p>
          {step.reading && (
            <p className="mt-2 text-sm text-cyan-100/70">{step.reading}</p>
          )}
          {step.english && (
            <p className="mt-4 text-lg font-semibold text-zinc-200">
              {step.english}
            </p>
          )}
        </div>
      )}

      {step.bullets && step.bullets.length > 0 && (
        <div className="grid gap-3">
          {step.bullets.map((bullet) => (
            <div
              key={bullet}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 leading-7 text-zinc-200"
            >
              <AutoRuby text={bullet} level={rubyLevel(stage)} />
            </div>
          ))}
        </div>
      )}

      {step.breakdown && step.breakdown.length > 0 && (
        <div className="rounded-3xl border border-white/10 bg-black/25 p-5">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
            Breakdown
          </p>
          <div className="space-y-3">
            {step.breakdown.map((item) => (
              <div
                key={`${item.part}-${item.meaning}`}
                className="grid gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 md:grid-cols-[180px_1fr]"
              >
                <p className="font-black text-white">
                  <JapaneseLine text={item.part} stage={stage} />
                </p>
                <p className="leading-7 text-zinc-300">
                  <AutoRuby text={item.meaning} level={rubyLevel(stage)} />
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {step.comparison && (
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl border border-cyan-300/20 bg-cyan-300/[0.06] p-5">
            <p className="text-2xl font-black text-cyan-100">
              <JapaneseLine text={step.comparison.leftLabel} stage={stage} />
            </p>
            <p className="mt-3 leading-7 text-zinc-200">
              <AutoRuby text={step.comparison.leftText} level={rubyLevel(stage)} />
            </p>
          </div>
          <div className="rounded-3xl border border-amber-300/20 bg-amber-300/[0.06] p-5">
            <p className="text-2xl font-black text-amber-100">
              <JapaneseLine text={step.comparison.rightLabel} stage={stage} />
            </p>
            <p className="mt-3 leading-7 text-zinc-200">
              <AutoRuby text={step.comparison.rightText} level={rubyLevel(stage)} />
            </p>
          </div>
        </div>
      )}

      {step.examples && step.examples.length > 0 && (
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
            Examples
          </p>
          {step.examples.map((example) => (
            <div
              key={`${example.japanese}-${example.english}`}
              className="rounded-3xl border border-white/10 bg-white/[0.04] p-5"
            >
              <p className="text-3xl font-black leading-relaxed text-white">
                <JapaneseLine text={example.japanese} stage={stage} />
              </p>
              {example.reading && (
                <p className="mt-1 text-sm text-cyan-100/65">{example.reading}</p>
              )}
              <p className="mt-3 text-lg font-semibold text-zinc-100">
                {example.english}
              </p>
              {example.note && (
                <p className="mt-3 leading-7 text-zinc-400">
                  <AutoRuby text={example.note} level={rubyLevel(stage)} />
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {step.revealItems && step.revealItems.length > 0 && (
        <div className="space-y-3">
          {step.revealItems.map((item) => {
            const open = Boolean(revealedItems[item.label]);

            return (
              <button
                key={item.label}
                type="button"
                onClick={() => toggleReveal(item.label)}
                className="w-full rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-left transition hover:border-cyan-300/45 hover:bg-cyan-300/[0.06] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                <div className="flex items-center justify-between gap-4">
                  <p className="text-lg font-black text-white">
                    <JapaneseLine text={item.label} stage={stage} />
                  </p>
                  <p className="text-sm font-semibold text-cyan-200">
                    {open ? "Hide" : "Reveal"}
                  </p>
                </div>
                {open && (
                  <p className="mt-3 leading-7 text-zinc-300">
                    <AutoRuby text={item.content} level={rubyLevel(stage)} />
                  </p>
                )}
              </button>
            );
          })}
        </div>
      )}

      {step.sentenceBuilder && <SentenceBuilder step={step} stage={stage} />}

      {step.drill && (
        <div className="rounded-3xl border border-white/10 bg-black/25 p-5">
          <QuizRenderer
            key={step.drill.id}
            question={step.drill}
            stage={stage}
            eyebrow="Micro-drill"
          />
        </div>
      )}
    </div>
  );
}
