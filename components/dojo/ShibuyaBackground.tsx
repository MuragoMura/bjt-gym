"use client";

import { useMemo } from "react";

/**
 * Shibuya-night animated background — parallax skyline silhouettes, neon signs,
 * falling rain, blinking aviation lights, drifting clouds, rising moon,
 * firefly particles, and asanoha + kanji watermark layers.
 */

type Building = {
  x: number;
  w: number;
  h: number;
  baseY: number;
  wins: { c: number; r: number; bright: boolean }[];
  cols: number;
  rows: number;
  hasAntenna: boolean;
  hasSign: boolean;
  roofType: "flat" | "step" | "pagoda";
};

function makeSkyline(
  seed: number,
  heightRange: [number, number],
  widthRange: [number, number],
  baseY: number,
): Building[] {
  let s = seed;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  const buildings: Building[] = [];
  let x = 0;
  while (x < 2400) {
    const w = widthRange[0] + rand() * (widthRange[1] - widthRange[0]);
    const h = heightRange[0] + rand() * (heightRange[1] - heightRange[0]);
    const cols = Math.max(2, Math.floor(w / 14));
    const rows = Math.max(3, Math.floor(h / 16));
    const wins: { c: number; r: number; bright: boolean }[] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (rand() < 0.55) wins.push({ c, r, bright: rand() < 0.15 });
      }
    }
    const hasAntenna = rand() < 0.35;
    const hasSign = rand() < 0.25;
    const roofType: Building["roofType"] =
      rand() < 0.15 ? "pagoda" : rand() < 0.25 ? "step" : "flat";
    buildings.push({ x, w, h, baseY, wins, cols, rows, hasAntenna, hasSign, roofType });
    x += w + 1;
  }
  return buildings;
}

function SkylineLayer({
  seed,
  baseY,
  heightRange,
  widthRange,
  fill,
  windowColor,
  opacity = 1,
  blur = 0,
}: {
  seed: number;
  baseY: number;
  heightRange: [number, number];
  widthRange: [number, number];
  fill: string;
  windowColor: string;
  opacity?: number;
  blur?: number;
}) {
  const buildings = useMemo(
    () => makeSkyline(seed, heightRange, widthRange, baseY),
    [seed, baseY, heightRange, widthRange],
  );
  return (
    <g style={{ opacity, filter: blur ? `blur(${blur}px)` : "none" }}>
      {buildings.map((b, i) => (
        <g key={i} transform={`translate(${b.x}, ${b.baseY - b.h})`}>
          <rect x="0" y="0" width={b.w} height={b.h} fill={fill} />
          {b.roofType === "step" && (
            <rect
              x={b.w * 0.2}
              y={-Math.min(20, b.h * 0.12)}
              width={b.w * 0.6}
              height={Math.min(20, b.h * 0.12)}
              fill={fill}
            />
          )}
          {b.roofType === "pagoda" && (
            <polygon points={`-4,0 ${b.w + 4},0 ${b.w * 0.6},${-14} ${b.w * 0.4},${-14}`} fill={fill} />
          )}
          {b.hasAntenna && <rect x={b.w / 2 - 1} y={-30} width="2" height="30" fill={fill} />}
          {b.hasAntenna && (
            <circle cx={b.w / 2} cy={-32} r="2.5" fill="#ff4040">
              <animate
                attributeName="opacity"
                values="1;.15;1"
                dur={1.6 + (i % 4) * 0.3 + "s"}
                repeatCount="indefinite"
              />
            </circle>
          )}
          {b.wins.map((w, wi) => (
            <rect
              key={wi}
              x={6 + w.c * ((b.w - 12) / b.cols)}
              y={10 + w.r * ((b.h - 20) / b.rows)}
              width={(b.w - 12) / b.cols - 3}
              height={(b.h - 20) / b.rows - 4}
              fill={w.bright ? "#ffd97a" : windowColor}
              opacity={w.bright ? 0.95 : 0.7}
            >
              {w.bright && wi % 9 === 0 && (
                <animate
                  attributeName="opacity"
                  values=".95;.2;.95"
                  dur={3 + (wi % 5) + "s"}
                  begin={(wi * 0.3) % 4 + "s"}
                  repeatCount="indefinite"
                />
              )}
            </rect>
          ))}
          {b.hasSign && (
            <g>
              <rect x={2} y={20} width={10} height={Math.min(70, b.h * 0.55)} fill="#e0463a" opacity=".85" />
              <text
                x={7}
                y={32}
                textAnchor="middle"
                fontSize="9"
                fontFamily="'Shippori Mincho B1', serif"
                fill="#fff5e0"
              >
                <tspan x="7" dy="0">寿</tspan>
                <tspan x="7" dy="11">司</tspan>
                <tspan x="7" dy="11">屋</tspan>
              </text>
            </g>
          )}
        </g>
      ))}
    </g>
  );
}

