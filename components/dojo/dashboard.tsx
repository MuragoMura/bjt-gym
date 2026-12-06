"use client";

import React from "react";
import { Ring, Pill, SectionTitle, clamp } from "./ui";
import { USER, RANKS, QUESTS, ACTIVITY, ACHIEVEMENTS, PHASES } from "./data";

export default function Dashboard({ goTo }: { goTo: (v: string) => void }) {
  const rank = RANKS[USER.rankIndex];
  const nextRank = RANKS[USER.rankIndex + 1];
  const rankProgress = nextRank ? clamp((USER.hours - rank.from) / (nextRank.from - rank.from)) : 1;
  const phase = PHASES.find((p) => p.id === USER.currentPhase);
  const xpPct = clamp(USER.xpToday / USER.xpGoal);

  if (!phase) return null;

  return (
    <div style={{ display: "grid", gridTemplateColumns: "360px 1fr 340px", gap: 24, padding: "0 32px 48px", maxWidth: 1640, margin: "0 auto" }}>
      {/* LEFT — rank card */}
      <div className="glass-strong" style={{ padding: 24, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -30, right: -30, width: 180, height: 180, borderRadius: "50%", background: "radial-gradient(circle at 30% 30%, rgba(245,196,83,.35), rgba(224,70,58,.05) 60%, transparent 70%)", filter: "blur(2px)" }} />
        <div className="kanji-watermark jp" style={{ position: "absolute", right: -10, top: -30, fontSize: 180, color: "transparent", WebkitTextStroke: "1.5px rgba(245,196,83,.25)" }}>
          {rank.jp.charAt(0)}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Pill tone="gold">現在のランク</Pill>
          <Pill>{USER.daysToExam}日後 試験</Pill>
        </div>

        <div style={{ marginTop: 28, display: "flex", alignItems: "center", gap: 18, position: "relative" }}>
          <Ring size={104} stroke={9} value={rankProgress} gradId="g-rank" gradFrom="#f5c453" gradTo="#e0463a">
            <div>
              <div className="jp" style={{ fontSize: 34, lineHeight: 1 }}>{rank.jp}</div>
              <div className="mono" style={{ fontSize: 10, color: "var(--text-faint)", letterSpacing: ".18em", marginTop: 4 }}>RANK</div>
            </div>
          </Ring>
          <div>
            <div style={{ fontSize: 12, color: "var(--text-dim)" }}>こんにちは、</div>
            <div className="jp" style={{ fontSize: 24, marginTop: 2 }}>{USER.jpName}さん</div>
            <div style={{ fontSize: 13, color: "var(--text-dim)", marginTop: 4 }}>
              {rank.en} · next: <span style={{ color: "#f5d68a" }}>{nextRank?.en}</span>
            </div>
            <div style={{ marginTop: 8, fontSize: 11, color: "var(--text-faint)" }} className="mono">
              {USER.hours.toFixed(1)} / {nextRank?.from}h
            </div>
          </div>
        </div>

        {/* Streak strip */}
        <div style={{ marginTop: 24, padding: 14, borderRadius: 14, background: "linear-gradient(135deg, rgba(255,122,92,.10), rgba(224,70,58,.06))", border: "1px solid rgba(255,122,92,.18)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <div className="jp" style={{ fontSize: 36, lineHeight: 1, color: "#ff7a5c", textShadow: "0 0 22px rgba(255,122,92,.55)" }}>火</div>
              <div>
                <div className="mono" style={{ fontSize: 10, color: "#ffb1a6", letterSpacing: ".2em" }}>STREAK</div>
                <div style={{ fontSize: 26, fontWeight: 800, lineHeight: 1 }}>
                  {USER.streak}<span style={{ fontSize: 14, color: "var(--text-dim)", fontWeight: 600, marginLeft: 4 }}>日</span>
                </div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 4 }}>
              {Array.from({ length: 7 }).map((_, i) => (
                <div
                  key={i}
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: 4,
                    background: i < 6 ? "#ff7a5c" : "rgba(255,255,255,.08)",
                    boxShadow: i < 6 ? "0 0 10px rgba(255,122,92,.6)" : "none",
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* XP today */}
        <div style={{ marginTop: 18 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <div style={{ fontSize: 12, color: "var(--text-dim)", letterSpacing: ".14em", textTransform: "uppercase" }}>Today&apos;s XP</div>
            <div className="mono" style={{ fontSize: 12, color: "#f5d68a" }}>
              {USER.xpToday} / {USER.xpGoal}
            </div>
          </div>
          <div style={{ height: 10, borderRadius: 99, background: "rgba(255,255,255,.06)", overflow: "hidden", position: "relative" }}>
            <div
              style={{
                height: "100%",
                width: `${xpPct * 100}%`,
                background: "linear-gradient(90deg, #f5c453, #e0463a)",
                boxShadow: "0 0 18px rgba(245,196,83,.5)",
              }}
            />
          </div>
        </div>

        {/* Quick stats */}
        <div style={{ marginTop: 20, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
          <Stat label="精度" sub="7-day" value={USER.accuracy7d + "%"} color="#7ad3a3" />
          <Stat label="速度" sub="avg" value={USER.speed7d + "s"} color="#a87bff" />
          <Stat label="期日" sub="cards" value={String(USER.cardsDueToday)} color="#ff7a5c" />
        </div>
      </div>

      {/* MIDDLE — continue + quests */}
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        {/* Continue card */}
        <div
          className="glass-strong tilt lift"
          style={{ position: "relative", padding: "28px 28px 24px", overflow: "hidden", cursor: "pointer" }}
          onClick={() => goTo("sprint")}
        >
          <div className="kanji-watermark jp" style={{ position: "absolute", right: -30, top: -50, fontSize: 300, color: "transparent", WebkitTextStroke: "1px rgba(255,184,197,.18)" }}>
            {phase.jp.charAt(0)}
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
            <div>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <Pill tone="red">続きから</Pill>
                <Pill>{phase.level}</Pill>
                <Pill>Phase {phase.id}</Pill>
              </div>
              <h1 className="jp" style={{ margin: "18px 0 4px", fontSize: 46, lineHeight: 1.05, letterSpacing: ".02em" }}>{phase.jp}</h1>
              <div style={{ fontSize: 14, color: "var(--text-dim)", marginTop: 4 }}>
                {phase.en} · {phase.desc}
              </div>
            </div>

            <div style={{ textAlign: "right" }}>
              <Ring size={92} stroke={8} value={USER.phaseProgress} gradId="g-phase" gradFrom={phase.color} gradTo="#a87bff">
                <div>
                  <div className="mono" style={{ fontSize: 18, fontWeight: 700 }}>{Math.round(USER.phaseProgress * 100)}%</div>
                  <div className="mono" style={{ fontSize: 9, color: "var(--text-faint)", letterSpacing: ".2em" }}>READY</div>
                </div>
              </Ring>
            </div>
          </div>

          {/* mini-bar of subskills */}
          <div style={{ marginTop: 24, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
            <SubSkill label="語彙" en="Vocab" pct={0.52} />
            <SubSkill label="文法" en="Grammar" pct={0.41} />
            <SubSkill label="聴解" en="Listening" pct={0.36} />
            <SubSkill label="読解" en="Reading" pct={0.39} />
          </div>

          <div style={{ marginTop: 24, display: "flex", gap: 10, alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center", color: "var(--text-dim)", fontSize: 13 }}>
              <span className="mono" style={{ color: "#f5d68a" }}>{USER.cardsDueToday}</span> 期日 ·
              <span className="mono" style={{ color: "#a8e8c4" }}>{USER.newCardsToday}</span> 新規
              <span style={{ color: "var(--text-faint)" }}> · est. 22 min</span>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn btn-ghost">復習だけ</button>
              <button className="btn btn-primary" onClick={(e) => { e.stopPropagation(); goTo("sprint"); }}>
                修行を続ける →
              </button>
            </div>
          </div>
        </div>

        {/* Today&apos;s quests */}
        <div>
          <SectionTitle jp="今日の任務" en="Today&apos;s Missions" accent="#f5c453" />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {QUESTS.map((q) => (
              <div
                key={q.id}
                className="glass lift"
                style={{ padding: 18, position: "relative", overflow: "hidden", opacity: q.done ? 0.55 : 1 }}
              >
                {q.done && <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(122,211,163,.08), transparent 60%)" }} />}
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <div className="jp" style={{ fontSize: 18 }}>{q.jp}</div>
                  <Pill tone="gold">+{q.reward} XP</Pill>
                </div>
                <div style={{ fontSize: 13, color: "var(--text-dim)", marginTop: 4 }}>{q.en}</div>
                <div style={{ marginTop: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span className="mono" style={{ fontSize: 11, color: "var(--text-faint)" }}>{q.eta}</span>
                  {q.done ? (
                    <span className="chip chip-jade">完 · Done</span>
                  ) : (
                    <button className="btn btn-ghost" style={{ padding: ".4rem .8rem", fontSize: 12 }}>開始</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT — week + activity + achievements */}
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div className="glass" style={{ padding: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 11, letterSpacing: ".2em", color: "var(--text-faint)" }} className="mono">THIS WEEK</div>
              <div className="jp" style={{ fontSize: 20, marginTop: 4 }}>今週の修行</div>
            </div>
            <div className="mono" style={{ fontSize: 26, fontWeight: 700, color: "#f5d68a" }}>
              {USER.weekHours.reduce((s, h) => s + h, 0).toFixed(1)}<span style={{ fontSize: 13, color: "var(--text-dim)" }}>h</span>
            </div>
          </div>
          <div style={{ display: "flex", gap: 6, alignItems: "flex-end", marginTop: 18, height: 80 }}>
            {USER.weekHours.map((h, i) => {
              const pct = h / 6;
              return (
                <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                  <div
                    style={{
                      width: "100%",
                      height: `${pct * 100}%`,
                      minHeight: 6,
                      borderRadius: 6,
                      background: i === 6 ? "linear-gradient(180deg, #f5c453, #e0463a)" : "linear-gradient(180deg, rgba(168,123,255,.7), rgba(90,108,255,.7))",
                      boxShadow: i === 6 ? "0 0 12px rgba(245,196,83,.5)" : "none",
                    }}
                  />
                  <div className="mono" style={{ fontSize: 9, color: "var(--text-faint)" }}>{["月", "火", "水", "木", "金", "土", "日"][i]}</div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="glass" style={{ padding: 20 }}>
          <div style={{ fontSize: 11, letterSpacing: ".2em", color: "var(--text-faint)", marginBottom: 12 }} className="mono">RECENT</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {ACTIVITY.map((a, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "8px 0",
                  borderBottom: i < ACTIVITY.length - 1 ? "1px solid rgba(255,255,255,.05)" : "none",
                }}
              >
                <div>
                  <div className="jp" style={{ fontSize: 14 }}>{a.jp}</div>
                  <div style={{ fontSize: 11, color: "var(--text-faint)" }} className="mono">{a.at}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div className="mono" style={{ fontSize: 14, color: parseInt(a.score) >= 80 ? "#a8e8c4" : "#f5d68a" }}>{a.score}</div>
                  <div className="mono" style={{ fontSize: 10, color: "var(--text-faint)" }}>{a.delta} XP</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass" style={{ padding: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 14 }}>
            <div style={{ fontSize: 11, letterSpacing: ".2em", color: "var(--text-faint)" }} className="mono">BADGES</div>
            <div className="mono" style={{ fontSize: 11, color: "var(--text-faint)" }}>4 / 6</div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
            {ACHIEVEMENTS.map((a, i) => (
              <div
                key={i}
                title={a.en}
                style={{
                  aspectRatio: "1",
                  display: "grid",
                  placeItems: "center",
                  borderRadius: 14,
                  background: a.got
                    ? `radial-gradient(circle at 30% 30%, ${a.color}30, transparent 70%), rgba(255,255,255,.04)`
                    : "rgba(255,255,255,.03)",
                  border: `1px solid ${a.got ? a.color + "55" : "rgba(255,255,255,.06)"}`,
                  opacity: a.got ? 1 : 0.5,
                  position: "relative",
                }}
              >
                <div
                  className="jp"
                  style={{
                    fontSize: 30,
                    color: a.got ? a.color : "rgba(255,255,255,.2)",
                    textShadow: a.got ? `0 0 14px ${a.color}80` : "none",
                  }}
                >
                  {a.glyph}
                </div>
                <div className="mono" style={{ position: "absolute", bottom: 6, fontSize: 8, color: "var(--text-faint)", letterSpacing: ".12em" }}>
                  {a.jp}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, sub, value, color }: { label: string; sub: string; value: string; color: string }) {
  return (
    <div style={{ padding: "10px 8px", borderRadius: 10, background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.06)" }}>
      <div className="mono" style={{ fontSize: 9, color: "var(--text-faint)", letterSpacing: ".18em" }}>{sub}</div>
      <div className="jp" style={{ fontSize: 13, color: "var(--text-dim)", marginTop: 2 }}>{label}</div>
      <div className="mono" style={{ fontSize: 18, color, marginTop: 6, fontWeight: 700 }}>{value}</div>
    </div>
  );
}

function SubSkill({ label, en, pct }: { label: string; en: string; pct: number }) {
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <div className="jp" style={{ fontSize: 14 }}>{label}</div>
        <div className="mono" style={{ fontSize: 11, color: "var(--text-faint)" }}>{Math.round(pct * 100)}%</div>
      </div>
      <div style={{ height: 5, borderRadius: 99, background: "rgba(255,255,255,.06)", marginTop: 6, overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${pct * 100}%`, background: "linear-gradient(90deg, #5a6cff, #a87bff)", borderRadius: 99 }} />
      </div>
      <div style={{ fontSize: 10, color: "var(--text-faint)", marginTop: 3, letterSpacing: ".12em" }} className="mono">{en}</div>
    </div>
  );
}
