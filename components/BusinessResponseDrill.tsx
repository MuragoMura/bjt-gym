"use client";

import { useEffect, useState } from "react";

type Scenario = {
  id: string;
  scenarioJa: string;
  scenarioEn: string | null;
  modelAnswerJa: string;
  hints: string | null;
  difficulty: string;
};

type Submission = {
  id: string;
  scenarioId: string;
  responseJa: string;
  scoreSelf: number | null;
  feedback: string | null;
  createdAt: string;
};

export function BusinessResponseDrill({ scenarios }: { scenarios: Scenario[] }) {
  const [idx, setIdx] = useState(0);
  const scenario = scenarios[idx];

  if (!scenario) {
    return (
      <div className="rounded-3xl border border-[#2d2a26] bg-[#161513] p-12 text-center ink-wash">
        <p className="text-[#9e9a90]">
          No business scenarios seeded. Run{" "}
          <code className="rounded bg-[#201e1b] px-1.5 py-0.5 text-xs text-[#c9a96e]">npm run db:seed</code>.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="text-xs text-[#5a5650]">
          Scenario {idx + 1} of {scenarios.length}
          <span className="ml-3 rounded-md bg-[#c9a96e]/10 border border-[#c9a96e]/20 px-2 py-0.5 text-[10px] font-bold text-[#c9a96e]">
            {scenario.difficulty}
          </span>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setIdx(Math.max(0, idx - 1))}
            disabled={idx === 0}
            className="rounded-lg border border-[#2d2a26] bg-[#201e1b] px-3 py-1.5 text-xs text-[#9e9a90] hover:border-[#3a3632] disabled:opacity-40"
          >
            ← Prev
          </button>
          <button
            type="button"
            onClick={() => setIdx(Math.min(scenarios.length - 1, idx + 1))}
            disabled={idx === scenarios.length - 1}
            className="rounded-lg border border-[#2d2a26] bg-[#201e1b] px-3 py-1.5 text-xs text-[#9e9a90] hover:border-[#3a3632] disabled:opacity-40"
          >
            Next →
          </button>
        </div>
      </div>
      <ScenarioCard key={scenario.id} scenario={scenario} />
    </div>
  );
}

