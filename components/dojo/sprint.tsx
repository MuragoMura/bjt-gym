"use client";

import React, { useState, useEffect, useRef } from "react";
import { Ring, Pill, SectionTitle, Kbd } from "./ui";
import { SPRINT_DECK } from "./data";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function Sprint(_props: { goTo: (v: string) => void }) {
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [combo, setCombo] = useState(7);
  const [comboFlash, setComboFlash] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [results, setResults] = useState<{ ok: boolean; ms: number }[]>([]);
  const startedAt = useRef(Date.now());

  const card = SPRINT_DECK[idx % SPRINT_DECK.length];
  const TIME_LIMIT = 45;
  const seconds = Math.floor(elapsed / 1000);
  const remaining = Math.max(0, TIME_LIMIT - seconds);
  const danger = remaining <= 15;
  const expired = remaining === 0;
  const timePct = remaining / TIME_LIMIT;

  useEffect(() => {
    const t = setInterval(() => setElapsed(Date.now() - startedAt.current), 200);
    return () => clearInterval(t);
  }, [idx]);

  function answer(ok: boolean) {
    const isOk = ok && !expired;
    setResults((r) => [...r, { ok: isOk, ms: elapsed }]);
    if (isOk) {
      setCombo((c) => c + 1);
      setComboFlash(true);
      setTimeout(() => setComboFlash(false), 350);
    } else {
      setCombo(0);
    }
    setFlipped(false);
    setElapsed(0);
    startedAt.current = Date.now();
    setIdx((i) => i + 1);
  }

  const accuracy = results.length ? Math.round((results.filter((r) => r.ok).length / results.length) * 100) : 100;
  const avgSec = results.length ? (results.reduce((s, r) => s + r.ms, 0) / results.length / 1000).toFixed(1) : "—";

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 24, padding: "0 32px 48px", maxWidth: 1640, margin: "0 auto" }}>
      <div className="glass-strong" style={{ padding: 28, position: "relative", overflow: "hidden" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <Pill tone="red">修行 · Sprint</Pill>
            <Pill>{card.tag.toUpperCase()}</Pill>
            <span style={{ fontSize: 13, color: "var(--text-dim)" }} className="mono">
              {idx + 1} / {SPRINT_DECK.length} · {Math.round((idx / SPRINT_DECK.length) * 100)}%
            </span>
          </div>
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <div className="jp" style={{ fontSize: 14, color: "var(--text-faint)" }}>連</div>
              <div className={"mono " + (comboFlash ? "combo-flash" : "")} style={{ fontSize: 24, fontWeight: 800, color: combo >= 5 ? "#f5c453" : "var(--text)", textShadow: combo >= 5 ? "0 0 16px rgba(245,196,83,.6)" : "none" }}>
                ×{combo}
              </div>
            </div>
            <Ring size={64} stroke={6} value={timePct} gradId="g-timer" gradFrom={expired ? "#e0463a" : danger ? "#ff7a5c" : "#7ad3a3"} gradTo={expired ? "#ff7a5c" : danger ? "#f5c453" : "#a87bff"}>
              <div className="mono" style={{ fontSize: 18, fontWeight: 700, color: expired ? "#ff7a5c" : danger ? "#f5c453" : "#a8e8c4" }}>{remaining}</div>
            </Ring>
          </div>
        </div>

        <div style={{ position: "absolute", top: 90, left: 28, right: 28, display: "flex", justifyContent: "center", pointerEvents: "none", zIndex: 0 }}>
          <div className="glass" style={{ position: "absolute", top: -10, width: "80%", height: 120, transform: "scale(.9)", opacity: 0.4 }} />
          <div className="glass" style={{ position: "absolute", top: -4, width: "90%", height: 140, transform: "scale(.95)", opacity: 0.7 }} />
        </div>

        <div className="flip-stage" style={{ marginTop: 30, position: "relative", zIndex: 1 }}>
          <div
            className="glass-strong"
            onClick={() => setFlipped((f) => !f)}
            style={{
              position: "relative", minHeight: 340, padding: 36, cursor: "pointer",
              background: "linear-gradient(135deg, rgba(255,255,255,.10), rgba(255,255,255,.04))",
              border: "1px solid rgba(255,255,255,.22)",
              transform: flipped ? "rotateY(180deg)" : "none",
              transformStyle: "preserve-3d", transition: "transform .7s cubic-bezier(.2,.8,.2,1)",
              borderRadius: 24,
            }}
          >
            <div className="flip-front" style={{ position: "absolute", inset: 36, display: "flex", flexDirection: "column" }}>
              <div className="mono" style={{ fontSize: 11, color: "var(--text-faint)", letterSpacing: ".22em" }}>PROMPT — EN → JP</div>
              <div style={{ flex: 1, display: "flex", alignItems: "center" }}>
                <h2 style={{ margin: 0, fontSize: 46, fontWeight: 700, lineHeight: 1.15, letterSpacing: "-.01em" }}>{card.front}</h2>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontSize: 13, color: "var(--text-dim)", maxWidth: 520 }}>
                  <span className="jp" style={{ color: "#f5d68a" }}>場面:</span> {card.ctx}
                </div>
                <div style={{ fontSize: 11, color: "var(--text-faint)" }} className="mono">TAP / SPACE TO REVEAL</div>
              </div>
            </div>
            <div className="flip-back" style={{ padding: 36, display: "flex", flexDirection: "column", position: "absolute", inset: 0, transform: "rotateY(180deg)", backfaceVisibility: "hidden" }}>
              <div className="mono" style={{ fontSize: 11, color: "var(--text-faint)", letterSpacing: ".22em" }}>ANSWER</div>
              <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 10 }}>
                <div className="jp" style={{ fontSize: 48, fontWeight: 700, lineHeight: 1.15, letterSpacing: ".02em" }}>{card.back}</div>
                <div className="jp-sans" style={{ fontSize: 18, color: "var(--text-dim)" }}>{card.reading}</div>
                <div style={{ fontSize: 14, color: "var(--text-dim)", marginTop: 8 }}>{card.en}</div>
              </div>
              <div style={{ fontSize: 11, color: "var(--text-faint)" }} className="mono">TAP TO RETURN</div>
            </div>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 10, marginTop: 22 }}>
          <AnswerBtn label="知らない" en="Again" hint="1" color="#e0463a" onClick={() => answer(false)} />
          <AnswerBtn label="難しい" en="Hard" hint="2" color="#f5c453" onClick={() => answer(false)} />
          <AnswerBtn label="良い" en="Good" hint="3" color="#7ad3a3" onClick={() => answer(true)} />
          <AnswerBtn label="楽勝" en="Easy" hint="4" color="#5a6cff" onClick={() => answer(true)} />
        </div>

        <div style={{ marginTop: 18, display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 11, color: "var(--text-faint)" }}>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }} className="mono">
            <Kbd>SPACE</Kbd> flip · <Kbd>1</Kbd>–<Kbd>4</Kbd> grade · <Kbd>S</Kbd> skip · <Kbd>P</Kbd> play audio
          </div>
          <div className="mono" style={{ letterSpacing: ".18em" }}>30s = MARK · 45s = TIME-OUT</div>
        </div>
      </div>

      <aside style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div className="glass" style={{ padding: 20 }}>
          <SectionTitle jp="生中継" en="Live" accent="#7ad3a3" />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <LiveStat label="精度" en="Accuracy" value={accuracy + "%"} color="#a8e8c4" />
            <LiveStat label="平均" en="Avg sec" value={avgSec + "s"} color="#f5d68a" />
            <LiveStat label="連続" en="Combo" value={"×" + combo} color="#ff7a5c" />
            <LiveStat label="獲得" en="XP earned" value={"+" + results.filter((r) => r.ok).length * 18} color="#a87bff" />
          </div>
        </div>

        <div className="glass" style={{ padding: 20, position: "relative", overflow: "hidden" }}>
          <div className="kanji-watermark jp" style={{ position: "absolute", right: -20, bottom: -30, fontSize: 160, WebkitTextStroke: "1px rgba(255,184,197,.08)" }}>敬</div>
          <SectionTitle jp="敬語方向" en="Keigo Direction" accent="#ffb8c5" />
          <KeigoRow label="平易" en="Plain" jp={card.plain} color="rgba(255,255,255,.5)" arrow="●" />
          <KeigoRow label="尊敬語" en="Sonkeigo — to client" jp={card.sonkeigo} color="#ffb8c5" arrow="↑" />
          <KeigoRow label="謙譲語" en="Kenjougo — about me" jp={card.kenjougo} color="#f5c453" arrow="↓" />
          <KeigoRow label="丁寧語" en="Teineigo — polite" jp={card.teineigo} color="#a8e8c4" arrow="—" />
          <div style={{ marginTop: 16, padding: 12, borderRadius: 12, background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)" }}>
            <div className="mono" style={{ fontSize: 10, color: "var(--text-faint)", letterSpacing: ".2em", marginBottom: 10 }}>UCHI · SOTO</div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 13 }}>
              <div style={{ textAlign: "center" }}>
                <div className="jp" style={{ fontSize: 18, color: "#f5d68a" }}>内</div>
                <div style={{ fontSize: 10, color: "var(--text-faint)" }} className="mono">SELF/CO</div>
              </div>
              <div style={{ flex: 1, height: 1, background: "linear-gradient(90deg, #f5d68a, #ffb8c5)", margin: "0 12px", position: "relative" }}>
                <div style={{ position: "absolute", top: -4, left: "50%", transform: "translateX(-50%)", color: "#ffb8c5" }}>▶</div>
              </div>
              <div style={{ textAlign: "center" }}>
                <div className="jp" style={{ fontSize: 18, color: "#ffb8c5" }}>外</div>
                <div style={{ fontSize: 10, color: "var(--text-faint)" }} className="mono">CLIENT</div>
              </div>
            </div>
          </div>
        </div>

        <div className="glass" style={{ padding: 16, borderLeft: "3px solid #e0463a" }}>
          <div className="jp" style={{ fontSize: 14, color: "#ffb1a6" }}>BJT 規則</div>
          <div style={{ fontSize: 12, color: "var(--text-dim)", marginTop: 6, lineHeight: 1.5 }}>
            45 秒を超えたら試験対応外。30 秒以上は圧縮復習に印を。
          </div>
        </div>
      </aside>
    </div>
  );
}

