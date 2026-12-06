"use client";

/**
 * Universal "lesson runner" — a reusable quiz/drill component that powers many pages.
 *
 * Plug-in question types:
 *   - "mcq"      : multiple-choice (radio); one correct answer
 *   - "input"    : free-text input matched against `expected[]` (case-insensitive)
 *   - "flashcard": flip card with self-grading "Knew it" / "Again"
 *
 * Each question carries a `cardId?` so completion can update SRS mastery
 * via `/api/review`. Sessions are logged via `/api/sessions`.
 */

import { useEffect, useMemo, useState } from "react";
import { Furigana } from "./Furigana";
import { AutoRuby } from "./AutoRuby";
import { Confetti } from "./Confetti";

export type LessonQuestion =
  | {
      kind: "mcq";
      id: string;
      cardId?: string;
      promptJa?: string;
      promptReading?: string;
      promptEn?: string;
      promptHtml?: string;            // pre-rendered HTML if needed
      promptNode?: React.ReactNode;   // pre-rendered JSX (preferred for sentences with auto-ruby + blanks)
      promptExtras?: { label: string; value: string }[];
      choices: string[];              // each choice is a Japanese token
      correctIndex: number;
      explanation?: string;           // shown after answering
      reading?: string;               // optional reading hint for prompt
      tag?: string;                   // visible tag like "N5 · を-particle"
    }
  | {
      kind: "input";
      id: string;
      cardId?: string;
      promptJa?: string;
      promptReading?: string;
      promptEn?: string;
      expected: string[];             // accepted answers
      explanation?: string;
      tag?: string;
    }
  | {
      kind: "flashcard";
      id: string;
      cardId?: string;
      front: string;                  // typically Japanese
      frontReading?: string;
      back: string;                   // typically English meaning
      backExtras?: { label: string; value: string }[];
      tag?: string;
    };

type Props = {
  questions: LessonQuestion[];
  mode?: string;                       // session mode (e.g. "PARTICLE_DRILL", "KANA_QUIZ")
  category?: string;                   // session category (e.g. "N5 grammar")
  onComplete?: (summary: SessionSummary) => void;
  hideRomaji?: boolean;
  showFurigana?: boolean;
  title?: string;
  autoRubyLevel?: "N5" | "N4" | "N3" | "BIZ" | "ALL";  // level for auto-furigana
};

export type SessionSummary = {
  total: number;
  correct: number;
  durationMs: number;
  responses: { questionId: string; correct: boolean; ms: number }[];
};

