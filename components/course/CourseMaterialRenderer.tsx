"use client";

import { useState } from "react";
import type { CourseMaterial } from "@/lib/course-track";
import { AutoRuby } from "@/components/AutoRuby";
import { Furigana } from "@/components/Furigana";

// Each material.items entry is a heterogeneous record whose shape depends on
// its MaterialKind (guide, kanji, lesson, vocab, etc.). We access fields
// permissively at runtime and trust the authoring layer in lib/course-track.ts.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyRecord = Record<string, any>;

type Props = {
  material: CourseMaterial;
};

export function CourseMaterialRenderer({ material }: Props) {
  const [open, setOpen] = useState(true);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [writtenAnswers, setWrittenAnswers] = useState<Record<string, string>>({});
  const [checkedTasks, setCheckedTasks] = useState<Record<string, boolean>>({});

  const rubyLevel = materialRubyLevel(material);

  function answerKey(itemIndex: number, questionIndex: number) {
    return `${material.id}-${itemIndex}-${questionIndex}`;
  }

  function ruby(text: unknown, className?: string) {
    return <AutoRuby text={String(text ?? "")} level={rubyLevel} className={className} />;
  }

  function wordWithReading(ja: string, reading?: string, className?: string) {
    return reading ? (
      <Furigana ja={ja} reading={reading} className={className} />
    ) : (
      <AutoRuby text={ja} level={rubyLevel} className={className} />
    );
  }

  function normalized(value: unknown) {
    return String(value ?? "").trim().toLowerCase().replace(/\s+/g, "");
  }

  function clearAnswer(key: string) {
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }

  function renderActionChecklist(
    title: string,
    items: string[],
    keyPrefix: string,
  ) {
    return (
      <div>
        <p className="font-semibold text-white">{title}</p>
        <div className="mt-2 grid gap-2">
          {items.map((item, index) => {
            const key = `${material.id}-${keyPrefix}-${index}`;
            const checked = Boolean(checkedTasks[key]);
            return (
              <button
                key={key}
                type="button"
                aria-pressed={checked}
                onClick={() =>
                  setCheckedTasks((prev) => ({ ...prev, [key]: !prev[key] }))
                }
                className={[
                  "flex items-start gap-3 rounded-xl border px-3 py-2 text-left text-sm leading-6 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300",
                  checked
                    ? "border-emerald-400/50 bg-emerald-400/10 text-emerald-100"
                    : "border-white/10 bg-white/[0.03] text-zinc-300 hover:border-cyan-300/40 hover:bg-cyan-300/[0.06]",
                ].join(" ")}
              >
                <span
                  className={[
                    "mt-1 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[10px]",
                    checked
                      ? "border-emerald-300 bg-emerald-300 text-black"
                      : "border-white/20 text-transparent",
                  ].join(" ")}
                >
                  ✓
                </span>
                <span>{ruby(item)}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  function renderQuestions(item: AnyRecord, itemIndex: number) {
    if (!Array.isArray(item.questions)) return null;
    return (
      <div className="mt-5 space-y-4">
        {item.questions.map((question: AnyRecord, questionIndex: number) => {
          const key = answerKey(itemIndex, questionIndex);
          const selected = answers[key];
          const correctIndex = question.correctIndex;
          return (
            <div
              key={key}
              className="rounded-2xl border border-white/10 bg-black/30 p-4"
            >
              <p className="font-semibold text-white">
                {question.promptJa ? ruby(question.promptJa) : question.prompt}
              </p>
              {question.promptEn ? (
                <p className="mt-1 text-sm text-zinc-400">{question.promptEn}</p>
              ) : null}
              <div className="mt-4 grid gap-2">
                {question.choices?.map((choice: string, choiceIndex: number) => {
                  const isSelected = selected === choiceIndex;
                  const isCorrect =
                    selected !== undefined && choiceIndex === correctIndex;
                  const isWrong =
                    isSelected && choiceIndex !== correctIndex;
                  return (
                    <button
                      key={choice}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [key]: choiceIndex }))
                      }
                      className={[
                        "rounded-xl border px-4 py-3 text-left text-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300",
                        isCorrect
                          ? "border-emerald-400/70 bg-emerald-400/10 text-emerald-100"
                          : isWrong
                            ? "border-red-400/70 bg-red-400/10 text-red-100"
                            : isSelected
                              ? "border-cyan-300/70 bg-cyan-300/10 text-cyan-100"
                              : "border-white/10 bg-white/[0.03] text-zinc-300 hover:border-cyan-300/40 hover:bg-cyan-300/[0.06]",
                      ].join(" ")}
                    >
                      {ruby(choice)}
                    </button>
                  );
                })}
              </div>
              {selected !== undefined ? (
                <div className="mt-4 rounded-xl bg-white/[0.04] p-4 text-sm leading-6 text-zinc-300">
                  <p className="font-semibold text-white">
                    {selected === correctIndex ? "Correct" : "Review this"}
                  </p>
                  {question.explanationEn ? (
                    <p className="mt-1">{ruby(question.explanationEn)}</p>
                  ) : null}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    );
  }

  function renderGuide(item: AnyRecord) {
    return (
      <div className="space-y-4">
        <h4 className="text-xl font-bold text-white">{item.title}</h4>
        {item.body ? (
          <p className="leading-7 text-zinc-300">{item.body}</p>
        ) : null}
        {item.templateJa ? (
          <div className="rounded-2xl border border-cyan-300/20 bg-cyan-300/5 p-4">
            <p className="font-semibold text-cyan-100">Template</p>
            <p className="mt-2 text-lg leading-8 text-white">{ruby(item.templateJa)}</p>
            <p className="mt-2 text-sm text-zinc-400">{item.templateEn}</p>
          </div>
        ) : null}
        {Array.isArray(item.sections) ? (
          renderActionChecklist("Sections", item.sections, `${item.id}-sections`)
        ) : null}
        {Array.isArray(item.drills) ? (
          renderActionChecklist("Drills", item.drills, `${item.id}-drills`)
        ) : null}
      </div>
    );
  }

  function renderGrammar(item: AnyRecord) {
    return (
      <div>
        <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
          <div>
            <h4 className="text-2xl font-black leading-[1.8] text-white">
              {ruby(item.pattern)}
            </h4>
            <p className="mt-1 text-cyan-200">{item.english}</p>
          </div>
          <span className="w-fit rounded-full bg-purple-400/10 px-3 py-1 text-xs font-semibold text-purple-200">
            {item.level} · {item.category}
          </span>
        </div>
        <p className="mt-4 leading-7 text-zinc-300">{ruby(item.explanation)}</p>
        {Array.isArray(item.examples) ? (
          <div className="mt-5 space-y-3">
            {item.examples.map((example: AnyRecord, index: number) => (
              <div
                key={`${example.ja}-${index}`}
                className="rounded-2xl bg-white/[0.04] p-4"
              >
                <p className="text-lg font-semibold leading-[1.9] text-white">
                  {wordWithReading(example.ja, example.reading)}
                </p>
                {example.reading ? (
                  <p className="mt-1 text-sm text-zinc-500">{example.reading}</p>
                ) : null}
                <p className="mt-2 text-sm text-zinc-300">{example.en}</p>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    );
  }

  function renderVocab(item: AnyRecord) {
    return (
      <div className="grid gap-3 md:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="text-2xl font-black leading-[1.8] text-white">
            {wordWithReading(item.ja, item.reading)}
          </p>
          <p className="text-sm text-cyan-200">{item.reading}</p>
        </div>
        <div>
          <p className="font-semibold text-white">{item.en}</p>
          <p className="mt-1 text-xs uppercase tracking-widest text-zinc-500">
            {item.pos} · {item.theme}
          </p>
          {item.example ? (
            <div className="mt-3 rounded-2xl bg-white/[0.04] p-3">
              <p className="text-sm leading-7 text-white">{ruby(item.example)}</p>
              {item.exampleEn ? (
                <p className="mt-1 text-sm text-zinc-400">{item.exampleEn}</p>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    );
  }

  function renderParticle(item: AnyRecord, itemIndex: number) {
    const key = `${material.id}-particle-${itemIndex}`;
    const selected = answers[key];
    const correctIndex = item.options?.indexOf(item.correctParticle);
    return (
      <div>
        <p className="text-xl font-bold leading-[1.9] text-white">
          {ruby(item.blankedSentence)}
        </p>
        <p className="mt-2 text-sm text-zinc-400">{item.english}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {item.options?.map((option: string, optionIndex: number) => {
            const isSelected = selected === optionIndex;
            const isCorrect =
              selected !== undefined && optionIndex === correctIndex;
            const isWrong = isSelected && optionIndex !== correctIndex;
            return (
              <button
                key={option}
                type="button"
                onClick={() =>
                  setAnswers((prev) => ({ ...prev, [key]: optionIndex }))
                }
                className={[
                  "rounded-xl border px-4 py-2 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300",
                  isCorrect
                    ? "border-emerald-400/70 bg-emerald-400/10 text-emerald-100"
                    : isWrong
                      ? "border-red-400/70 bg-red-400/10 text-red-100"
                      : "border-white/10 bg-white/[0.04] text-zinc-300 hover:border-cyan-300/40",
                ].join(" ")}
              >
                {ruby(option)}
              </button>
            );
          })}
        </div>
        {selected !== undefined ? (
          <div className="mt-4 rounded-2xl bg-white/[0.04] p-4 text-sm leading-6 text-zinc-300">
            <p className="font-semibold leading-7 text-white">{ruby(item.sentence)}</p>
            <p className="mt-2">{ruby(item.explanation)}</p>
          </div>
        ) : null}
      </div>
    );
  }

  function renderReading(item: AnyRecord, itemIndex: number) {
    return (
      <div>
        <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
          <div>
            <h4 className="text-2xl font-black leading-[1.8] text-white">
              {ruby(item.title)}
            </h4>
            <p className="text-cyan-200">{item.titleEn}</p>
          </div>
          <span className="w-fit rounded-full bg-cyan-300/10 px-3 py-1 text-xs font-semibold text-cyan-100">
            {item.level}
          </span>
        </div>
        <div className="mt-5 rounded-2xl border border-white/10 bg-black/30 p-5">
          <p className="whitespace-pre-line text-lg leading-9 text-white">
            {ruby(item.body)}
          </p>
        </div>
        <details className="mt-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <summary className="cursor-pointer font-semibold text-zinc-200">
            English translation
          </summary>
          <p className="mt-3 leading-7 text-zinc-300">{item.bodyEn}</p>
        </details>
        {Array.isArray(item.vocabHints) ? (
          <div className="mt-4 flex flex-wrap gap-2">
            {item.vocabHints.map((hint: AnyRecord) => (
              <span
                key={hint.ja}
                className="rounded-full bg-purple-400/10 px-3 py-1 text-xs text-purple-100"
              >
                {wordWithReading(hint.ja, hint.reading)} · {hint.reading} · {hint.en}
              </span>
            ))}
          </div>
        ) : null}
        {renderQuestions(item, itemIndex)}
      </div>
    );
  }

  function renderListening(item: AnyRecord, itemIndex: number) {
    return (
      <div>
        <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
          <div>
            <h4 className="text-2xl font-black text-white">{item.title}</h4>
            <p className="text-zinc-400">{item.scenario}</p>
          </div>
          <span className="w-fit rounded-full bg-cyan-300/10 px-3 py-1 text-xs font-semibold text-cyan-100">
            {item.level} · {item.durationSec}s
          </span>
        </div>
        <details className="mt-5 rounded-2xl border border-white/10 bg-black/30 p-5">
          <summary className="cursor-pointer font-semibold text-white">
            Japanese transcript
          </summary>
          <p className="mt-4 whitespace-pre-line leading-8 text-zinc-200">
            {ruby(item.transcriptJa)}
          </p>
        </details>
        <details className="mt-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <summary className="cursor-pointer font-semibold text-zinc-200">
            English transcript
          </summary>
          <p className="mt-4 whitespace-pre-line leading-8 text-zinc-300">
            {item.transcriptEn}
          </p>
        </details>
        {renderQuestions(item, itemIndex)}
      </div>
    );
  }

  function renderConversation(item: AnyRecord, itemIndex: number) {
    const turns: AnyRecord[] = Array.isArray(item.dialogue) ? item.dialogue : [];
    const phrases: AnyRecord[] = Array.isArray(item.naturalPhrases)
      ? item.naturalPhrases
      : [];
    const registerNotes: string[] = Array.isArray(item.registerNotes)
      ? item.registerNotes
      : [];
    const repairMoves: string[] = Array.isArray(item.repairMoves)
      ? item.repairMoves
      : [];
    const roleplaySteps: string[] = Array.isArray(item.roleplaySteps)
      ? item.roleplaySteps
      : [];

    return (
      <div className="space-y-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-300">
              {item.stage} conversation
            </p>
            <h4 className="mt-2 text-2xl font-black text-white">{item.title}</h4>
            <p className="mt-2 text-sm leading-6 text-zinc-400">{item.setting}</p>
          </div>
          <span className="w-fit rounded-full border border-emerald-300/30 bg-emerald-300/10 px-3 py-1 text-xs font-semibold text-emerald-100">
            {item.level}
          </span>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <div className="rounded-2xl border border-cyan-300/20 bg-cyan-300/[0.05] p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200">
              Social Goal
            </p>
            <p className="mt-3 text-sm leading-6 text-zinc-200">{ruby(item.intent)}</p>
          </div>
          <div className="rounded-2xl border border-purple-300/20 bg-purple-300/[0.05] p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-purple-200">
              English Speaker Focus
            </p>
            <p className="mt-3 text-sm leading-6 text-zinc-200">
              {ruby(item.englishSpeakerFocus)}
            </p>
          </div>
          <div className="rounded-2xl border border-amber-300/20 bg-amber-300/[0.05] p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-200">
              Grammar Bridge
            </p>
            <p className="mt-3 text-sm leading-6 text-zinc-200">
              {ruby(item.grammarBridge)}
            </p>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-black/30 p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-200">
            Real Dialogue
          </p>
          <div className="mt-4 space-y-3">
            {turns.map((turn, turnIndex) => (
              <div
                key={`${item.id}-turn-${turnIndex}`}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
              >
                <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
                    {turn.speaker}
                  </p>
                  {turn.note ? (
                    <span className="w-fit rounded-full bg-cyan-300/10 px-3 py-1 text-[11px] text-cyan-100">
                      {turn.note}
                    </span>
                  ) : null}
                </div>
                <p className="mt-2 text-lg font-semibold leading-[2] text-white">
                  {wordWithReading(turn.ja, turn.reading)}
                </p>
                <p className="mt-1 text-xs leading-5 text-cyan-200">{turn.reading}</p>
                <p className="mt-2 text-sm leading-6 text-zinc-300">{turn.en}</p>
              </div>
            ))}
          </div>
        </div>

        {phrases.length > 0 ? (
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-200">
              Natural Phrase Bank
            </p>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {phrases.map((phrase, phraseIndex) => (
                <div
                  key={`${item.id}-phrase-${phraseIndex}`}
                  className="rounded-2xl border border-white/10 bg-black/25 p-4"
                >
                  <p className="text-base font-bold leading-[1.9] text-white">
                    {wordWithReading(phrase.ja, phrase.reading)}
                  </p>
                  <p className="mt-1 text-xs text-cyan-200">{phrase.reading}</p>
                  <p className="mt-2 text-sm font-semibold text-zinc-200">
                    {phrase.en}
                  </p>
                  <p className="mt-2 text-xs leading-5 text-zinc-400">
                    {ruby(phrase.nuance)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        <div className="grid gap-4 lg:grid-cols-3">
          {registerNotes.length > 0
            ? renderActionChecklist("Register Notes", registerNotes, `${item.id}-register`)
            : null}
          {repairMoves.length > 0
            ? renderActionChecklist("Repair Moves", repairMoves, `${item.id}-repair`)
            : null}
          {roleplaySteps.length > 0
            ? renderActionChecklist("Roleplay Steps", roleplaySteps, `${item.id}-roleplay`)
            : null}
        </div>

        {renderQuestions(item, itemIndex)}
      </div>
    );
  }

  function renderKeigo(item: AnyRecord) {
    return (
      <div>
        <div className="grid gap-4 md:grid-cols-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-zinc-500">
              Plain
            </p>
            <p className="mt-1 text-xl font-black leading-[1.8] text-white">
              {wordWithReading(item.plain, item.reading)}
            </p>
            <p className="text-sm text-zinc-400">{item.reading}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-zinc-500">
              Teineigo
            </p>
            <p className="mt-1 font-semibold leading-[1.8] text-cyan-100">
              {ruby(item.teineigo)}
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-zinc-500">
              Sonkeigo
            </p>
            <p className="mt-1 font-semibold leading-[1.8] text-purple-100">
              {ruby(item.sonkeigo)}
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-zinc-500">
              Kenjougo
            </p>
            <p className="mt-1 font-semibold leading-[1.8] text-emerald-100">
              {ruby(item.kenjougo)}
            </p>
          </div>
        </div>
        <p className="mt-4 text-sm text-zinc-300">{item.english}</p>
        {item.example ? (
          <div className="mt-4 rounded-2xl bg-white/[0.04] p-4">
            <p className="font-semibold leading-[1.8] text-white">
              {ruby(item.example)}
            </p>
            <p className="mt-1 text-sm text-zinc-400">{item.exampleEn}</p>
          </div>
        ) : null}
      </div>
    );
  }

  function renderKanji(item: AnyRecord) {
    const readings = Array.isArray(item.readings) ? item.readings : [];
    const compounds: AnyRecord[] = Array.isArray(item.compounds) ? item.compounds : [];
    return (
      <div>
        <div className="flex flex-col gap-4 md:flex-row md:items-stretch">
          <div className="flex min-w-[8rem] flex-col items-center justify-center rounded-3xl border border-cyan-300/30 bg-gradient-to-br from-cyan-300/10 via-purple-400/5 to-transparent px-6 py-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
              Kanji
            </p>
            <p className="mt-2 text-6xl font-black leading-none text-white">
              {item.kanji}
            </p>
            {typeof item.cohort === "number" ? (
              <p className="mt-3 text-[10px] uppercase tracking-widest text-zinc-500">
                Cohort {item.cohort}
              </p>
            ) : null}
          </div>
          <div className="flex-1 space-y-3">
            <div>
              <p className="text-xs uppercase tracking-widest text-zinc-500">
                Meaning
              </p>
              <p className="mt-1 text-xl font-bold text-white">{item.meaning}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-zinc-500">
                Readings
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {readings.map((r: string) => (
                  <span
                    key={r}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-sm text-zinc-200"
                  >
                    {r}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
        {item.example ? (
          <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <p className="text-xs uppercase tracking-widest text-zinc-500">
              Example
            </p>
            <p className="mt-2 text-xl font-semibold text-white">
              {wordWithReading(item.example.ja, item.example.reading)}
            </p>
            <p className="mt-1 text-sm text-cyan-200">{item.example.reading}</p>
            <p className="mt-2 text-sm text-zinc-300">{item.example.en}</p>
          </div>
        ) : null}
        {compounds.length > 0 ? (
          <div className="mt-4">
            <p className="text-xs uppercase tracking-widest text-zinc-500">
              Compounds
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {compounds.map((c, i) => (
                <span
                  key={`${c.ja}-${i}`}
                  className="rounded-xl bg-purple-400/10 px-3 py-2 text-xs text-purple-100"
                >
                  <span className="text-sm font-semibold text-white">
                    {wordWithReading(c.ja, c.reading)}
                  </span>{" "}
                  <span className="text-purple-200">{c.reading}</span> · {c.en}
                </span>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    );
  }

  function renderLesson(item: AnyRecord, itemIndex: number) {
    const points: AnyRecord[] = Array.isArray(item.points) ? item.points : [];
    const exercises: AnyRecord[] = Array.isArray(item.exercises)
      ? item.exercises
      : [];
    return (
      <div className="space-y-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">
              Lesson {item.number}
            </p>
            <h4 className="mt-2 text-2xl font-black leading-[1.8] text-white">
              {ruby(item.title)}
            </h4>
            <p className="mt-1 text-sm text-zinc-400">{item.subtitle}</p>
          </div>
          {item.sourceBookPage ? (
            <span className="w-fit rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] uppercase tracking-widest text-zinc-400">
              {item.sourceBookPage}
            </span>
          ) : null}
        </div>

        <div className="space-y-4">
          {points.map((point, pi) => (
            <div
              key={`${item.id}-point-${pi}`}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
            >
              <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                <h5 className="text-lg font-bold leading-[1.8] text-white">
                  {ruby(point.title)}
                </h5>
                {point.pattern ? (
                  <span className="w-fit rounded-lg border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 text-sm leading-[1.8] text-cyan-100">
                    {ruby(point.pattern)}
                  </span>
                ) : null}
              </div>
              <p className="mt-3 leading-7 text-zinc-300">{ruby(point.explanation)}</p>
              {Array.isArray(point.examples) && point.examples.length > 0 ? (
                <div className="mt-4 space-y-2">
                  {point.examples.map((ex: AnyRecord, ei: number) => (
                    <div
                      key={`${item.id}-point-${pi}-ex-${ei}`}
                      className="rounded-xl bg-black/30 p-3"
                    >
                      <p className="text-base font-semibold text-white">
                        {wordWithReading(ex.ja, ex.reading)}
                      </p>
                      {ex.reading ? (
                        <p className="text-xs text-zinc-500">{ex.reading}</p>
                      ) : null}
                      <p className="mt-1 text-sm text-zinc-300">{ex.en}</p>
                      {ex.note ? (
                        <p className="mt-1 text-xs italic leading-6 text-cyan-200/80">
                          {ruby(ex.note)}
                        </p>
                      ) : null}
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </div>

        {exercises.length > 0 ? (
          <div className="rounded-2xl border border-purple-400/20 bg-purple-400/[0.04] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-purple-200">
              Practice
            </p>
            <div className="mt-4 space-y-4">
              {exercises.map((ex, ei) => renderLessonExercise(ex, itemIndex, ei))}
            </div>
          </div>
        ) : null}
      </div>
    );
  }

  function renderLessonExercise(
    ex: AnyRecord,
    itemIndex: number,
    exIndex: number,
  ) {
    const baseKey = `${material.id}-lesson-${itemIndex}-ex-${exIndex}`;

    if (ex.kind === "choice") {
      const key = baseKey;
      const selected = answers[key];
      return (
        <div
          key={key}
          className="rounded-xl border border-white/10 bg-black/30 p-4"
        >
          <p className="font-semibold leading-[1.8] text-white">
            {ruby(ex.promptJa)}
          </p>
          <p className="mt-1 text-sm text-zinc-400">{ex.promptEn}</p>
          <div className="mt-3 grid gap-2 md:grid-cols-2">
            {ex.choices?.map((choice: string, ci: number) => {
              const isSelected = selected === ci;
              const isCorrect = selected !== undefined && ci === ex.correctIndex;
              const isWrong = isSelected && ci !== ex.correctIndex;
              return (
                <button
                  key={`${key}-c${ci}`}
                  type="button"
                  onClick={() =>
                    setAnswers((prev) => ({ ...prev, [key]: ci }))
                  }
                  className={[
                    "rounded-lg border px-3 py-2 text-left text-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300",
                    isCorrect
                      ? "border-emerald-400/70 bg-emerald-400/10 text-emerald-100"
                      : isWrong
                        ? "border-red-400/70 bg-red-400/10 text-red-100"
                        : isSelected
                          ? "border-cyan-300/70 bg-cyan-300/10 text-cyan-100"
                          : "border-white/10 bg-white/[0.03] text-zinc-300 hover:border-cyan-300/40",
                  ].join(" ")}
                >
                  {ruby(choice)}
                </button>
              );
            })}
          </div>
          {selected !== undefined && ex.explanationEn ? (
            <p className="mt-3 rounded-lg bg-white/[0.04] p-3 text-xs text-zinc-300">
              {ruby(ex.explanationEn)}
            </p>
          ) : null}
        </div>
      );
    }

    if (ex.kind === "fill-blank") {
      const key = baseKey;
      const state = answers[key];
      const submitted = state !== undefined;
      const forceRevealed = state === 2;
      const value = writtenAnswers[key] ?? "";
      const isCorrect = normalized(value) === normalized(ex.answer);
      const hints: string[] = Array.isArray(ex.hints) ? ex.hints : [];
      return (
        <div
          key={key}
          className="rounded-xl border border-white/10 bg-black/30 p-4"
        >
          <p className="font-semibold leading-[1.8] text-white">
            {ruby(ex.promptJa)}
          </p>
          <p className="mt-1 text-sm text-zinc-400">{ex.promptEn}</p>
          {hints.length > 0 ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {hints.map((h) => (
                <span
                  key={`${key}-h-${h}`}
                  className="rounded-full bg-white/[0.06] px-3 py-1 text-xs text-zinc-300"
                >
                  {h}
                </span>
              ))}
            </div>
          ) : null}
          <div className="mt-3 flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              value={value}
              onChange={(event) =>
                setWrittenAnswers((prev) => ({ ...prev, [key]: event.target.value }))
              }
              onKeyDown={(event) => {
                if (event.key === "Enter" && value.trim()) {
                  setAnswers((prev) => ({ ...prev, [key]: isCorrect ? 1 : 0 }));
                }
              }}
              disabled={forceRevealed || isCorrect}
              placeholder="Type your answer"
              className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 disabled:opacity-70"
            />
            <button
              type="button"
              onClick={() =>
                setAnswers((prev) => ({ ...prev, [key]: isCorrect ? 1 : 0 }))
              }
              disabled={!value.trim()}
              className="rounded-xl border border-cyan-300/40 bg-cyan-300/10 px-4 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-300/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 disabled:opacity-40"
            >
              Check
            </button>
          </div>
          <button
            type="button"
            onClick={() => {
              if (forceRevealed) clearAnswer(key);
              else setAnswers((prev) => ({ ...prev, [key]: 2 }));
            }}
            className="mt-3 rounded-full border border-cyan-300/40 bg-cyan-300/10 px-3 py-1 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-300/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
          >
            {forceRevealed ? "Hide answer" : "Show answer"}
          </button>
          {submitted ? (
            <div
              className={[
                "mt-3 rounded-lg border p-3 text-sm",
                isCorrect
                  ? "border-emerald-400/50 bg-emerald-400/10"
                  : "border-cyan-300/30 bg-white/[0.05]",
              ].join(" ")}
            >
              <p className="font-semibold text-white">
                {isCorrect ? "Correct: " : forceRevealed ? "Answer: " : "Review: "}
                <span className="text-cyan-200">{ruby(ex.answer)}</span>
              </p>
              {ex.explanationEn ? (
                <p className="mt-1 text-xs text-zinc-300">{ruby(ex.explanationEn)}</p>
              ) : null}
            </div>
          ) : null}
        </div>
      );
    }

    // translate
    const key = baseKey;
    const revealed = answers[key] === 1;
    const value = writtenAnswers[key] ?? "";
    return (
      <div
        key={key}
        className="rounded-xl border border-white/10 bg-black/30 p-4"
      >
        <p className="text-xs uppercase tracking-widest text-zinc-500">
          Translate
        </p>
        <p className="mt-1 text-base font-semibold text-white">{ex.en}</p>
        <textarea
          value={value}
          onChange={(event) =>
            setWrittenAnswers((prev) => ({ ...prev, [key]: event.target.value }))
          }
          rows={3}
          placeholder="Write your Japanese answer before comparing"
          className="mt-3 w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300"
        />
        <button
          type="button"
          onClick={() =>
            setAnswers((prev) => ({ ...prev, [key]: revealed ? 0 : 1 }))
          }
          disabled={!value.trim() && !revealed}
          className="mt-3 rounded-full border border-purple-300/40 bg-purple-300/10 px-3 py-1 text-xs font-semibold text-purple-200 transition hover:bg-purple-300/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300"
        >
          {revealed ? "Hide model answer" : "Compare with model answer"}
        </button>
        {revealed ? (
          <div className="mt-3 rounded-lg bg-white/[0.05] p-3 text-sm">
            <p className="font-semibold leading-[1.8] text-white">
              {ruby(ex.answerJa)}
            </p>
            {ex.answerReading ? (
              <p className="mt-1 text-xs text-cyan-200">{ex.answerReading}</p>
            ) : null}
            {ex.explanationEn ? (
              <p className="mt-2 text-xs text-zinc-300">{ruby(ex.explanationEn)}</p>
            ) : null}
          </div>
        ) : null}
      </div>
    );
  }

  function renderChart(item: AnyRecord, itemIndex: number) {
    return (
      <div>
        <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
          <div>
            <h4 className="text-2xl font-black text-white">{item.title}</h4>
            <p className="text-cyan-200">{item.titleEn}</p>
          </div>
          <span className="w-fit rounded-full bg-purple-400/10 px-3 py-1 text-xs font-semibold text-purple-100">
            {item.chartType}
          </span>
        </div>
        <p className="mt-4 leading-7 text-zinc-300">{ruby(item.description)}</p>
        <p className="mt-2 text-sm text-zinc-500">{ruby(item.scenario)}</p>
        <div className="mt-5 overflow-hidden rounded-2xl border border-white/10">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/[0.06] text-zinc-300">
              <tr>
                <th className="px-4 py-3">{item.xLabel ?? "Label"}</th>
                <th className="px-4 py-3">{item.yLabel ?? "Value"}</th>
              </tr>
            </thead>
            <tbody>
              {item.data?.map((row: AnyRecord) => (
                <tr key={row.label} className="border-t border-white/10">
                  <td className="px-4 py-3 text-white">{ruby(row.label)}</td>
                  <td className="px-4 py-3 text-zinc-300">
                    {row.value}
                    {item.unit ? item.unit : ""}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {renderQuestions(item, itemIndex)}
      </div>
    );
  }

  function renderItem(item: unknown, itemIndex: number) {
    const record = item as AnyRecord;
    if (material.kind === "guide" || material.kind === "kana") {
      return renderGuide(record);
    }
    if (material.kind === "grammar") {
      return renderGrammar(record);
    }
    if (material.kind === "vocab" || material.kind === "business-vocab") {
      return renderVocab(record);
    }
    if (material.kind === "particle-drill") {
      return renderParticle(record, itemIndex);
    }
    if (material.kind === "reading") {
      return renderReading(record, itemIndex);
    }
    if (material.kind === "listening") {
      return renderListening(record, itemIndex);
    }
    if (material.kind === "conversation") {
      return renderConversation(record, itemIndex);
    }
    if (material.kind === "keigo") {
      return renderKeigo(record);
    }
    if (material.kind === "kanji") {
      return renderKanji(record);
    }
    if (material.kind === "lesson") {
      return renderLesson(record, itemIndex);
    }
    if (material.kind === "chart") {
      return renderChart(record, itemIndex);
    }
    return (
      <pre className="overflow-auto rounded-2xl bg-black/40 p-4 text-xs text-zinc-300">
        {JSON.stringify(record, null, 2)}
      </pre>
    );
  }

  return (
    <section
      id={material.id}
      className="rounded-[2rem] border border-white/10 bg-white/[0.03] shadow-2xl shadow-black/20"
    >
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between gap-4 p-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
      >
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">
            {material.kind}
          </p>
          <h3 className="mt-2 text-2xl font-black text-white">{material.title}</h3>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-zinc-400">
            {material.description}
          </p>
        </div>
        <div className="shrink-0 rounded-full border border-white/10 px-4 py-2 text-sm text-zinc-300">
          {open ? "Collapse" : "Open"}
        </div>
      </button>
      {open ? (
        <div className="border-t border-white/10 p-6">
          <div className="mb-6 flex flex-wrap gap-3 text-xs text-zinc-400">
            <span className="rounded-full bg-black/30 px-3 py-1">
              {material.items.length} items
            </span>
            <span className="rounded-full bg-black/30 px-3 py-1">
              {material.estimatedMinutes} min
            </span>
          </div>
          <div className="space-y-5">
            {material.items.map((item, itemIndex) => (
              <article
                key={`${material.id}-${itemIndex}`}
                className="rounded-3xl border border-white/10 bg-black/20 p-5"
              >
                {renderItem(item, itemIndex)}
              </article>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}

function materialRubyLevel(material: CourseMaterial): "N5" | "N4" | "N3" | "BIZ" | "ALL" {
  const text = `${material.id} ${material.title} ${material.description}`.toLowerCase();
  if (
    text.includes("n5") ||
    text.includes("n4") ||
    text.includes("kana") ||
    text.includes("beginner") ||
    text.includes("particle")
  ) {
    return "ALL";
  }
  if (text.includes("n3")) return "N3";
  if (text.includes("conversation") || text.includes("friendly")) return "ALL";
  if (text.includes("business") || text.includes("bjt") || text.includes("keigo")) {
    return "BIZ";
  }
  return "N3";
}