function AnswerBtn({ label, en, hint, color, onClick }: { label: string; en: string; hint: string; color: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="btn lift"
      style={{
        padding: "14px 12px", flexDirection: "column", gap: 4,
        background: `linear-gradient(180deg, ${color}22, ${color}10)`,
        border: `1px solid ${color}55`,
        color: "white", borderRadius: 14,
      }}
    >
      <span className="jp" style={{ fontSize: 16, color }}>{label}</span>
      <span style={{ fontSize: 11, color: "var(--text-faint)", letterSpacing: ".14em" }} className="mono">{en} · {hint}</span>
    </button>
  );
}

function LiveStat({ label, en, value, color }: { label: string; en: string; value: string; color: string }) {
  return (
    <div style={{ padding: "10px 8px", borderRadius: 10, background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.06)" }}>
      <div className="jp" style={{ fontSize: 12, color: "var(--text-dim)" }}>{label}</div>
      <div className="mono" style={{ fontSize: 18, fontWeight: 700, color, marginTop: 4 }}>{value}</div>
      <div className="mono" style={{ fontSize: 9, color: "var(--text-faint)", letterSpacing: ".14em", marginTop: 2 }}>{en}</div>
    </div>
  );
}

function KeigoRow({ label, en, jp, color, arrow }: { label: string; en: string; jp: string; color: string; arrow: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "8px 0", borderBottom: "1px solid rgba(255,255,255,.05)" }}>
      <div style={{ width: 18, color, fontSize: 14, textAlign: "center" }}>{arrow}</div>
      <div style={{ flex: 1 }}>
        <div className="jp" style={{ fontSize: 14, color }}>{label}</div>
        <div className="mono" style={{ fontSize: 9, color: "var(--text-faint)", letterSpacing: ".14em" }}>{en}</div>
      </div>
      <div className="jp" style={{ fontSize: 14, color: "var(--text)", textAlign: "right", flexShrink: 0, maxWidth: 200 }}>{jp}</div>
    </div>
  );
}
