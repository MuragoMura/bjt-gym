"use client";

import { useState } from "react";

type Drill = {
  id: string;
  difficulty: string;
  correctParticle: string;
  blankedSentence: string;
  explanation: string;
  englishTrap: string | null;
};

export function ParticleDrillList({ drills }: { drills: Drill[] }) {
  return (
    <div className="space-y-4">
      {drills.map((drill, i) => (
        <DrillCard key={drill.id} drill={drill} index={i} />
      ))}
      {drills.length === 0 && (
        <div className="rounded-3xl border border-[#2d2a26] bg-[#161513] p-12 text-center ink-wash">
          <p className="text-[#9e9a90]">No drills yet. Run <code className="rounded bg-[#201e1b] px-1.5 py-0.5 text-xs text-[#c9a96e]">npm run db:seed</code>.</p>
        </div>
      )}
    </div>
  );
}

function DrillCard({ drill, index }: { drill: Drill; index: number }) {
  const [revealed, setRevealed] = useState(false);
  const [guess, setGuess] = useState("");
  const [checked, setChecked] = useState(false);

  const correct = guess.trim() === drill.correctParticle;

  return (
    <article className="card-lift rounded-2xl border border-[#2d2a26] bg-[#161513] p-5 sm:p-6 ink-wash space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <span className="rounded-full bg-[#201e1b] border border-[#2d2a26] px-2.5 py-1 text-[10px] font-bold text-[#5a5650]">
          #{index + 1}
        </span>
        <span className="rounded-full bg-[#4a6fa5]/10 border border-[#4a6fa5]/20 px-2.5 py-1 text-[10px] font-bold text-[#7aa3d1]">
          {drill.difficulty}
        </span>
        {!revealed && (
          <span className="rounded-full bg-[#c9a96e]/10 border border-[#c9a96e]/20 px-2.5 py-1 text-[10px] font-bold text-[#c9a96e]">
            Answer hidden
          </span>
        )}
      </div>

      <p className="text-xl text-[#f5f0e6]">
        {drill.blankedSentence.split("___").map((part, i, arr) => (
          <span key={i}>
            {part}
            {i < arr.length - 1 && (
              <span className={`inline-block mx-1 px-2 py-0.5 rounded-md text-sm font-bold ${
                revealed
                  ? "bg-[#6b8e5a]/10 border border-[#6b8e5a]/30 text-[#8fb87c]"
                  : checked
                    ? correct
                      ? "bg-[#6b8e5a]/10 border border-[#6b8e5a]/30 text-[#8fb87c]"
                      : "bg-[#c84a3e]/10 border border-[#c84a3e]/30 text-[#e07060]"
                    : "bg-[#201e1b] border border-[#2d2a26] text-[#5a5650]"
              }`}>
                {revealed ? drill.correctParticle : checked ? guess || "?" : "___"}
              </span>
            )}
          </span>
        ))}
      </p>

      <div className="flex flex-wrap items-center gap-3">
        <input
          value={guess}
          onChange={e => setGuess(e.target.value)}
          onKeyDown={e => { if (e.key === "Enter") setChecked(true); }}
          placeholder="Type particle..."
          className="w-32 rounded-lg border border-[#2d2a26] bg-[#201e1b] px-3 py-2 text-sm text-[#f5f0e6] placeholder-[#5a5650] hover:border-[#3a3632] focus:border-[#4a6fa5]/50 transition-colors"
        />
        <button
          onClick={() => setChecked(true)}
          className="btn-press rounded-lg bg-[#4a6fa5]/10 border border-[#4a6fa5]/20 px-3 py-2 text-xs font-semibold text-[#7aa3d1] hover:bg-[#4a6fa5]/20 transition-colors"
        >
          Check
        </button>
        <button
          onClick={() => { setRevealed(true); setChecked(true); }}
          className="btn-press rounded-lg bg-[#c9a96e]/10 border border-[#c9a96e]/20 px-3 py-2 text-xs font-semibold text-[#c9a96e] hover:bg-[#c9a96e]/20 transition-colors"
        >
          Reveal
        </button>
        {checked && (
          <span className={`text-xs font-bold ${correct ? "text-[#8fb87c]" : "text-[#e07060]"}`}>
            {correct ? "Correct!" : `Answer: ${drill.correctParticle}`}
          </span>
        )}
      </div>

      {checked && (
        <div className="rounded-xl bg-[#201e1b] border border-[#2d2a26] p-4 animate-fade-in-up">
          <p className="text-sm text-[#9e9a90]">{drill.explanation}</p>
          {drill.englishTrap && (
            <p className="mt-2 text-xs text-[#e07060]">Trap: {drill.englishTrap}</p>
          )}
        </div>
      )}
    </article>
  );
}