function ScenarioCard({ scenario }: { scenario: Scenario }) {
  const [response, setResponse] = useState("");
  const [score, setScore] = useState<number>(3);
  const [feedback, setFeedback] = useState("");
  const [showAnswer, setShowAnswer] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [history, setHistory] = useState<Submission[]>([]);
  const [saved, setSaved] = useState<string | null>(null);

  // Load history on mount / on scenario change
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`/api/business-submission?scenarioId=${encodeURIComponent(scenario.id)}`);
        const rows = await res.json();
        setHistory(Array.isArray(rows) ? rows : []);
      } catch {
        setHistory([]);
      }
    })();
  }, [scenario.id]);

  async function submit() {
    if (!response.trim()) {
      setSaved("Write a response before submitting.");
      return;
    }
    setSubmitting(true);
    setSaved(null);
    try {
      const res = await fetch("/api/business-submission", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scenarioId: scenario.id,
          responseJa: response,
          scoreSelf: score,
          feedback: feedback || null,
        }),
      });
      if (!res.ok) throw new Error("save failed");
      const row = await res.json();
      setHistory(h => [row, ...h]);
      setSaved("Saved. Model answer revealed below.");
      setShowAnswer(true);

      // Also log a session so phase hours tick up
      void fetch("/api/sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "BUSINESS_RESPONSE",
          category: `Business Response · ${scenario.difficulty}`,
          totalQuestions: 1,
          correctQuestions: score >= 3 ? 1 : 0,
          averageResponseMs: 60_000,
          durationSec: 120,
        }),
      }).catch(() => {});
    } catch (e) {
      setSaved(`Save failed: ${e}`);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <article className="rounded-3xl border border-[#2d2a26] bg-[#161513] p-6 sm:p-8 ink-wash space-y-6">
      <div>
        <p className="text-[10px] font-bold uppercase tracking-widest text-[#5a5650]">Scenario</p>
        <p className="mt-2 text-xl font-semibold text-[#f5f0e6] whitespace-pre-wrap">
          {scenario.scenarioJa}
        </p>
        {scenario.scenarioEn && (
          <p className="mt-2 text-sm text-[#9e9a90] whitespace-pre-wrap">{scenario.scenarioEn}</p>
        )}
        {scenario.hints && (
          <p className="mt-3 text-xs text-[#c9a96e]">Hints: {scenario.hints}</p>
        )}
      </div>

      <div className="space-y-3">
        <label className="text-xs font-bold uppercase tracking-widest text-[#5a5650]">
          Your Japanese response
        </label>
        <textarea
          value={response}
          onChange={e => setResponse(e.target.value)}
          rows={6}
          placeholder="日本語で返答してください…"
          className="w-full rounded-xl border border-[#2d2a26] bg-[#0c0b0a] px-4 py-3 text-base text-[#f5f0e6] placeholder-[#5a5650] focus:border-[#c84a3e] focus:outline-none transition-colors resize-none"
        />
        <p className="text-[10px] text-[#5a5650]">{response.length} characters</p>
      </div>

      <div className="space-y-3">
        <label className="text-xs font-bold uppercase tracking-widest text-[#5a5650]">
          Self-grade (0 – 5)
        </label>
        <div className="flex items-center gap-4">
          <input
            type="range"
            min={0}
            max={5}
            step={1}
            value={score}
            onChange={e => setScore(Number(e.target.value))}
            className="flex-1 accent-[#c84a3e]"
          />
          <span className="rounded-lg bg-[#c84a3e]/10 border border-[#c84a3e]/30 px-3 py-1 text-sm font-bold text-[#e07060] min-w-[3rem] text-center">
            {score}/5
          </span>
        </div>
        <div className="flex items-center justify-between text-[10px] text-[#5a5650]">
          <span>0 — incomprehensible</span>
          <span>3 — communicates idea</span>
          <span>5 — native-like keigo</span>
        </div>
      </div>

      <div className="space-y-3">
        <label className="text-xs font-bold uppercase tracking-widest text-[#5a5650]">
          Notes (optional)
        </label>
        <input
          type="text"
          value={feedback}
          onChange={e => setFeedback(e.target.value)}
          placeholder="What was hard? What would you change?"
          className="w-full rounded-xl border border-[#2d2a26] bg-[#0c0b0a] px-4 py-2.5 text-sm text-[#f5f0e6] placeholder-[#5a5650] focus:border-[#c84a3e] focus:outline-none transition-colors"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={submit}
          disabled={submitting}
          className="rounded-xl bg-[#c84a3e] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#d4533e] disabled:opacity-40 transition-colors"
        >
          {submitting ? "Saving…" : "Submit & reveal model answer"}
        </button>
        {!showAnswer && (
          <button
            type="button"
            onClick={() => setShowAnswer(true)}
            className="rounded-xl border border-[#2d2a26] bg-[#201e1b] px-4 py-2 text-xs text-[#9e9a90] hover:border-[#3a3632]"
          >
            Reveal without submitting
          </button>
        )}
        {saved && <span className="text-xs text-[#c9a96e]">{saved}</span>}
      </div>

      {showAnswer && (
        <div className="rounded-2xl border border-[#6b8e5a]/30 bg-[#6b8e5a]/5 p-5 animate-fade-in-up">
          <p className="text-xs font-bold uppercase tracking-widest text-[#8fb87c] mb-2">
            Model answer
          </p>
          <p className="whitespace-pre-wrap text-base text-[#f5f0e6] leading-relaxed">
            {scenario.modelAnswerJa}
          </p>
        </div>
      )}

      {history.length > 0 && (
        <div className="border-t border-[#2d2a26] pt-5">
          <p className="text-xs font-bold uppercase tracking-widest text-[#5a5650] mb-3">
            Your history ({history.length})
          </p>
          <div className="space-y-2 max-h-[320px] overflow-y-auto">
            {history.map(h => (
              <div key={h.id} className="rounded-xl border border-[#2d2a26] bg-[#201e1b] p-3">
                <div className="flex items-center justify-between text-[10px] text-[#5a5650] mb-1">
                  <span>{new Date(h.createdAt).toLocaleString()}</span>
                  {h.scoreSelf !== null && (
                    <span className="rounded bg-[#c84a3e]/10 text-[#e07060] px-1.5 py-0.5 font-semibold">
                      {h.scoreSelf}/5
                    </span>
                  )}
                </div>
                <p className="text-sm text-[#f5f0e6] whitespace-pre-wrap">{h.responseJa}</p>
                {h.feedback && (
                  <p className="mt-1 text-xs text-[#c9a96e] italic">→ {h.feedback}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