function NeonSign({
  x,
  y,
  jp,
  color = "#ff5577",
  size = 20,
  delay = 0,
}: {
  x: number;
  y: number;
  jp: string;
  color?: string;
  size?: number;
  delay?: number;
}) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect
        x={-4}
        y={-size + 2}
        width={size + 8}
        height={size + 8}
        rx="3"
        fill="transparent"
        stroke={color}
        strokeWidth="1.5"
        opacity=".65"
      >
        <animate
          attributeName="opacity"
          values=".7;.3;.7;.7"
          dur="4s"
          begin={delay + "s"}
          repeatCount="indefinite"
        />
      </rect>
      <text
        x={size / 2}
        y={0}
        textAnchor="middle"
        fontSize={size}
        fontFamily="'Shippori Mincho B1', serif"
        fill={color}
        style={{ filter: `drop-shadow(0 0 6px ${color})` }}
      >
        {jp}
        <animate
          attributeName="opacity"
          values="1;.4;1;.9;1"
          dur="4s"
          begin={delay + "s"}
          repeatCount="indefinite"
        />
      </text>
    </g>
  );
}

function BigTower({
  x,
  baseY,
  h,
  w,
  accent = "#e0463a",
}: {
  x: number;
  baseY: number;
  h: number;
  w: number;
  accent?: string;
}) {
  const rows = Math.floor(h / 14);
  const cols = Math.floor(w / 10);
  const gradId = `towerGlow-${accent.replace("#", "")}`;
  return (
    <g transform={`translate(${x}, ${baseY - h})`}>
      <rect x="0" y="0" width={w} height={h} fill="#0a0518" />
      <rect x="0" y="0" width={w} height={h} fill={`url(#${gradId})`} opacity=".25" />
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="0" />
          <stop offset="100%" stopColor={accent} stopOpacity=".6" />
        </linearGradient>
      </defs>
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((__, c) => {
          const lit = (r * 13 + c * 7) % 5 < 2;
          return (
            <rect
              key={r + "-" + c}
              x={4 + c * ((w - 8) / cols)}
              y={6 + r * ((h - 12) / rows)}
              width={(w - 8) / cols - 2}
              height={(h - 12) / rows - 3}
              fill={lit ? "#ffd97a" : "#231a55"}
              opacity={lit ? 0.85 : 0.6}
            />
          );
        }),
      )}
      <rect x={w / 2 - 16} y={20} width="32" height={h - 50} fill="#000" stroke={accent} strokeWidth="2" opacity=".9" />
      <text
        x={w / 2}
        y={36}
        textAnchor="middle"
        fontSize="22"
        fontFamily="'Shippori Mincho B1', serif"
        fill={accent}
        style={{ filter: `drop-shadow(0 0 8px ${accent})` }}
      >
        <tspan x={w / 2} dy="0">渋</tspan>
        <tspan x={w / 2} dy="26">谷</tspan>
        <tspan x={w / 2} dy="26">道</tspan>
        <tspan x={w / 2} dy="26">場</tspan>
        <animate attributeName="opacity" values="1;.6;1;.85;1" dur="5s" repeatCount="indefinite" />
      </text>
      <rect x={w / 2 - 1} y={-40} width="2" height="40" fill="#0a0518" />
      <circle cx={w / 2} cy={-42} r="3" fill="#ff4040">
        <animate attributeName="opacity" values="1;.1;1" dur="1.8s" repeatCount="indefinite" />
      </circle>
    </g>
  );
}

