"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Floating pomodoro timer (25/5) with streak counter and session persistence.
 * Sits at bottom-left so it doesn't overlap the right-hand SideRail.
 * Minimisable to a small ring. State persists in localStorage.
 */

type Mode = "work" | "break" | "long";

const WORK_MIN = 25;
const BREAK_MIN = 5;
const LONG_BREAK_MIN = 15;
const SESSIONS_BEFORE_LONG = 4;

const MODE_META: Record<Mode, { label: string; ja: string; color: string; mins: number }> = {
  work: { label: "Focus", ja: "集中", color: "#c84a3e", mins: WORK_MIN },
  break: { label: "Break", ja: "休憩", color: "#6b8e5a", mins: BREAK_MIN },
  long: { label: "Long break", ja: "大休", color: "#4a6fa5", mins: LONG_BREAK_MIN },
};

const STORAGE_KEY = "bjt-pomodoro-v1";

type State = {
  mode: Mode;
  remaining: number; // seconds
  running: boolean;
  completed: number; // lifetime completed work sessions
  todayCount: number;
  todayKey: string;
  endAt: number | null; // epoch ms when current period ends (if running)
};

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

function loadState(): State {
  if (typeof window === "undefined") {
    return { mode: "work", remaining: WORK_MIN * 60, running: false, completed: 0, todayCount: 0, todayKey: todayKey(), endAt: null };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) throw new Error();
    const parsed = JSON.parse(raw) as State;
    // Reset today's count on a new day
    if (parsed.todayKey !== todayKey()) {
      parsed.todayKey = todayKey();
      parsed.todayCount = 0;
    }
    // If it was running and the endAt has passed, clamp to 0 and pause
    if (parsed.running && parsed.endAt) {
      const remaining = Math.max(0, Math.floor((parsed.endAt - Date.now()) / 1000));
      parsed.remaining = remaining;
      if (remaining === 0) parsed.running = false;
    }
    return parsed;
  } catch {
    return { mode: "work", remaining: WORK_MIN * 60, running: false, completed: 0, todayCount: 0, todayKey: todayKey(), endAt: null };
  }
}

function saveState(s: State) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
  } catch {
    // storage quota, ignore
  }
}

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function playDing() {
  if (typeof window === "undefined") return;
  try {
    // Minimal beep using Web Audio API — no assets needed.
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AC();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(440, ctx.currentTime + 0.6);
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.9);
    // Close after play ends
    setTimeout(() => ctx.close().catch(() => {}), 1000);
  } catch {
    // noop
  }
}

