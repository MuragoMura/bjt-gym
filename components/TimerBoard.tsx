"use client";

import { useEffect, useMemo, useState } from "react";

type Block = {
  id: string;
  category: string;
  title: string;
  status: string;
  minutesPlanned: number;
  minutesDone: number;
};

const STATUSES = ["BACKLOG", "TODAY", "IN_PROGRESS", "REVIEW", "MASTERED"];

const statusColors: Record<string, { border: string; bg: string; badge: string; text: string }> = {
  BACKLOG: { border: "border-[#2d2a26]", bg: "bg-[#161513]", badge: "bg-[#5a5650]/10 text-[#5a5650]", text: "text-[#5a5650]" },
  TODAY: { border: "border-[#c9a96e]/30", bg: "bg-[#c9a96e]/5", badge: "bg-[#c9a96e]/10 text-[#c9a96e]", text: "text-[#c9a96e]" },
  IN_PROGRESS: { border: "border-[#4a6fa5]/30", bg: "bg-[#4a6fa5]/5", badge: "bg-[#4a6fa5]/10 text-[#7aa3d1]", text: "text-[#7aa3d1]" },
  REVIEW: { border: "border-[#c84a3e]/30", bg: "bg-[#c84a3e]/5", badge: "bg-[#c84a3e]/10 text-[#e07060]", text: "text-[#e07060]" },
  MASTERED: { border: "border-[#6b8e5a]/30", bg: "bg-[#6b8e5a]/5", badge: "bg-[#6b8e5a]/10 text-[#8fb87c]", text: "text-[#8fb87c]" },
};

export function TimerBoard({ initialBlocks }: { initialBlocks: Block[] }) {
  const [blocks, setBlocks] = useState(initialBlocks);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [seconds, setSeconds] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  const activeBlock = useMemo(() => blocks.find(b => b.id === activeId) ?? null, [activeId, blocks]);

  useEffect(() => {
    if (!running) return;
    const interval = setInterval(() => {
      setSeconds(v => {
        if (v <= 1) {
          setRunning(false);
          if (activeId) {
            const block = blocks.find(b => b.id === activeId);
            if (block) {
              void updateBlock(activeId, { minutesDone: block.minutesDone + block.minutesPlanned });
            }
          }
          return 0;
        }
        return v - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [running, activeId, blocks]);

  async function updateBlock(id: string, patch: { status?: string; minutesDone?: number }) {
    setBlocks(prev => prev.map(b => (b.id === id ? { ...b, ...patch } : b)));
    await fetch("/api/timer", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...patch }),
    });
  }

  function moveBlock(id: string, status: string) {
    void updateBlock(id, { status });
  }

  function start(block: Block) {
    setActiveId(block.id);
    setSeconds(block.minutesPlanned * 60);
    setRunning(true);
    void updateBlock(block.id, { status: "IN_PROGRESS" });
  }

  function pause() {
    setRunning(false);
  }

  function resume() {
    setRunning(true);
  }

  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  const isWarning = Boolean(activeBlock && seconds < 60 * 5);

  return (
    <div className="space-y-6">
      {/* Active timer */}
      <section className="rounded-3xl border border-[#2d2a26] bg-[#161513] p-6 sm:p-8 ink-wash">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#5a5650]">Active block</p>
            <h2 className="mt-1 text-2xl font-bold text-[#f5f0e6]">{activeBlock?.title ?? "No active timer"}</h2>
            <p className="text-sm text-[#9e9a90]">{activeBlock?.category ?? "Pick a block below to start."}</p>
          </div>

          <div className="flex items-center gap-3">
            <div className={`rounded-2xl border px-6 py-4 text-4xl font-bold tabular-nums ${
              isWarning
                ? "border-[#c84a3e]/30 bg-[#c84a3e]/10 text-[#e07060]"
                : running
                  ? "border-[#6b8e5a]/30 bg-[#6b8e5a]/10 text-[#8fb87c]"
                  : "border-[#2d2a26] bg-[#201e1b] text-[#f5f0e6]"
            }`}>
              {String(minutes).padStart(2, "0")}:{String(rest).padStart(2, "0")}
            </div>
            {activeId && (
              <button
                onClick={running ? pause : resume}
                className="btn-press rounded-xl border border-[#2d2a26] bg-[#201e1b] px-4 py-3.5 text-sm text-[#f5f0e6] hover:border-[#4a6fa5]/30 hover:bg-[#4a6fa5]/10 transition-all"
              >
                {running ? (
                  <span className="flex items-center gap-2">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
                    </svg>
                    Pause
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" />
                    </svg>
                    Resume
                  </span>
                )}
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Kanban board */}
      <section className="grid gap-4 xl:grid-cols-5">
        {STATUSES.map(status => {
          const sc = statusColors[status];
          return (
            <div key={status} className={`rounded-2xl border ${sc.border} ${sc.bg} p-4`}>
              <h3 className="mb-4 text-[10px] font-bold uppercase tracking-widest text-[#5a5650]">
                {status.replace("_", " ")}
              </h3>
              <div className="space-y-3">
                {blocks
                  .filter(b => b.status === status)
                  .map(block => (
                    <article key={block.id} className="card-lift rounded-xl border border-[#2d2a26] bg-[#161513] p-4">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#5a5650]">{block.category}</p>
                      <h4 className="mt-1 text-sm font-semibold leading-tight text-[#f5f0e6]">{block.title}</h4>
                      <div className="mt-2 flex items-center gap-2">
                        <div className="h-1 flex-1 rounded-full bg-[#201e1b]">
                          <div
                            className="h-full rounded-full bg-[#4a6fa5]"
                            style={{ width: `${Math.min(100, (block.minutesDone / block.minutesPlanned) * 100)}%` }}
                          />
                        </div>
                        <span className="text-[10px] text-[#5a5650]">{block.minutesDone}/{block.minutesPlanned}</span>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-2">
                        <button
                          onClick={() => start(block)}
                          className="btn-press rounded-lg bg-[#6b8e5a]/10 border border-[#6b8e5a]/20 px-2.5 py-1.5 text-[10px] font-semibold text-[#8fb87c] hover:bg-[#6b8e5a]/20 transition-colors flex items-center gap-1"
                        >
                          <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" />
                          </svg>
                          Start
                        </button>
                        {STATUSES.filter(s => s !== block.status).map(target => (
                          <button
                            key={target}
                            onClick={() => moveBlock(block.id, target)}
                            className="btn-press rounded-lg border border-[#2d2a26] bg-[#201e1b] px-2 py-1 text-[10px] text-[#5a5650] hover:border-[#3a3632] hover:text-[#9e9a90] transition-colors"
                          >
                            → {target.replace("_", " ")}
                          </button>
                        ))}
                      </div>
                    </article>
                  ))}
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