function Stars() {
  const stars = useMemo(() => {
    let s = 12345;
    const r = () => {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };
    return Array.from({ length: 50 }).map(() => ({
      x: r() * 100,
      y: r() * 40,
      size: r() * 1.5 + 0.6,
      dur: 2 + r() * 4,
      delay: r() * 5,
    }));
  }, []);
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {stars.map((st, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: st.x + "%",
            top: st.y + "%",
            width: st.size,
            height: st.size,
            borderRadius: "50%",
            background: "#fff",
            boxShadow: `0 0 ${st.size * 3}px #fff`,
            animation: `twinkle ${st.dur}s ease-in-out ${st.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

function Clouds() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        top: "5%",
        left: 0,
        right: 0,
        height: 140,
        pointerEvents: "none",
        overflow: "hidden",
      }}
    >
      {[0, 1, 2].map(i => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: 10 + i * 30,
            left: -200,
            width: 300,
            height: 60,
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse at center, rgba(255,255,255,.07), transparent 70%)",
            filter: "blur(20px)",
            animation: `cloudDrift ${60 + i * 20}s linear ${-i * 15}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

function Rain({ count = 60 }: { count?: number }) {
  const drops = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => {
        let s = (i * 7919) % 10000;
        const r = () => {
          s = (s * 9301 + 49297) % 233280;
          return s / 233280;
        };
        return {
          left: r() * 100,
          delay: r() * 4,
          duration: 0.7 + r() * 0.9,
          opacity: 0.15 + r() * 0.35,
          height: 24 + r() * 40,
        };
      }),
    [count],
  );
  return (
    <div
      aria-hidden="true"
      style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}
    >
      {drops.map((d, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: -50,
            left: d.left + "%",
            width: 1,
            height: d.height,
            background: "linear-gradient(180deg, rgba(168,200,255,0), rgba(168,200,255,.55))",
            opacity: d.opacity,
            animation: `rainFall ${d.duration}s linear ${d.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

function Fireflies({ count = 18 }: { count?: number }) {
  const parts = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => {
        let s = ((i + 1) * 1297) % 10000;
        const r = () => {
          s = (s * 9301 + 49297) % 233280;
          return s / 233280;
        };
        return {
          left: r() * 100,
          top: 40 + r() * 55,
          size: 3 + r() * 5,
          delay: r() * 8,
          duration: 12 + r() * 14,
          hue: r() > 0.5 ? "#ffb56b" : "#ffc0d0",
        };
      }),
    [count],
  );
  return (
    <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {parts.map((p, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: p.left + "%",
            top: p.top + "%",
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            background: p.hue,
            boxShadow: `0 0 ${p.size * 4}px ${p.hue}`,
            animation: `fireflyFloat ${p.duration}s ease-in-out ${p.delay}s infinite`,
            opacity: 0.7,
          }}
        />
      ))}
    </div>
  );
}

function ShibuyaSkyline() {
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: "75%" }}>
      <svg
        viewBox="0 0 2400 600"
        preserveAspectRatio="xMidYMax slice"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <SkylineLayer
          seed={11}
          baseY={600}
          heightRange={[80, 200]}
          widthRange={[30, 70]}
          fill="#150e2c"
          windowColor="#3a3170"
          opacity={0.9}
          blur={1.2}
        />
      </svg>

      <svg
        viewBox="0 0 2400 600"
        preserveAspectRatio="xMidYMax slice"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          animation: "parallaxSway 30s ease-in-out infinite",
        }}
      >
        <SkylineLayer
          seed={29}
          baseY={600}
          heightRange={[150, 320]}
          widthRange={[55, 110]}
          fill="#0c0820"
          windowColor="#5a4ba8"
          opacity={1}
        />
        <BigTower x={1380} baseY={600} h={420} w={120} />
        <BigTower x={920} baseY={600} h={360} w={88} accent="#5ad6ff" />
        <BigTower x={1820} baseY={600} h={300} w={70} accent="#f5c453" />

        <NeonSign x={420} y={350} jp="酒" color="#ff5577" size={28} delay={0} />
        <NeonSign x={680} y={300} jp="麺" color="#ffa84a" size={24} delay={1.4} />
        <NeonSign x={1100} y={260} jp="夜" color="#5ad6ff" size={30} delay={0.6} />
        <NeonSign x={1620} y={310} jp="湯" color="#ff5577" size={22} delay={2.2} />
        <NeonSign x={2100} y={340} jp="café" color="#a87bff" size={20} delay={1.9} />
      </svg>

      <svg
        viewBox="0 0 2400 600"
        preserveAspectRatio="xMidYMax slice"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <SkylineLayer
          seed={47}
          baseY={600}
          heightRange={[80, 180]}
          widthRange={[80, 150]}
          fill="#06040f"
          windowColor="#3a2da0"
          opacity={1}
        />
      </svg>

      {/* Street level neon glow */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 120,
          background:
            "linear-gradient(180deg, transparent, rgba(255,80,120,.22) 40%, rgba(245,196,83,.18) 80%)",
        }}
      />

      {/* Speeding car light streaks */}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 24, height: 2, overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            top: 0,
            height: 2,
            width: "40%",
            background:
              "linear-gradient(90deg, transparent, #ffea7a 30%, #fff 50%, #ffea7a 70%, transparent)",
            boxShadow: "0 0 18px #ffea7a, 0 0 30px #ff5577",
            animation: "carPass 9s linear infinite",
          }}
        />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 50, height: 2, overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            top: 0,
            height: 2,
            width: "35%",
            background:
              "linear-gradient(90deg, transparent, #ff5577 30%, #fff 50%, #ff5577 70%, transparent)",
            boxShadow: "0 0 16px #ff5577",
            animation: "carPass 14s linear 3s infinite",
          }}
        />
      </div>
    </div>
  );
}

export function ShibuyaBackground({
  accent = "#e0463a",
  showKanji = true,
}: {
  accent?: string;
  showKanji?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      {/* Deep sky gradient */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(1200px 700px at 75% 8%, rgba(255,90,140,.20), transparent 55%)," +
            "radial-gradient(1100px 800px at 12% 22%, rgba(90,108,255,.22), transparent 55%)," +
            "linear-gradient(180deg, #08081a 0%, #0e0a26 35%, #1a0a2a 60%, #2b0c2c 80%, #3a1018 100%)",
        }}
      />

      {/* Moon */}
      <div
        style={{
          position: "absolute",
          top: "7%",
          right: "14%",
          width: 140,
          height: 140,
          borderRadius: "50%",
          background:
            "radial-gradient(circle at 35% 35%, #fff5d6, #f5c453 60%, rgba(245,196,83,0) 78%)",
          boxShadow: "0 0 80px rgba(245,196,83,.45), 0 0 200px rgba(255,140,90,.18)",
          animation: "moonRise 30s ease-in-out infinite alternate",
        }}
      />

      <Stars />
      <Clouds />

      <div
        className="asanoha"
        style={{
          position: "absolute",
          top: -60,
          right: -60,
          width: 520,
          height: 520,
          opacity: 0.25,
          maskImage: "radial-gradient(closest-side, black, transparent 75%)",
        }}
      />

      <ShibuyaSkyline />
      <Rain count={50} />
      <Fireflies count={16} />

      {showKanji && (
        <div
          className="kanji-watermark jp"
          style={{
            fontSize: "38vw",
            top: "-6vw",
            left: "-3vw",
            color: "transparent",
            WebkitTextStroke: "1px rgba(255,255,255,.045)",
            zIndex: 1,
          }}
        >
          道
        </div>
      )}

      <div
        className="vertical-jp jp"
        style={{
          position: "absolute",
          top: 40,
          left: 14,
          color: "rgba(255,255,255,.32)",
          fontSize: 13,
          letterSpacing: ".3em",
          zIndex: 2,
          textShadow: `0 0 14px ${accent}80`,
        }}
      >
        渋谷 · 商務 · 道場
      </div>

      <div
        className="mono"
        style={{
          position: "absolute",
          bottom: 14,
          left: 14,
          color: "rgba(255,255,255,.28)",
          fontSize: 10,
          letterSpacing: ".22em",
          zIndex: 2,
        }}
      >
        SHIBUYA · 4K · NIGHT · LIVE
        <span
          style={{
            display: "inline-block",
            width: 6,
            height: 6,
            borderRadius: "50%",
            background: "#ff4040",
            marginLeft: 8,
            verticalAlign: "middle",
            boxShadow: "0 0 8px #ff4040",
            animation: "recPulse 1.4s ease-in-out infinite",
          }}
        />
      </div>

      {/* Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at 50% 40%, transparent 40%, rgba(0,0,0,.55) 100%)",
        }}
      />
    </div>
  );
}