export function PomodoroTimer() {
  const [state, setState] = useState<State>(() => loadState());
  const [expanded, setExpanded] = useState(false);
  const [mounted, setMounted] = useState(false);
  const tickRef = useRef<number | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Tick: while running, compute remaining from endAt to avoid drift
  useEffect(() => {
    if (!state.running) {
      if (tickRef.current) {
        window.clearInterval(tickRef.current);
        tickRef.current = null;
      }
      return;
    }
    function tick() {
      setState(prev => {
        if (!prev.running || !prev.endAt) return prev;
        const remaining = Math.max(0, Math.floor((prev.endAt - Date.now()) / 1000));
        if (remaining === 0) {
          // Period complete — advance to next mode
          playDing();
          const nextCompleted = prev.mode === "work" ? prev.completed + 1 : prev.completed;
          const nextToday = prev.mode === "work" ? prev.todayCount + 1 : prev.todayCount;
          const nextMode: Mode =
            prev.mode === "work"
              ? nextCompleted % SESSIONS_BEFORE_LONG === 0
                ? "long"
                : "break"
              : "work";
          const next: State = {
            mode: nextMode,
            remaining: MODE_META[nextMode].mins * 60,
            running: false,
            completed: nextCompleted,
            todayCount: nextToday,
            todayKey: todayKey(),
            endAt: null,
          };
          saveState(next);
          return next;
        }
        const next = { ...prev, remaining };
        saveState(next);
        return next;
      });
    }
    tick();
    tickRef.current = window.setInterval(tick, 500);
    return () => {
      if (tickRef.current) window.clearInterval(tickRef.current);
    };
  }, [state.running]);

  // Persist on any state change
  useEffect(() => {
    saveState(state);
  }, [state]);

  const start = useCallback(() => {
    setState(prev => {
      if (prev.running) return prev;
      return { ...prev, running: true, endAt: Date.now() + prev.remaining * 1000 };
    });
  }, []);

  const pause = useCallback(() => {
    setState(prev => ({ ...prev, running: false, endAt: null }));
  }, []);

  const reset = useCallback(() => {
    setState(prev => ({
      ...prev,
      running: false,
      remaining: MODE_META[prev.mode].mins * 60,
      endAt: null,
    }));
  }, []);

  const switchMode = useCallback((mode: Mode) => {
    setState(prev => ({
      ...prev,
      mode,
      running: false,
      remaining: MODE_META[mode].mins * 60,
      endAt: null,
    }));
  }, []);

  if (!mounted) return null;

  const meta = MODE_META[state.mode];
  const total = meta.mins * 60;
  const pct = 1 - state.remaining / total;
  const size = expanded ? 150 : 68;
  const stroke = expanded ? 8 : 5;
  const radius = (size - stroke) / 2;
  const circ = 2 * Math.PI * radius;
  const offset = circ * (1 - pct);

  return (
    <div
      className="pomodoro"
      style={{
        position: "fixed",
        bottom: 20,
        left: 20,
        zIndex: 40,
        pointerEvents: "auto",
      }}
    >
      {/* Minimised ring */}
      {!expanded && (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          aria-label="Open pomodoro timer"
          className="glass-strong"
          style={{
            position: "relative",
            width: size,
            height: size,
            borderRadius: "50%",
            padding: 0,
            cursor: "pointer",
            border: `1px solid ${meta.color}55`,
            background: "rgba(10, 10, 26, 0.85)",
            backdropFilter: "blur(14px)",
            boxShadow: state.running
              ? `0 0 24px ${meta.color}44, 0 0 0 1px ${meta.color}33 inset`
              : "0 10px 30px -8px rgba(0,0,0,.6)",
            transition: "transform .2s, box-shadow .3s",
            transform: "translateZ(0)",
          }}
        >
          <svg width={size} height={size} style={{ position: "absolute", inset: 0, transform: "rotate(-90deg)" }}>
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke="rgba(255,255,255,.08)"
              strokeWidth={stroke}
              fill="none"
            />
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke={meta.color}
              strokeWidth={stroke}
              fill="none"
              strokeDasharray={circ}
              strokeDashoffset={offset}
              strokeLinecap="round"
              style={{ transition: "stroke-dashoffset .6s cubic-bezier(.2,.7,.2,1)", filter: `drop-shadow(0 0 4px ${meta.color}aa)` }}
            />
          </svg>
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              pointerEvents: "none",
            }}
          >
            <span
              className="mono"
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: "#fff",
                letterSpacing: ".02em",
                lineHeight: 1,
              }}
            >
              {formatTime(state.remaining)}
            </span>
            <span
              className="jp"
              style={{
                fontSize: 8,
                color: meta.color,
                marginTop: 2,
                letterSpacing: ".1em",
              }}
            >
              {meta.ja}
            </span>
          </div>
          {state.running && (
            <span
              aria-hidden
              style={{
                position: "absolute",
                top: 6,
                right: 6,
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: meta.color,
                boxShadow: `0 0 6px ${meta.color}`,
                animation: "recPulse 1.4s ease-in-out infinite",
              }}
            />
          )}
        </button>
      )}

      {/* Expanded panel */}
      {expanded && (
        <div
          className="glass-strong"
          style={{
            width: 260,
            padding: 16,
            borderRadius: 20,
            border: `1px solid ${meta.color}55`,
            background: "rgba(10, 10, 26, 0.92)",
            backdropFilter: "blur(18px)",
            boxShadow: state.running ? `0 0 30px ${meta.color}33, 0 20px 60px -20px rgba(0,0,0,.8)` : "0 20px 60px -20px rgba(0,0,0,.8)",
          }}
        >
          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <div>
              <div className="mono" style={{ fontSize: 9, letterSpacing: ".3em", color: "rgba(255,255,255,.4)" }}>
                POMODORO
              </div>
              <div className="jp" style={{ fontSize: 14, color: "#fff", marginTop: 2 }}>
                集中タイマー
              </div>
            </div>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              aria-label="Minimise timer"
              style={{
                width: 24,
                height: 24,
                borderRadius: 6,
                border: "1px solid rgba(255,255,255,.1)",
                background: "rgba(255,255,255,.04)",
                color: "rgba(255,255,255,.6)",
                cursor: "pointer",
                display: "grid",
                placeItems: "center",
                fontSize: 14,
              }}
            >
              −
            </button>
          </div>

          {/* Ring */}
          <div style={{ display: "flex", justifyContent: "center", margin: "8px 0 14px" }}>
            <div style={{ position: "relative", width: size, height: size }}>
              <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
                <circle cx={size / 2} cy={size / 2} r={radius} stroke="rgba(255,255,255,.06)" strokeWidth={stroke} fill="none" />
                <circle
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  stroke={meta.color}
                  strokeWidth={stroke}
                  fill="none"
                  strokeDasharray={circ}
                  strokeDashoffset={offset}
                  strokeLinecap="round"
                  style={{
                    transition: "stroke-dashoffset .6s cubic-bezier(.2,.7,.2,1)",
                    filter: `drop-shadow(0 0 8px ${meta.color}aa)`,
                  }}
                />
              </svg>
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span
                  className="mono"
                  style={{
                    fontSize: 28,
                    fontWeight: 700,
                    color: "#fff",
                    letterSpacing: ".02em",
                    lineHeight: 1,
                  }}
                >
                  {formatTime(state.remaining)}
                </span>
                <span
                  className="mono"
                  style={{
                    fontSize: 9,
                    color: meta.color,
                    marginTop: 4,
                    letterSpacing: ".2em",
                    textTransform: "uppercase",
                  }}
                >
                  {meta.label}
                </span>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div style={{ display: "flex", gap: 6 }}>
            {state.running ? (
              <button
                type="button"
                onClick={pause}
                style={{
                  flex: 1,
                  padding: "10px 12px",
                  borderRadius: 10,
                  border: `1px solid ${meta.color}55`,
                  background: `${meta.color}20`,
                  color: "#fff",
                  fontFamily: "inherit",
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Pause
              </button>
            ) : (
              <button
                type="button"
                onClick={start}
                disabled={state.remaining === 0}
                style={{
                  flex: 1,
                  padding: "10px 12px",
                  borderRadius: 10,
                  border: "none",
                  background: `linear-gradient(180deg, ${meta.color}, ${meta.color}dd)`,
                  color: "#fff",
                  fontFamily: "inherit",
                  fontSize: 12,
                  fontWeight: 700,
                  cursor: "pointer",
                  boxShadow: `0 6px 16px -4px ${meta.color}88`,
                }}
              >
                {state.remaining === total ? "Start" : "Resume"}
              </button>
            )}
            <button
              type="button"
              onClick={reset}
              title="Reset current period"
              style={{
                padding: "10px 12px",
                borderRadius: 10,
                border: "1px solid rgba(255,255,255,.1)",
                background: "rgba(255,255,255,.04)",
                color: "rgba(255,255,255,.7)",
                fontFamily: "inherit",
                fontSize: 12,
                cursor: "pointer",
              }}
            >
              ↻
            </button>
          </div>

          {/* Mode switcher */}
          <div style={{ marginTop: 12, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 4 }}>
            {(["work", "break", "long"] as const).map(m => {
              const mm = MODE_META[m];
              const active = state.mode === m;
              return (
                <button
                  key={m}
                  type="button"
                  onClick={() => switchMode(m)}
                  style={{
                    padding: "6px 4px",
                    borderRadius: 8,
                    border: active ? `1px solid ${mm.color}66` : "1px solid rgba(255,255,255,.06)",
                    background: active ? `${mm.color}20` : "rgba(255,255,255,.02)",
                    color: active ? "#fff" : "rgba(255,255,255,.5)",
                    cursor: "pointer",
                    fontFamily: "inherit",
                    fontSize: 10,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 2,
                  }}
                >
                  <span className="jp" style={{ fontSize: 11 }}>{mm.ja}</span>
                  <span className="mono" style={{ fontSize: 8, letterSpacing: ".1em" }}>{mm.mins}m</span>
                </button>
              );
            })}
          </div>

          {/* Stats */}
          <div
            style={{
              marginTop: 12,
              paddingTop: 10,
              borderTop: "1px solid rgba(255,255,255,.06)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
            }}
          >
            <div>
              <div className="mono" style={{ fontSize: 8, letterSpacing: ".3em", color: "rgba(255,255,255,.3)" }}>
                TODAY
              </div>
              <div className="mono" style={{ fontSize: 18, fontWeight: 700, color: "#fff", marginTop: 2 }}>
                {state.todayCount}
                <span style={{ fontSize: 10, color: "rgba(255,255,255,.4)", marginLeft: 3 }}>×25m</span>
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div className="mono" style={{ fontSize: 8, letterSpacing: ".3em", color: "rgba(255,255,255,.3)" }}>
                TOTAL
              </div>
              <div className="mono" style={{ fontSize: 18, fontWeight: 700, color: meta.color, marginTop: 2 }}>
                {state.completed}
              </div>
            </div>
          </div>

          {/* Session dots */}
          <div style={{ marginTop: 10, display: "flex", justifyContent: "center", gap: 5 }}>
            {Array.from({ length: SESSIONS_BEFORE_LONG }).map((_, i) => {
              const filled = i < state.todayCount % SESSIONS_BEFORE_LONG;
              return (
                <span
                  key={i}
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: filled ? meta.color : "rgba(255,255,255,.08)",
                    boxShadow: filled ? `0 0 6px ${meta.color}88` : "none",
                  }}
                />
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
