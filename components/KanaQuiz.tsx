"use client";

import { useEffect, useMemo, useState } from "react";
import { Confetti } from "./Confetti";

type KanaItemLite = {
  id: string;
  script: string;
  kana: string;
  romaji: string;
  mastery: number;
};

type Mode = "kana_to_romaji" | "romaji_to_kana" | "type_romaji";

type Question = {
  item: KanaItemLite;
  mode: Mode;
  choices: string[];
  correctIndex: number;
};

const POOL_SIZE = 20;

/**
 * KanaQuiz: an in-place quiz that picks {POOL_SIZE} random kana items, asks
 * the user to identify them in either direction, and updates each item's
 * `mastery` server-side via /api/kana-mastery.
 */
export function KanaQuiz({ items }: { items: KanaItemLite[] }) {
  const [mode, setMode] = useState<Mode>("kana_to_romaji");
  const [pool, setPool] = useState<Question[]>([]);
  const [pos, setPos] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [inputValue, setInputValue] = useState("");
  const [questionStart, setQuestionStart] = useState(Date.now());
  const [stats, setStats] = useState({ correct: 0, wrong: 0, msTotal: 0 });
  const [done, setDone] = useState(false);
  const [scriptFilter, setScriptFilter] = useState<"BOTH" | "HIRAGANA" | "KATAKANA">("BOTH");

  const filteredItems = useMemo(() => {
    if (scriptFilter === "BOTH") return items;
    return items.filter(i => i.script === scriptFilter);
  }, [items, scriptFilter]);

  const buildQuestion = (item: KanaItemLite, qMode: Mode, allItems: KanaItemLite[]): Question => {
    if (qMode === "type_romaji") {
      return { item, mode: qMode, choices: [], correctIndex: 0 };
    }
    // pick 3 distractors of the same script if possible
    const sameScript = allItems.filter(i => i.script === item.script && i.id !== item.id);
    const shuffled = [...sameScript].sort(() => Math.random() - 0.5).slice(0, 3);
    const correct = qMode === "kana_to_romaji" ? item.romaji : item.kana;
    const distractors =
      qMode === "kana_to_romaji" ? shuffled.map(s => s.romaji) : shuffled.map(s => s.kana);
    const all = [correct, ...distractors];
    // de-dup in case romaji collides
    const uniq = Array.from(new Set(all));
    while (uniq.length < 4) uniq.push("—");
    const final = uniq.slice(0, 4).sort(() => Math.random() - 0.5);
    return { item, mode: qMode, choices: final, correctIndex: final.indexOf(correct) };
  };

  function startSession() {
    if (filteredItems.length === 0) return;
    const sorted = [...filteredItems].sort(() => Math.random() - 0.5).slice(0, POOL_SIZE);
    setPool(sorted.map(it => buildQuestion(it, mode, filteredItems)));
    setPos(0);
    setRevealed(false);
    setSelected(null);
    setInputValue("");
    setStats({ correct: 0, wrong: 0, msTotal: 0 });
    setDone(false);
    setQuestionStart(Date.now());
  }

  // Re-build initial pool when mode/filter changes
  useEffect(() => {
    if (filteredItems.length === 0) return;
    startSession();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, scriptFilter, items.length]);

  const cur = pool[pos];

  function recordAnswer(correct: boolean) {
    const ms = Date.now() - questionStart;
    setStats(s => ({
      correct: s.correct + (correct ? 1 : 0),
      wrong: s.wrong + (correct ? 0 : 1),
      msTotal: s.msTotal + ms,
    }));
    if (cur) {
      void fetch("/api/kana-mastery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: cur.item.id, correct, responseMs: ms }),
      }).catch(() => {});
    }
    setRevealed(true);
  }

  function pick(i: number) {
    if (revealed || !cur) return;
    setSelected(i);
    recordAnswer(i === cur.correctIndex);
  }

  function submitInput() {
    if (revealed || !cur) return;
    const expected = cur.item.romaji.trim().toLowerCase();
    const provided = inputValue.trim().toLowerCase();
    recordAnswer(provided === expected);
  }

  function next() {
    if (pos + 1 >= pool.length) {
      setDone(true);
      const total = pool.length;
      const correct = stats.correct + (revealed && cur && selectedIsCorrect() ? 0 : 0); // already counted
      void fetch("/api/sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "REVIEW",
          category: `Kana · ${mode}`,
          totalQuestions: total,
          correctQuestions: correct,
          averageResponseMs: total > 0 ? Math.round(stats.msTotal / total) : 0,
        }),
      }).catch(() => {});
      return;
    }
    setPos(p => p + 1);
    setRevealed(false);
    setSelected(null);
    setInputValue("");
    setQuestionStart(Date.now());
  }

  function selectedIsCorrect() {
    if (!cur) return false;
    if (cur.mode === "type_romaji") {
      return inputValue.trim().toLowerCase() === cur.item.romaji.trim().toLowerCase();
    }
    return selected === cur.correctIndex;
  }

  if (filteredItems.length === 0) {
    return (
      <div className="rounded-2xl border border-[#2d2a26] bg-[#161513] p-6 text-sm text-[#9e9a90]">
        No kana available for this filter.
      </div>
    );
  }

  if (done) {
    const total = pool.length;
    const acc = total === 0 ? 0 : Math.round((stats.correct / total) * 100);
    const perfect = acc >= 90 && total >= 3;
    return (
      <div className="rounded-2xl border border-[#2d2a26] bg-[#161513] p-6 sm:p-8 ink-wash space-y-5 bounce-in">
        {perfect && <Confetti count={50} />}
        <div>
          <h3 className="text-lg font-semibold text-[#f5f0e6] flex items-center gap-2">
            {perfect && <span className="text-[#f5c453]">✦</span>}
            Quiz complete
            {perfect && <span className="text-[#f5c453]">✦</span>}
          </h3>
          <p className="text-xs text-[#5a5650]">クイズ完了</p>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <Stat label="Accuracy" value={`${acc}%`} accent="#c84a3e" />
          <Stat label="Correct" value={`${stats.correct} / ${total}`} accent="#6b8e5a" />
          <Stat label="Avg time" value={`${total > 0 ? Math.round(stats.msTotal / total / 100) / 10 : 0}s`} accent="#c9a96e" />
        </div>
        <button
          type="button"
          onClick={startSession}
          className="rounded-xl bg-[#c84a3e] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#d4533e] transition-colors"
        >
          Run again
        </button>
      </div>
    );
  }

  if (!cur) return null;

  const progress = (pos / pool.length) * 100;

  return (
    <div className="space-y-5">
      {/* Mode + filter */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="text-[#5a5650]">Mode:</span>
        {([
          ["kana_to_romaji", "Kana → Romaji"],
          ["romaji_to_kana", "Romaji → Kana"],
          ["type_romaji", "Type Romaji"],
        ] as const).map(([m, label]) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`rounded-lg px-3 py-1.5 transition-all ${
              mode === m
                ? "bg-[#c84a3e]/10 border border-[#c84a3e]/30 text-[#e07060]"
                : "border border-[#2d2a26] bg-[#201e1b] text-[#9e9a90] hover:border-[#3a3632]"
            }`}
          >
            {label}
          </button>
        ))}

        <span className="ml-2 text-[#5a5650]">Set:</span>
        {(["BOTH", "HIRAGANA", "KATAKANA"] as const).map(s => (
          <button
            key={s}
            type="button"
            onClick={() => setScriptFilter(s)}
            className={`rounded-lg px-3 py-1.5 transition-all ${
              scriptFilter === s
                ? "bg-[#c9a96e]/10 border border-[#c9a96e]/30 text-[#d4b87a]"
                : "border border-[#2d2a26] bg-[#201e1b] text-[#9e9a90] hover:border-[#3a3632]"
            }`}
          >
            {s === "BOTH" ? "Both" : s === "HIRAGANA" ? "Hira" : "Kata"}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between text-xs text-[#5a5650]">
        <span>{pos + 1} / {pool.length}</span>
        <span>✓ {stats.correct} · ✗ {stats.wrong}</span>
      </div>
      <div className="h-1 w-full overflow-hidden rounded-full bg-[#201e1b]">
        <div className="h-full rounded-full bg-[#c84a3e] transition-all" style={{ width: `${progress}%` }} />
      </div>

      {/* Question */}
      <div className="rounded-2xl border border-[#2d2a26] bg-[#161513] p-6 sm:p-10 text-center ink-wash">
        <p className="text-[10px] uppercase tracking-widest text-[#5a5650] mb-3">
          {cur.mode === "kana_to_romaji"
            ? "What is the romaji?"
            : cur.mode === "romaji_to_kana"
            ? "What is the kana?"
            : "Type the romaji"}
        </p>
        <p className="text-6xl font-bold text-[#f5f0e6] sm:text-7xl">
          {cur.mode === "romaji_to_kana" ? cur.item.romaji : cur.item.kana}
        </p>
        <p className="mt-2 text-[10px] text-[#5a5650]">
          {cur.item.script === "HIRAGANA" ? "ひらがな" : "カタカナ"}
        </p>
      </div>

      {/* Answer area */}
      {cur.mode === "type_romaji" ? (
        <div className="space-y-3">
          <input
            type="text"
            autoFocus
            value={inputValue}
            disabled={revealed}
            onChange={e => setInputValue(e.target.value)}
            onKeyDown={e => {
              if (e.key === "Enter" && !revealed) submitInput();
              else if (e.key === "Enter" && revealed) next();
            }}
            placeholder="Type romaji…"
            className={`w-full rounded-xl border bg-[#0c0b0a] px-4 py-3 text-base text-[#f5f0e6] placeholder-[#5a5650] focus:outline-none ${
              revealed
                ? selectedIsCorrect()
                  ? "border-[#6b8e5a]/60"
                  : "border-[#c84a3e]/60"
                : "border-[#2d2a26] focus:border-[#c84a3e]"
            }`}
          />
          {revealed && (
            <Feedback correct={selectedIsCorrect()} answer={cur.item.romaji} />
          )}
          <div className="flex justify-end">
            {revealed ? (
              <button onClick={next} className="rounded-xl bg-[#c84a3e] px-5 py-2 text-sm font-semibold text-white hover:bg-[#d4533e]">
                Next →
              </button>
            ) : (
              <button
                onClick={submitInput}
                disabled={!inputValue.trim()}
                className="rounded-xl bg-[#c84a3e] px-5 py-2 text-sm font-semibold text-white hover:bg-[#d4533e] disabled:opacity-50"
              >
                Check
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {cur.choices.map((c, i) => {
              const isCorrect = revealed && i === cur.correctIndex;
              const isWrong = revealed && i === selected && i !== cur.correctIndex;
              return (
                <button
                  key={i}
                  onClick={() => pick(i)}
                  disabled={revealed}
                  className={`rounded-xl border px-4 py-4 text-center text-2xl font-semibold transition-all ${
                    isCorrect
                      ? "border-[#6b8e5a]/60 bg-[#6b8e5a]/15 text-[#bcd8a8]"
                      : isWrong
                      ? "border-[#c84a3e]/60 bg-[#c84a3e]/15 text-[#f0a59a]"
                      : "border-[#2d2a26] bg-[#0c0b0a] text-[#f5f0e6] hover:border-[#3a3632]"
                  }`}
                >
                  {c}
                </button>
              );
            })}
          </div>
          {revealed && (
            <Feedback
              correct={selectedIsCorrect()}
              answer={cur.mode === "kana_to_romaji" ? cur.item.romaji : cur.item.kana}
            />
          )}
          {revealed && (
            <div className="flex justify-end">
              <button onClick={next} className="rounded-xl bg-[#c84a3e] px-5 py-2 text-sm font-semibold text-white hover:bg-[#d4533e]">
                Next →
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Feedback({ correct, answer }: { correct: boolean; answer: string }) {
  return (
    <div
      className={`rounded-xl border p-3 text-sm animate-fade-in-up ${
        correct
          ? "border-[#6b8e5a]/40 bg-[#6b8e5a]/10 text-[#bcd8a8]"
          : "border-[#c84a3e]/40 bg-[#c84a3e]/10 text-[#f0a59a]"
      }`}
    >
      {correct ? "Correct! " : "Not quite. Answer: "}
      <strong className="text-[#f5f0e6]">{answer}</strong>
    </div>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent: string }) {
  return (
    <div className="rounded-xl border border-[#2d2a26] bg-[#0c0b0a] p-3">
      <div className="text-[10px] uppercase tracking-widest text-[#5a5650]">{label}</div>
      <div className="mt-1 text-lg font-bold" style={{ color: accent }}>{value}</div>
    </div>
  );
}
