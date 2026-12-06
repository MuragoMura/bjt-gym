"use client";

import React from "react";

export function clamp(n: number, a = 0, b = 1) {
  return Math.max(a, Math.min(b, n));
}

export function Ring({
  size = 120,
  stroke = 10,
  value = 0.5,
  color = "#e0463a",
  track = "rgba(255,255,255,.08)",
  children,
  gradId,
  gradFrom,
  gradTo,
}: {
  size?: number;
  stroke?: number;
  value?: number;
  color?: string;
  track?: string;
  children?: React.ReactNode;
  gradId?: string;
  gradFrom?: string;
  gradTo?: string;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const off = c * (1 - clamp(value));
  const useGrad = gradId && gradFrom && gradTo;

  return (
    <div style={{ position: "relative", width: size, height: size, display: "inline-block" }}>
      <svg width={size} height={size} style={{ display: "block", transform: "rotate(-90deg)" }}>
        {useGrad && (
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={gradFrom} />
              <stop offset="100%" stopColor={gradTo} />
            </linearGradient>
          </defs>
        )}
        <circle cx={size / 2} cy={size / 2} r={r} stroke={track} strokeWidth={stroke} fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={useGrad ? `url(#${gradId})` : color}
          strokeWidth={stroke}
          fill="none"
          strokeDasharray={c}
          strokeDashoffset={off}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset .8s cubic-bezier(.2,.7,.2,1)" }}
        />
      </svg>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "grid",
          placeItems: "center",
          textAlign: "center",
        }}
      >
        {children}
      </div>
    </div>
  );
}

export function Spark({ data, color = "#7ad3a3", w = 120, h = 36 }: { data: number[]; color?: string; w?: number; h?: number }) {
  const max = Math.max(...data, 1);
  const min = 0;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / (max - min)) * (h - 4) - 2;
    return [x, y] as const;
  });
  const d = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
  const area = d + ` L ${w} ${h} L 0 ${h} Z`;
  const gradId = "sg" + color.replace("#", "");

  return (
    <svg width={w} height={h} style={{ display: "block" }}>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity=".4" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${gradId})`} />
      <path d={d} fill="none" stroke={color} strokeWidth="2" />
      {pts.map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r="1.6" fill={color} />
      ))}
    </svg>
  );
}

export function Pill({ children, tone = "neutral" }: { children: React.ReactNode; tone?: "neutral" | "red" | "gold" | "jade" }) {
  const cls =
    "chip" +
    (tone === "red" ? " chip-red" : tone === "gold" ? " chip-gold" : tone === "jade" ? " chip-jade" : "");
  return <span className={cls}>{children}</span>;
}

export function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        minWidth: 22,
        padding: "2px 6px",
        borderRadius: 6,
        background: "rgba(255,255,255,.06)",
        border: "1px solid rgba(255,255,255,.12)",
        fontFamily: "'JetBrains Mono',monospace",
        fontSize: 11,
        color: "rgba(255,255,255,.7)",
      }}
    >
      {children}
    </span>
  );
}

export function SectionTitle({ jp, en, accent = "#e0463a" }: { jp: string; en: string; accent?: string }) {
  return (
    <div style={{ display: "flex", alignItems: "baseline", gap: 14, marginBottom: 14 }}>
      <div style={{ width: 6, height: 22, background: accent, borderRadius: 3, boxShadow: `0 0 14px ${accent}` }} />
      <h2 className="jp" style={{ margin: 0, fontSize: 22, letterSpacing: ".06em" }}>{jp}</h2>
      <span style={{ fontSize: 12, color: "var(--text-faint)", letterSpacing: ".22em", textTransform: "uppercase" }}>{en}</span>
    </div>
  );
}