export function LessonRunner({
  questions,
  mode = "REVIEW",
  category = "General",
  onComplete,
  hideRomaji = false,
  showFurigana = true,
  title,
  autoRubyLevel = "N5",
}: Props) {
  const [order, setOrder] = useState<number[]>([]);
  const [pos, setPos] = useState(0);
  const [responses, setResponses] = useState<SessionSummary["responses"]>([]);
  const [lastAnswerWrong, setLastAnswerWrong] = useState<boolean | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [inputValue, setInputValue] = useState("");
  const [questionStart, setQuestionStart] = useState<number>(Date.now());
  const [sessionStart] = useState<number>(Date.now());
  const [done, setDone] = useState(false);

  // Initial randomised order
  useEffect(() => {
    const indices = questions.map((_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    setOrder(indices);
    setPos(0);
    setResponses([]);
    setQuestionStart(Date.now());
    setDone(false);
  }, [questions]);

  const current = useMemo(() => {
    if (order.length === 0) return null;
    return questions[order[pos]] ?? null;
  }, [questions, order, pos]);

  const summary = useMemo<SessionSummary>(
    () => ({
      total: questions.length,
      correct: responses.filter(r => r.correct).length,
      durationMs: Date.now() - sessionStart,
      responses,
    }),
    [questions.length, responses, sessionStart],
  );

  function recordResponse(correct: boolean, questionId: string, cardId?: string) {
    const ms = Date.now() - questionStart;
    setResponses(prev => [...prev, { questionId, correct, ms }]);

    // Fire-and-forget: update SRS mastery for the underlying card (if any)
    if (cardId) {
      void fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cardId, correct, responseMs: ms, mode }),
      }).catch(() => {});
    }

    setLastAnswerWrong(!correct);
    setRevealed(true);
  }

  function next() {
    setSelected(null);
    setInputValue("");
    setRevealed(false);
    setLastAnswerWrong(null);
    setQuestionStart(Date.now());
    if (pos + 1 >= order.length) {
      finish();
    } else {
      setPos(pos + 1);
    }
  }

  function finish() {
    const finalSummary = {
      total: questions.length,
      correct: responses.filter(r => r.correct).length,
      durationMs: Date.now() - sessionStart,
      responses,
    };
    setDone(true);
    void fetch("/api/sessions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mode,
        category,
        totalQuestions: finalSummary.total,
        correctQuestions: finalSummary.correct,
        averageResponseMs:
          finalSummary.responses.length > 0
            ? Math.round(
                finalSummary.responses.reduce((s, r) => s + r.ms, 0) /
                  finalSummary.responses.length,
              )
            : 0,
      }),
    }).catch(() => {});
    onComplete?.(finalSummary);
  }

  // ── Empty / no questions ───────────────────────────────────
  if (questions.length === 0) {
    return (
      <div className="rounded-2xl border border-[#2d2a26] bg-[#161513] p-8 text-center text-sm text-[#9e9a90]">
        Nothing to practise here yet. Run <code className="rounded bg-[#201e1b] px-1.5 py-0.5 text-xs text-[#c9a96e]">npm run db:seed</code> or import content first.
      </div>
    );
  }

  // ── Done screen ────────────────────────────────────────────
  if (done) {
    const acc = summary.total === 0 ? 0 : Math.round((summary.correct / summary.total) * 100);
    const perfect = acc >= 90 && summary.total >= 3;
    return (
      <div className="rounded-2xl border border-[#2d2a26] bg-[#161513] p-6 sm:p-8 ink-wash space-y-5 bounce-in">
        {perfect && <Confetti count={50} />}
        <div>
          <h3 className="text-lg font-semibold text-[#f5f0e6] flex items-center gap-2">
            {perfect && <span className="text-[#f5c453]">✦</span>}
            Session complete
            {perfect && <span className="text-[#f5c453]">✦</span>}
          </h3>
          <p className="text-xs text-[#5a5650]">
            <Furigana ja="セッション完了" reading="セッション かんりょう" rubyClass="text-[8px] text-[#5a5650]/60" />
          </p>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <Stat label="Accuracy" value={`${acc}%`} accent="#c84a3e" />
          <Stat label="Correct" value={`${summary.correct} / ${summary.total}`} accent="#6b8e5a" />
          <Stat label="Time" value={`${Math.round(summary.durationMs / 1000)}s`} accent="#c9a96e" />
        </div>
        <button
          type="button"
          onClick={() => {
            const indices = questions.map((_, i) => i);
            for (let i = indices.length - 1; i > 0; i--) {
              const j = Math.floor(Math.random() * (i + 1));
              [indices[i], indices[j]] = [indices[j], indices[i]];
            }
            setOrder(indices);
            setPos(0);
            setResponses([]);
            setQuestionStart(Date.now());
            setDone(false);
          }}
          className="rounded-xl bg-[#c84a3e] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#d4533e] transition-colors"
        >
          Run again
        </button>
      </div>
    );
  }

  if (!current) return null;

  // ── Header / progress ──────────────────────────────────────
  const progress = ((pos) / order.length) * 100;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs text-[#5a5650]">
        <span>
          {title && <strong className="text-[#f5f0e6] mr-2">{title}</strong>}
          {pos + 1} / {order.length}
        </span>
        {current.tag && (
          <span className="rounded-full bg-[#201e1b] px-2 py-0.5 text-[#c9a96e]">
            {current.tag}
          </span>
        )}
      </div>
      <div className="h-1 w-full overflow-hidden rounded-full bg-[#201e1b]">
        <div
          className="h-full rounded-full bg-[#c84a3e] transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Question body */}
      <div className="rounded-2xl border border-[#2d2a26] bg-[#161513] p-5 sm:p-6 ink-wash">
        {current.kind === "mcq" && (
          <McqRunner
            q={current}
            revealed={revealed}
            selected={selected}
            setSelected={setSelected}
            recordResponse={recordResponse}
            lastAnswerWrong={lastAnswerWrong}
            showFurigana={showFurigana}
            hideRomaji={hideRomaji}
            autoRubyLevel={autoRubyLevel}
            next={next}
          />
        )}
        {current.kind === "input" && (
          <InputRunner
            q={current}
            revealed={revealed}
            inputValue={inputValue}
            setInputValue={setInputValue}
            recordResponse={recordResponse}
            lastAnswerWrong={lastAnswerWrong}
            showFurigana={showFurigana}
            hideRomaji={hideRomaji}
            autoRubyLevel={autoRubyLevel}
            next={next}
          />
        )}
        {current.kind === "flashcard" && (
          <FlashcardRunner
            q={current}
            revealed={revealed}
            setRevealed={setRevealed}
            recordResponse={recordResponse}
            showFurigana={showFurigana}
            hideRomaji={hideRomaji}
            autoRubyLevel={autoRubyLevel}
            next={next}
          />
        )}
      </div>

      <div className="flex items-center justify-between text-[10px] text-[#5a5650]">
        <span>
          ✓ {responses.filter(r => r.correct).length} · ✗ {responses.filter(r => !r.correct).length}
        </span>
        <button
          type="button"
          onClick={finish}
          className="rounded-md px-2 py-1 hover:bg-[#201e1b]"
        >
          End session
        </button>
      </div>
    </div>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent: string }) {
  return (
    <div className="rounded-xl border border-[#2d2a26] bg-[#0c0b0a] p-3">
      <div className="text-[10px] uppercase tracking-widest text-[#5a5650]">{label}</div>
      <div className="mt-1 text-lg font-bold" style={{ color: accent }}>
        {value}
      </div>
    </div>
  );
}

