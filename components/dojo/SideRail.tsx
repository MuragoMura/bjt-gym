"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/**
 * Side rail — vertical sidebar that fills empty space with Japanese flair:
 * live clock JST, weather mock, vertical maxim ticker, quick launchers, soundscape toggle.
 */

const MAXIMS = [
  "千里の道も一歩から",
  "七転び八起き",
  "石の上にも三年",
  "急がば回れ",
  "失敗は成功のもと",
];

const LESSONS = [
  { jp: "敬語特訓", en: "Keigo Drill", mins: 5, href: "/keigo" },
  { jp: "語彙復習", en: "Vocab Review", mins: 10, href: "/review" },
  { jp: "商務会話", en: "Business Talk", mins: 8, href: "/business-response" },
  { jp: "聴解強化", en: "Listening", mins: 12, href: "/bjt/listening" },
];

const SOUNDSCAPES: { jp: string; en: string; key: string }[] = [
  { jp: "雨", en: "Rain", key: "rain" },
  { jp: "街", en: "City", key: "city" },
  { jp: "寺", en: "Temple", key: "temple" },
  { jp: "無", en: "Off", key: "off" },
];

export function SideRail({ accent = "#e0463a" }: { accent?: string }) {
  const [now, setNow] = useState<Date | null>(null);
  const [maximIdx, setMaximIdx] = useState(0);
  const [sound, setSound] = useState<string>("rain");

  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setMaximIdx(i => (i + 1) % MAXIMS.length), 7000);
    return () => clearInterval(t);
  }, []);

  const jstTime = now
    ? new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Tokyo",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(now)
    : "--:--:--";

  const jstDate = now
    ? new Intl.DateTimeFormat("ja-JP", {
        timeZone: "Asia/Tokyo",
        year: "numeric",
        month: "long",
        day: "numeric",
        weekday: "long",
      }).format(now)
    : "";

  return (
    <aside
      className="siderail"
      style={{
        position: "fixed",
        top: 100,
        right: 18,
        bottom: 18,
        width: 240,
        zIndex: 5,
        display: "flex",
        flexDirection: "column",
        gap: 14,
      }}
    >
      {/* Live JST clock */}
      <div className="glass-strong" style={{ padding: "16px 16px 14px", position: "relative", overflow: "hidden" }}>
        <div
          className="kanji-watermark jp"
          style={{ position: "absolute", right: -6, top: -22, fontSize: 90, WebkitTextStroke: `1px ${accent}33` }}
        >
          時
        </div>
        <div className="mono" style={{ fontSize: 9, letterSpacing: ".3em", color: "var(--text-faint)" }}>
          TOKYO · JST
        </div>
        <div
          className="mono"
          style={{
            fontSize: 32,
            fontWeight: 800,
            marginTop: 4,
            letterSpacing: ".05em",
            color: "#fff",
            textShadow: `0 0 14px ${accent}88`,
          }}
        >
          {jstTime.slice(0, 5)}
          <span style={{ fontSize: 14, color: "var(--text-dim)", marginLeft: 4 }}>:{jstTime.slice(6, 8)}</span>
        </div>
        <div className="jp" style={{ fontSize: 11, color: "var(--text-dim)", marginTop: 4, lineHeight: 1.3 }}>
          {jstDate || "—"}
        </div>
        <div
          style={{
            marginTop: 10,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: 10,
            borderTop: "1px solid rgba(255,255,255,.06)",
          }}
        >
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <span style={{ fontSize: 18 }}>🌧</span>
            <div>
              <div className="jp" style={{ fontSize: 12, color: "var(--text-dim)" }}>東京 · 雨</div>
              <div className="mono" style={{ fontSize: 10, color: "var(--text-faint)" }}>Shibuya</div>
            </div>
          </div>
          <div className="mono" style={{ fontSize: 16, color: "#a8c8ff", fontWeight: 700 }}>
            14°<span style={{ fontSize: 10, color: "var(--text-faint)" }}>C</span>
          </div>
        </div>
      </div>

      {/* Vertical maxim ticker (tategaki) */}
      <div className="glass" style={{ padding: 14, position: "relative", overflow: "hidden", minHeight: 170 }}>
        <div className="mono" style={{ fontSize: 9, letterSpacing: ".3em", color: "var(--text-faint)" }}>
          名言 · MAXIM
        </div>
        <div style={{ position: "relative", marginTop: 8, height: 130, display: "flex", justifyContent: "center" }}>
          {MAXIMS.map((m, i) => (
            <div
              key={i}
              className="jp vertical-jp"
              style={{
                position: "absolute",
                inset: 0,
                fontSize: 18,
                color: "#fff",
                letterSpacing: ".25em",
                textShadow: `0 0 14px ${accent}aa`,
                writingMode: "vertical-rl",
                textOrientation: "upright",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                transition: "opacity .9s, transform .9s cubic-bezier(.2,.7,.2,1)",
                opacity: i === maximIdx ? 1 : 0,
                transform: i === maximIdx ? "translateY(0)" : "translateY(20px)",
              }}
            >
              {m}
            </div>
          ))}
        </div>
      </div>

      {/* Quick launchers */}
      <div className="glass" style={{ padding: 14 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <div className="mono" style={{ fontSize: 9, letterSpacing: ".3em", color: "var(--text-faint)" }}>
            QUICK · 速習
          </div>
          <div className="jp" style={{ fontSize: 11, color: "#a8e8c4" }}>● ライブ</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {LESSONS.map(l => (
            <Link
              key={l.href}
              href={l.href}
              className="lift"
              style={{
                padding: "8px 10px",
                borderRadius: 10,
                background: "rgba(255,255,255,.04)",
                border: "1px solid rgba(255,255,255,.06)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                color: "var(--text)",
                textDecoration: "none",
              }}
            >
              <div style={{ textAlign: "left" }}>
                <div className="jp" style={{ fontSize: 13 }}>{l.jp}</div>
                <div
                  className="mono"
                  style={{ fontSize: 9, color: "var(--text-faint)", letterSpacing: ".14em" }}
                >
                  {l.en}
                </div>
              </div>
              <div className="mono" style={{ fontSize: 11, color: accent }}>{l.mins}m</div>
            </Link>
          ))}
        </div>
      </div>

      {/* Soundscape */}
      <div className="glass" style={{ padding: 14, marginTop: "auto" }}>
        <div className="mono" style={{ fontSize: 9, letterSpacing: ".3em", color: "var(--text-faint)" }}>
          環境音 · AMBIENCE
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginTop: 10 }}>
          {SOUNDSCAPES.map(s => {
            const active = sound === s.key;
            return (
              <button
                key={s.key}
                type="button"
                onClick={() => setSound(s.key)}
                className="lift"
                style={{
                  padding: "8px 6px",
                  borderRadius: 8,
                  cursor: "pointer",
                  fontFamily: "inherit",
                  background: active
                    ? `linear-gradient(180deg, ${accent}33, ${accent}10)`
                    : "rgba(255,255,255,.04)",
                  border: active
                    ? `1px solid ${accent}77`
                    : "1px solid rgba(255,255,255,.06)",
                  color: active ? "#fff" : "var(--text-dim)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 2,
                }}
              >
                <span className="jp" style={{ fontSize: 14 }}>{s.jp}</span>
                <span className="mono" style={{ fontSize: 9, letterSpacing: ".14em" }}>{s.en}</span>
              </button>
            );
          })}
        </div>
        <div
          style={{
            marginTop: 10,
            display: "flex",
            justifyContent: "center",
            gap: 3,
            height: 18,
            alignItems: "flex-end",
          }}
        >
          {[0, 1, 2, 3, 4, 5, 6, 7].map(i => (
            <div
              key={i}
              style={{
                width: 3,
                background: accent,
                borderRadius: 2,
                opacity: sound === "off" ? 0.2 : 0.7,
                animation: sound === "off" ? "none" : `eqBar 1.${i % 5}s ease-in-out ${i * 0.07}s infinite alternate`,
              }}
            />
          ))}
        </div>
      </div>
    </aside>
  );
}
