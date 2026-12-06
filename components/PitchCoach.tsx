"use client";

import { useState } from "react";

export function PitchCoach() {
  const [pitch, setPitch] = useState("");
  const [output, setOutput] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit() {
    setLoading(true);
    setOutput(null);
    try {
      const res = await fetch("/api/pitch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pitch }),
      });
      const data = (await res.json()) as { output?: string; error?: string; warning?: string };
      if (!res.ok) {
        setOutput(data.error ?? "Request failed");
      } else {
        setOutput([data.output, data.warning ? `\n\n_${data.warning}_` : ""].filter(Boolean).join(""));
      }
    } catch {
      setOutput("Network error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-[#2d2a26] bg-[#161513] p-6 sm:p-8 ink-wash">
        <label className="block space-y-3">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-[#f5f0e6]">English pitch draft</span>
            <span className="rounded-full bg-[#c9a96e]/10 border border-[#c9a96e]/20 px-2 py-0.5 text-[10px] font-bold text-[#c9a96e]">OPTIONAL</span>
          </div>
          <textarea
            value={pitch}
            onChange={e => setPitch(e.target.value)}
            rows={8}
            className="w-full rounded-2xl border border-[#2d2a26] bg-[#201e1b] px-4 py-3 text-sm text-[#f5f0e6] placeholder-[#5a5650] hover:border-[#3a3632] focus:border-[#4a6fa5]/50 transition-colors resize-none"
            placeholder="Describe problem, customer, traction ..."
          />
        </label>
        <button
          type="button"
          onClick={() => void submit()}
          disabled={loading || !pitch.trim()}
          className="btn-press mt-5 inline-flex items-center gap-2 rounded-xl bg-[#c84a3e] px-6 py-3 text-sm font-semibold text-white hover:bg-[#d4533e] disabled:opacity-40 disabled:hover:bg-[#c84a3e] transition-colors shadow-lg shadow-[#c84a3e]/10"
        >
          {loading ? (
            <>
              <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Generating...
            </>
          ) : (
            <>
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
              </svg>
              Generate Japanese study sheet
            </>
          )}
        </button>
      </div>

      {output && (
        <div className="rounded-3xl border border-[#2d2a26] bg-[#161513] p-6 sm:p-8 ink-wash animate-fade-in-up">
          <div className="flex items-center gap-2 mb-4">
            <svg className="h-5 w-5 text-[#6b8e5a]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="font-semibold text-[#f5f0e6]">Generated output</h3>
          </div>
          <pre className="whitespace-pre-wrap text-sm text-[#9e9a90] leading-relaxed">{output}</pre>
        </div>
      )}
    </div>
  );
}
