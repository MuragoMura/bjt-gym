"use client";

import React from "react";
import { Pill, SectionTitle } from "./ui";
import { PHASES, USER } from "./data";

export default function Path({ goTo }: { goTo: (v: string) => void }) {
  const current = USER.currentPhase;

  return (
    <div style={{ padding: "0 32px 48px", maxWidth: 1640, margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <SectionTitle jp="千時間の道" en="The 1,000-Hour Path · Kana → BJT 400+" accent="#a87bff" />
        <div style={{ display: "flex", gap: 10 }}>
          <Pill tone="gold">{USER.hours.toFixed(0)}h logged</Pill>
          <Pill tone="red">{USER.daysToExam} days to exam</Pill>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 14, marginBottom: 14 }}>
        {[
          { jp: "基礎", en: "Foundation", color: "#7ad3a3", range: "P1-3" },
          { jp: "N5", en: "Entry", color: "#a87bff", range: "P4-6" },
          { jp: "N4", en: "Travel", color: "#5a6cff", range: "P7-9" },
          { jp: "N3", en: "Society", color: "#ffb8c5", range: "P10-13" },
          { jp: "BJT", en: "Business", color: "#e0463a", range: "P14-18" },
        ].map((t, i) => (
          <div key={i} className="glass" style={{ padding: "14px 16px", borderTop: `3px solid ${t.color}`, position: "relative", overflow: "hidden" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <div className="jp" style={{ fontSize: 24, color: t.color }}>{t.jp}</div>
              <div className="mono" style={{ fontSize: 10, color: "var(--text-faint)" }}>{t.range}</div>
            </div>
            <div className="mono" style={{ fontSize: 10, color: "var(--text-dim)", letterSpacing: ".2em", marginTop: 4 }}>{t.en}</div>
          </div>
        ))}
      </div>

      <div style={{ position: "relative", padding: "30px 0" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 20, position: "relative" }}>
          {PHASES.map((p, i) => {
            const isDone = p.id < current;
            const isCurrent = p.id === current;
            const isLocked = p.id > current;
            const row = Math.floor(i / 6);
            const offset = row % 2 ? 30 : 0;
            return (
              <PhaseNode key={p.id} phase={p} isDone={isDone} isCurrent={isCurrent} isLocked={isLocked} offset={offset} goTo={goTo} />
            );
          })}
        </div>
      </div>
    </div>
  );
}

function PhaseNode({
  phase,
  isDone,
  isCurrent,
  isLocked,
  offset,
  goTo,
}: {
  phase: (typeof PHASES)[0];
  isDone: boolean;
  isCurrent: boolean;
  isLocked: boolean;
  offset: number;
  goTo: (v: string) => void;
}) {
  return (
    <div className="lift" style={{ position: "relative", marginTop: offset }}>
      <div
        className="glass tilt"
        style={{
          padding: 16,
          position: "relative",
          overflow: "hidden",
          opacity: isLocked ? 0.45 : 1,
          border: isCurrent ? `1.5px solid ${phase.color}88` : "1px solid rgba(255,255,255,.10)",
          boxShadow: isCurrent ? `0 0 0 1px ${phase.color}55, 0 18px 50px -20px ${phase.color}88` : undefined,
          background: isCurrent
            ? `linear-gradient(135deg, ${phase.color}24, rgba(255,255,255,.04))`
            : isDone
            ? "linear-gradient(135deg, rgba(122,211,163,.10), rgba(255,255,255,.03))"
            : "rgba(255,255,255,.04)",
          cursor: isLocked ? "not-allowed" : "pointer",
          borderRadius: 22,
        }}
        onClick={() => !isLocked && goTo("sprint")}
      >
        <div
          className="jp"
          style={{
            position: "absolute",
            right: -6,
            bottom: -22,
            fontSize: 90,
            lineHeight: 1,
            color: "transparent",
            WebkitTextStroke: `1px ${isLocked ? "rgba(255,255,255,.05)" : phase.color + "40"}`,
          }}
        >
          {phase.jp.charAt(0)}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <div className="mono" style={{ fontSize: 9, color: "var(--text-faint)", letterSpacing: ".2em" }}>
            PHASE {String(phase.id).padStart(2, "0")}
          </div>
          {isDone && <Pill tone="jade">完 · Done</Pill>}
        </div>
        <div className="jp" style={{ fontSize: 20, fontWeight: 700, marginTop: 4 }}>{phase.jp}</div>
        <div style={{ fontSize: 12, color: "var(--text-dim)", marginTop: 2 }}>{phase.en}</div>
        <div className="mono" style={{ fontSize: 10, color: "var(--text-faint)", marginTop: 8 }}>{phase.hours}h · {phase.level}</div>
      </div>
    </div>
  );
}
