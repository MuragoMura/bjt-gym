"use client";

function clamp(n: number, a = 0, b = 1) {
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
  const gid = gradId || "grad";

  return (
    <div
      style={{
        position: "relative",
        width: size,
        height: size,
        display: "inline-block",
      }}
    >
      <svg
        width={size}
        height={size}
        style={{ display: "block", transform: "rotate(-90deg)" }}
      >
        {useGrad && (
          <defs>
            <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={gradFrom} />
              <stop offset="100%" stopColor={gradTo} />
            </linearGradient>
          </defs>
        )}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={track}
          strokeWidth={stroke}
          fill="none"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={useGrad ? `url(#${gid})` : color}
          strokeWidth={stroke}
          fill="none"
          strokeDasharray={c}
          strokeDashoffset={off}
          strokeLinecap="round"
          style={{
            transition: "stroke-dashoffset .8s cubic-bezier(.2,.7,.2,1)",
          }}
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