/* ─────────── MCQ runner ─────────── */
function McqRunner({
  q,
  revealed,
  selected,
  setSelected,
  recordResponse,
  lastAnswerWrong,
  showFurigana,
  hideRomaji,
  autoRubyLevel,
  next,
}: {
  q: Extract<LessonQuestion, { kind: "mcq" }>;
  revealed: boolean;
  selected: number | null;
  setSelected: (n: number | null) => void;
  recordResponse: (correct: boolean, questionId: string, cardId?: string) => void;
  lastAnswerWrong: boolean | null;
  showFurigana: boolean;
  hideRomaji: boolean;
  autoRubyLevel: "N5" | "N4" | "N3" | "BIZ" | "ALL";
  next: () => void;
}) {
  function pick(i: number) {
    if (revealed) return;
    setSelected(i);
    recordResponse(i === q.correctIndex, q.id, q.cardId);
  }

  return (
    <div className="space-y-5">
      <div>
        {q.promptJa && (
          <div className="text-base sm:text-lg text-[#f5f0e6] leading-[2]">
            {showFurigana && q.promptReading ? (
              <Furigana ja={q.promptJa} reading={q.promptReading} showRomaji={!hideRomaji} />
            ) : (
              <AutoRuby text={q.promptJa} level={autoRubyLevel} />
            )}
          </div>
        )}
        {q.promptNode && (
          <div className="text-base sm:text-lg text-[#f5f0e6] leading-[2]">
            {q.promptNode}
          </div>
        )}
        {q.promptHtml && (
          <div
            className="text-base sm:text-lg text-[#f5f0e6] leading-[2]"
            // eslint-disable-next-line react/no-danger
            dangerouslySetInnerHTML={{ __html: q.promptHtml }}
          />
        )}
        {q.promptEn && (
          <p className="mt-1 text-xs text-[#9e9a90] italic">{q.promptEn}</p>
        )}
        {q.promptExtras && q.promptExtras.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1">
            {q.promptExtras.map((e, i) => (
              <span
                key={i}
                className="rounded-md bg-[#201e1b] px-2 py-0.5 text-[10px] text-[#9e9a90]"
              >
                <span className="text-[#5a5650]">{e.label}:</span> {e.value}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        {q.choices.map((c, i) => {
          const isCorrect = revealed && i === q.correctIndex;
          const isWrongChoice = revealed && i === selected && i !== q.correctIndex;
          return (
            <button
              key={i}
              type="button"
              onClick={() => pick(i)}
              disabled={revealed}
              className={`rounded-xl border px-4 py-3 text-left text-sm leading-[1.9] transition-all ${
                isCorrect
                  ? "border-[#6b8e5a]/60 bg-[#6b8e5a]/15 text-[#bcd8a8]"
                  : isWrongChoice
                  ? "border-[#c84a3e]/60 bg-[#c84a3e]/15 text-[#f0a59a]"
                  : selected === i && !revealed
                  ? "border-[#c9a96e]/40 bg-[#c9a96e]/10 text-[#f5f0e6]"
                  : "border-[#2d2a26] bg-[#0c0b0a] text-[#f5f0e6] hover:border-[#3a3632]"
              }`}
            >
              <span className="text-[10px] text-[#5a5650] mr-2">{String.fromCharCode(65 + i)}.</span>
              <AutoRuby text={c} level={autoRubyLevel} />
            </button>
          );
        })}
      </div>

      {revealed && (
        <div
          className={`rounded-xl border p-3 text-sm animate-fade-in-up ${
            lastAnswerWrong
              ? "border-[#c84a3e]/40 bg-[#c84a3e]/10 text-[#f0a59a]"
              : "border-[#6b8e5a]/40 bg-[#6b8e5a]/10 text-[#bcd8a8]"
          }`}
        >
          <p className="font-semibold">
            {lastAnswerWrong ? "Not quite — " : "Correct! "}
            <span className="text-[#f5f0e6]">
              <AutoRuby text={q.choices[q.correctIndex]} level={autoRubyLevel} />
            </span>
          </p>
          {q.explanation && (
            <p className="mt-1 text-[#9e9a90] leading-relaxed">
              <AutoRuby text={q.explanation} level={autoRubyLevel} />
            </p>
          )}
        </div>
      )}

      {revealed && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={next}
            className="rounded-xl bg-[#c84a3e] px-5 py-2 text-sm font-semibold text-white hover:bg-[#d4533e] transition-colors"
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
}

/* ─────────── Input runner ─────────── */
function InputRunner({
  q,
  revealed,
  inputValue,
  setInputValue,
  recordResponse,
  lastAnswerWrong,
  showFurigana,
  hideRomaji,
  autoRubyLevel,
  next,
}: {
  q: Extract<LessonQuestion, { kind: "input" }>;
  revealed: boolean;
  inputValue: string;
  setInputValue: (s: string) => void;
  recordResponse: (correct: boolean, questionId: string, cardId?: string) => void;
  lastAnswerWrong: boolean | null;
  showFurigana: boolean;
  hideRomaji: boolean;
  autoRubyLevel: "N5" | "N4" | "N3" | "BIZ" | "ALL";
  next: () => void;
}) {
  function submit() {
    if (revealed) return;
    const norm = inputValue.trim().toLowerCase();
    const ok = q.expected.some(e => e.trim().toLowerCase() === norm);
    recordResponse(ok, q.id, q.cardId);
  }

  return (
    <div className="space-y-5">
      <div>
        {q.promptJa && (
          <div className="text-base sm:text-lg text-[#f5f0e6] leading-[2]">
            {showFurigana && q.promptReading ? (
              <Furigana ja={q.promptJa} reading={q.promptReading} showRomaji={!hideRomaji} />
            ) : (
              <AutoRuby text={q.promptJa} level={autoRubyLevel} />
            )}
          </div>
        )}
        {q.promptEn && (
          <p className="mt-1 text-xs text-[#9e9a90] italic">{q.promptEn}</p>
        )}
      </div>

      <input
        type="text"
        value={inputValue}
        onChange={e => setInputValue(e.target.value)}
        onKeyDown={e => {
          if (e.key === "Enter" && !revealed) submit();
          else if (e.key === "Enter" && revealed) next();
        }}
        disabled={revealed}
        autoFocus
        placeholder="Type your answer…"
        className={`w-full rounded-xl border bg-[#0c0b0a] px-4 py-3 text-base text-[#f5f0e6] placeholder-[#5a5650] focus:outline-none ${
          revealed
            ? lastAnswerWrong
              ? "border-[#c84a3e]/60"
              : "border-[#6b8e5a]/60"
            : "border-[#2d2a26] focus:border-[#c84a3e]"
        }`}
      />

      {revealed && (
        <div
          className={`rounded-xl border p-3 text-sm animate-fade-in-up ${
            lastAnswerWrong
              ? "border-[#c84a3e]/40 bg-[#c84a3e]/10 text-[#f0a59a]"
              : "border-[#6b8e5a]/40 bg-[#6b8e5a]/10 text-[#bcd8a8]"
          }`}
        >
          <p className="font-semibold">
            {lastAnswerWrong ? "Wrong. Answer: " : "Correct! "}
            <span className="text-[#f5f0e6]">{q.expected[0]}</span>
          </p>
          {q.explanation && (
            <p className="mt-1 text-[#9e9a90]">{q.explanation}</p>
          )}
        </div>
      )}

      <div className="flex justify-end">
        {revealed ? (
          <button
            type="button"
            onClick={next}
            className="rounded-xl bg-[#c84a3e] px-5 py-2 text-sm font-semibold text-white hover:bg-[#d4533e] transition-colors"
          >
            Next →
          </button>
        ) : (
          <button
            type="button"
            onClick={submit}
            disabled={inputValue.trim().length === 0}
            className="rounded-xl bg-[#c84a3e] px-5 py-2 text-sm font-semibold text-white hover:bg-[#d4533e] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Check
          </button>
        )}
      </div>
    </div>
  );
}

/* ─────────── Flashcard runner ─────────── */
function FlashcardRunner({
  q,
  revealed,
  setRevealed,
  recordResponse,
  showFurigana,
  hideRomaji,
  autoRubyLevel,
  next,
}: {
  q: Extract<LessonQuestion, { kind: "flashcard" }>;
  revealed: boolean;
  setRevealed: (b: boolean) => void;
  recordResponse: (correct: boolean, questionId: string, cardId?: string) => void;
  showFurigana: boolean;
  hideRomaji: boolean;
  autoRubyLevel: "N5" | "N4" | "N3" | "BIZ" | "ALL";
  next: () => void;
}) {
  return (
    <div className="space-y-5">
      <button
        type="button"
        onClick={() => setRevealed(true)}
        className="flex min-h-[180px] w-full flex-col items-center justify-center rounded-2xl border border-[#2d2a26] bg-[#0c0b0a] px-6 py-8 text-center transition-colors hover:border-[#3a3632]"
      >
        <div className="text-3xl font-semibold text-[#f5f0e6] sm:text-4xl leading-[2]">
          {showFurigana && q.frontReading ? (
            <Furigana ja={q.front} reading={q.frontReading} showRomaji={!hideRomaji} />
          ) : (
            <AutoRuby text={q.front} level={autoRubyLevel} rubyClass="text-[14px] text-[#c9a96e]/90" />
          )}
        </div>
        {!revealed && (
          <p className="mt-4 text-xs text-[#5a5650]">Tap to reveal</p>
        )}
        {revealed && (
          <div className="mt-4 space-y-1 border-t border-[#2d2a26] pt-4 w-full">
            <p className="text-base text-[#c9a96e]">{q.back}</p>
            {q.backExtras?.map((e, i) => (
              <p key={i} className="text-xs text-[#9e9a90]">
                <span className="text-[#5a5650]">{e.label}:</span> {e.value}
              </p>
            ))}
          </div>
        )}
      </button>

      {revealed && (
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => {
              recordResponse(false, q.id, q.cardId);
              setTimeout(next, 150);
            }}
            className="rounded-xl border border-[#c84a3e]/40 bg-[#c84a3e]/10 px-4 py-3 text-sm font-semibold text-[#f0a59a] hover:bg-[#c84a3e]/15 transition-colors"
          >
            Again
          </button>
          <button
            type="button"
            onClick={() => {
              recordResponse(true, q.id, q.cardId);
              setTimeout(next, 150);
            }}
            className="rounded-xl border border-[#6b8e5a]/40 bg-[#6b8e5a]/10 px-4 py-3 text-sm font-semibold text-[#bcd8a8] hover:bg-[#6b8e5a]/15 transition-colors"
          >
            Knew it
          </button>
        </div>
      )}
    </div>
  );
}
