"use client";

import React, { useState } from "react";
import { Ring, Pill, SectionTitle } from "./ui";
import { CHART_TASK } from "./data";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function Exam(_props: { goTo: (v: string) => void }) {
  const [selected, setSelected] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "320px 1fr 320px", gap: 24, padding: "0 32px 48px", maxWidth: 1640, margin: "0 auto" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div className="glass-strong" style={{ padding: 20, position: "relative", overflow: "hidden" }}>
          <div className="kanji-watermark jp" style={{ position: "absolute", right: -10, top: -30, fontSize: 140, WebkitTextStroke: "1px rgba(224,70,58,.18)" }}>試</div>
          <div className="mono" style={{ fontSize: 10, letterSpacing: ".22em", color: "var(--text-faint)" }}>MOCK BJT</div>
          <div className="jp" style={{ fontSize: 30, marginTop: 4 }}>模擬試験</div>
          <div style={{ fontSize: 13, color: "var(--text-dim)", marginTop: 6 }}>2 hours · 80 items · adaptive scoring</div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 18 }}>
            <div>
              <div className="mono" style={{ fontSize: 11, color: "var(--text-faint)", letterSpacing: ".18em" }}>EST. SCORE</div>
              <div className="mono" style={{ fontSize: 34, fontWeight: 800, color: "#f5c453" }}>
                372<span style={{ fontSize: 14, color: "var(--text-dim)" }}>/800</span>
              </div>
            </div>
            <Ring size={70} stroke={6} value={0.465} gradId="g-exam" gradFrom="#f5c453" gradTo="#e0463a">
              <div className="mono" style={{ fontSize: 14, fontWeight: 700, color: "#f5d68a" }}>J2</div>
            </Ring>
          </div>
          <div className="mono" style={{ fontSize: 10, color: "var(--text-faint)", marginTop: 10, lineHeight: 1.4 }}>BAND J2 · 28 PTS TO J3 (BJT 400)</div>
        </div>

        <div>
          <SectionTitle jp="出題部" en="Sections" accent="#a87bff" />
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <PartCard num="I" jp="聴解" en="Listening" minutes={45} questions={45} acc={71} active={false} />
            <PartCard num="II" jp="聴読" en="Listening + Reading" minutes={30} questions={20} acc={68} active={true} />
            <PartCard num="III" jp="読解" en="Reading" minutes={45} questions={15} acc={82} active={false} />
          </div>
        </div>
      </div>

      <div className="glass-strong" style={{ padding: 30, position: "relative", overflow: "hidden" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <Pill tone="red">Part II · 図表</Pill>
            <Pill>問 14 / 20</Pill>
            <span className="mono" style={{ fontSize: 11, color: "var(--text-faint)", letterSpacing: ".18em" }}>CHART TASK</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span className="mono" style={{ fontSize: 12, color: "var(--text-faint)" }}>残り 26:41</span>
            <Ring size={48} stroke={4} value={0.66} gradId="g-exam-time" gradFrom="#a87bff" gradTo="#5a6cff">
              <div className="mono" style={{ fontSize: 10, color: "#cdb5ff" }}>:41</div>
            </Ring>
          </div>
        </div>

        <h2 className="jp" style={{ fontSize: 24, fontWeight: 700, marginTop: 22, lineHeight: 1.4 }}>{CHART_TASK.jp}</h2>
        <div style={{ fontSize: 13, color: "var(--text-dim)", marginTop: 4 }}>{CHART_TASK.en}</div>
        <div style={{ fontSize: 12, color: "var(--text-faint)", marginTop: 8, fontStyle: "italic" }}>{CHART_TASK.context}</div>

        <div style={{ marginTop: 24, padding: 24, borderRadius: 18, background: "linear-gradient(180deg, rgba(255,255,255,.04), rgba(255,255,255,.01))", border: "1px solid rgba(255,255,255,.08)" }}>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 14 }}>
            <div>
              <div className="jp" style={{ fontSize: 16, color: "var(--text)" }}>地域別売上 · Q3</div>
              <div className="mono" style={{ fontSize: 10, color: "var(--text-faint)", letterSpacing: ".18em", marginTop: 2 }}>SALES BY REGION (%)</div>
            </div>
            <div className="mono" style={{ fontSize: 11, color: "var(--text-faint)" }}>n = 1,243 件 · 単位: %</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {CHART_TASK.data.map((d, i) => {
              const colors = ["#e0463a", "#f5c453", "#a87bff", "#5a6cff", "#7ad3a3"];
              const pct = d.value / 50;
              return (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div className="jp" style={{ width: 70, textAlign: "right", fontSize: 16, color: colors[i] }}>{d.label}</div>
                  <div style={{ flex: 1, height: 24, borderRadius: 8, background: "rgba(255,255,255,.05)", position: "relative", overflow: "hidden" }}>
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        width: `${pct * 100}%`,
                        background: `linear-gradient(90deg, ${colors[i]}, ${colors[i]}cc)`,
                        boxShadow: `inset 0 0 0 1px ${colors[i]}55, 0 0 14px ${colors[i]}55`,
                        borderRadius: 8,
                      }}
                    />
                  </div>
                  <div className="mono" style={{ width: 60, fontSize: 14, fontWeight: 700, color: colors[i] }}>{d.value}%</div>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 10 }}>
          {CHART_TASK.options.map((o) => {
            const isSel = selected === o.id;
            const showCorrect = revealed;
            const flair = showCorrect && o.correct;
            const wrong = showCorrect && isSel && !o.correct;
            return (
              <button
                key={o.id}
                onClick={() => { setSelected(o.id); setRevealed(false); }}
                className="btn"
                style={{
                  justifyContent: "flex-start",
                  padding: "14px 18px",
                  gap: 14,
                  borderRadius: 14,
                  background: wrong
                    ? "rgba(224,70,58,.10)"
                    : flair
                    ? "rgba(122,211,163,.10)"
                    : isSel
                    ? "rgba(255,255,255,.08)"
                    : "rgba(255,255,255,.03)",
                  border: `1px solid ${wrong ? "rgba(224,70,58,.35)" : flair ? "rgba(122,211,163,.35)" : isSel ? "rgba(255,255,255,.18)" : "rgba(255,255,255,.08)"}`,
                  color: "var(--text)",
                  fontFamily: "inherit",
                  cursor: "pointer",
                }}
              >
                <span className="mono" style={{ fontSize: 14, fontWeight: 700, color: isSel ? "#f5c453" : "var(--text-faint)", minWidth: 22 }}>{o.id.toUpperCase()}</span>
                <span style={{ fontSize: 14, textAlign: "left", flex: 1 }}>{o.text}</span>
                {flair && <span className="chip chip-jade">正解</span>}
                {wrong && <span className="chip chip-red">不正解</span>}
              </button>
            );
          })}
        </div>

        <div style={{ marginTop: 18, display: "flex", gap: 10 }}>
          <button className="btn btn-ghost" onClick={() => setRevealed(true)}>解答を確認</button>
          {revealed && selected && (
            <div style={{ padding: "10px 14px", borderRadius: 12, background: "rgba(245,196,83,.08)", border: "1px solid rgba(245,196,83,.20)", fontSize: 13, color: "#f5d68a" }}>
              {CHART_TASK.options.find((o) => o.id === selected)?.why}
            </div>
          )}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div className="glass" style={{ padding: 20 }}>
          <SectionTitle jp="成績推移" en="Score Trend" accent="#7ad3a3" />
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 8 }}>
            {[
              { label: "聴解", score: 71, color: "#a87bff" },
              { label: "聴読", score: 68, color: "#f5c453" },
              { label: "読解", score: 82, color: "#7ad3a3" },
            ].map((s) => (
              <div key={s.label}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                  <span className="jp" style={{ color: "var(--text-dim)" }}>{s.label}</span>
                  <span className="mono" style={{ color: s.color, fontWeight: 700 }}>{s.score}%</span>
                </div>
                <div style={{ height: 6, borderRadius: 99, background: "rgba(255,255,255,.06)", overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${s.score}%`, background: s.color, borderRadius: 99, transition: "width 0.7s" }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass" style={{ padding: 20 }}>
          <SectionTitle jp="次の試験" en="Next Exam" accent="#e0463a" />
          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 8 }}>
            <div style={{ fontSize: 13, color: "var(--text-dim)" }}>BJT 第 3 回 2025</div>
            <div className="mono" style={{ fontSize: 11, color: "var(--text-faint)" }}>86 days remaining</div>
            <div style={{ marginTop: 8, height: 8, borderRadius: 99, background: "rgba(255,255,255,.06)", overflow: "hidden" }}>
              <div style={{ height: "100%", width: "14%", background: "linear-gradient(90deg, #e0463a, #ff7a5c)", borderRadius: 99 }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PartCard({ num, jp, en, minutes, questions, acc, active }: { num: string; jp: string; en: string; minutes: number; questions: number; acc: number; active: boolean }) {
  return (
    <div
      className="glass"
      style={{
        padding: "14px 16px",
        borderLeft: `3px solid ${active ? "#f5c453" : "transparent"}`,
        opacity: active ? 1 : 0.6,
        borderRadius: 18,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div className="mono" style={{ fontSize: 18, fontWeight: 800, color: active ? "#f5c453" : "var(--text-faint)" }}>{num}</div>
          <div>
            <div className="jp" style={{ fontSize: 16 }}>{jp}</div>
            <div style={{ fontSize: 11, color: "var(--text-faint)" }} className="mono">{en}</div>
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div className="mono" style={{ fontSize: 12, fontWeight: 700, color: "#a8e8c4" }}>{acc}%</div>
          <div style={{ fontSize: 10, color: "var(--text-faint)" }} className="mono">{questions}Q · {minutes}m</div>
        </div>
      </div>
    </div>
  );
}
