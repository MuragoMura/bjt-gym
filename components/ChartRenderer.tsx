"use client";

type DataPoint = { label: string; value: number };

export function ChartRenderer({
  type,
  data,
  xLabel,
  yLabel,
  unit,
}: {
  type: "bar" | "line" | "pie";
  data: DataPoint[];
  xLabel?: string | null;
  yLabel?: string | null;
  unit?: string | null;
}) {
  if (data.length === 0) return null;
  if (type === "bar") return <BarChart data={data} xLabel={xLabel} yLabel={yLabel} unit={unit} />;
  if (type === "line") return <LineChart data={data} xLabel={xLabel} yLabel={yLabel} unit={unit} />;
  if (type === "pie") return <PieChart data={data} unit={unit} />;
  return null;
}

function formatNumber(n: number) {
  if (n >= 10000) return n.toLocaleString();
  if (n % 1 === 0) return String(n);
  return n.toFixed(1);
}

function BarChart({ data, xLabel, yLabel, unit }: { data: DataPoint[]; xLabel?: string | null; yLabel?: string | null; unit?: string | null }) {
  const w = 640;
  const h = 300;
  const pad = { top: 20, right: 20, bottom: 54, left: 54 };
  const innerW = w - pad.left - pad.right;
  const innerH = h - pad.top - pad.bottom;
  const max = Math.max(...data.map(d => d.value));
  const barW = innerW / data.length - 10;

  const gridLines = 4;
  const ticks = Array.from({ length: gridLines + 1 }, (_, i) => (max / gridLines) * i);

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Bar chart">
      <rect x={0} y={0} width={w} height={h} fill="#0c0b0a" rx={12} />

      {/* y-axis grid + labels */}
      {ticks.map((t, i) => {
        const y = pad.top + innerH - (t / max) * innerH;
        return (
          <g key={i}>
            <line x1={pad.left} x2={w - pad.right} y1={y} y2={y} stroke="#2d2a26" strokeDasharray="3 3" />
            <text x={pad.left - 6} y={y + 4} fill="#5a5650" fontSize={10} textAnchor="end">
              {formatNumber(t)}
            </text>
          </g>
        );
      })}

      {/* bars */}
      {data.map((d, i) => {
        const x = pad.left + (innerW / data.length) * i + 5;
        const barH = (d.value / max) * innerH;
        const y = pad.top + innerH - barH;
        return (
          <g key={i}>
            <rect x={x} y={y} width={barW} height={barH} fill="#4a6fa5" rx={3} />
            <text x={x + barW / 2} y={y - 6} fill="#f5f0e6" fontSize={11} textAnchor="middle" fontWeight={600}>
              {formatNumber(d.value)}
            </text>
            <text x={x + barW / 2} y={h - pad.bottom + 18} fill="#9e9a90" fontSize={11} textAnchor="middle">
              {d.label}
            </text>
          </g>
        );
      })}

      {xLabel && (
        <text x={w / 2} y={h - 10} fill="#5a5650" fontSize={10} textAnchor="middle">
          {xLabel}{unit ? ` (${unit})` : ""}
        </text>
      )}
      {yLabel && (
        <text x={12} y={h / 2} fill="#5a5650" fontSize={10} textAnchor="middle" transform={`rotate(-90 12 ${h / 2})`}>
          {yLabel}{unit ? ` (${unit})` : ""}
        </text>
      )}
    </svg>
  );
}

function LineChart({ data, xLabel, yLabel, unit }: { data: DataPoint[]; xLabel?: string | null; yLabel?: string | null; unit?: string | null }) {
  const w = 640;
  const h = 300;
  const pad = { top: 20, right: 20, bottom: 54, left: 54 };
  const innerW = w - pad.left - pad.right;
  const innerH = h - pad.top - pad.bottom;
  const max = Math.max(...data.map(d => d.value));
  const min = Math.min(...data.map(d => d.value));
  const span = Math.max(1, max - min);

  const step = innerW / Math.max(1, data.length - 1);
  const points = data.map((d, i) => {
    const x = pad.left + i * step;
    const y = pad.top + innerH - ((d.value - min) / span) * innerH;
    return { x, y, d };
  });
  const path = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");

  const gridLines = 4;
  const ticks = Array.from({ length: gridLines + 1 }, (_, i) => min + (span / gridLines) * i);

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Line chart">
      <rect x={0} y={0} width={w} height={h} fill="#0c0b0a" rx={12} />

      {ticks.map((t, i) => {
        const y = pad.top + innerH - ((t - min) / span) * innerH;
        return (
          <g key={i}>
            <line x1={pad.left} x2={w - pad.right} y1={y} y2={y} stroke="#2d2a26" strokeDasharray="3 3" />
            <text x={pad.left - 6} y={y + 4} fill="#5a5650" fontSize={10} textAnchor="end">
              {formatNumber(t)}
            </text>
          </g>
        );
      })}

      {/* area fill */}
      <path
        d={`${path} L ${points[points.length - 1].x} ${pad.top + innerH} L ${points[0].x} ${pad.top + innerH} Z`}
        fill="url(#lineGradient)"
        opacity={0.15}
      />
      <defs>
        <linearGradient id="lineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#4a6fa5" />
          <stop offset="100%" stopColor="#4a6fa5" stopOpacity={0} />
        </linearGradient>
      </defs>

      <path d={path} fill="none" stroke="#7aa3d1" strokeWidth={2.5} />
      {points.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r={4} fill="#c9a96e" />
          <text x={p.x} y={p.y - 10} fill="#f5f0e6" fontSize={10} textAnchor="middle">
            {formatNumber(p.d.value)}
          </text>
          <text
            x={p.x}
            y={h - pad.bottom + 16}
            fill="#9e9a90"
            fontSize={10}
            textAnchor="middle"
            transform={data.length > 8 ? `rotate(-30 ${p.x} ${h - pad.bottom + 16})` : undefined}
          >
            {p.d.label}
          </text>
        </g>
      ))}

      {xLabel && (
        <text x={w / 2} y={h - 4} fill="#5a5650" fontSize={10} textAnchor="middle">
          {xLabel}{unit ? ` (${unit})` : ""}
        </text>
      )}
      {yLabel && (
        <text x={12} y={h / 2} fill="#5a5650" fontSize={10} textAnchor="middle" transform={`rotate(-90 12 ${h / 2})`}>
          {yLabel}{unit ? ` (${unit})` : ""}
        </text>
      )}
    </svg>
  );
}

function PieChart({ data, unit }: { data: DataPoint[]; unit?: string | null }) {
  const w = 500;
  const h = 320;
  const cx = 170;
  const cy = h / 2;
  const radius = 120;
  const total = data.reduce((s, d) => s + d.value, 0);

  const colors = ["#c84a3e", "#c9a96e", "#4a6fa5", "#6b8e5a", "#a87bff", "#e07060", "#7aa3d1"];

  let startAngle = -Math.PI / 2;

  const slices = data.map((d, i) => {
    const frac = d.value / total;
    const endAngle = startAngle + frac * Math.PI * 2;
    const large = endAngle - startAngle > Math.PI ? 1 : 0;

    const x1 = cx + radius * Math.cos(startAngle);
    const y1 = cy + radius * Math.sin(startAngle);
    const x2 = cx + radius * Math.cos(endAngle);
    const y2 = cy + radius * Math.sin(endAngle);

    const midAngle = (startAngle + endAngle) / 2;
    const labelX = cx + (radius * 0.65) * Math.cos(midAngle);
    const labelY = cy + (radius * 0.65) * Math.sin(midAngle);

    const slice = {
      path: `M ${cx} ${cy} L ${x1} ${y1} A ${radius} ${radius} 0 ${large} 1 ${x2} ${y2} Z`,
      color: colors[i % colors.length],
      labelX,
      labelY,
      frac,
      d,
    };
    startAngle = endAngle;
    return slice;
  });

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Pie chart">
      <rect x={0} y={0} width={w} height={h} fill="#0c0b0a" rx={12} />
      {slices.map((s, i) => (
        <g key={i}>
          <path d={s.path} fill={s.color} stroke="#0c0b0a" strokeWidth={2} />
          {s.frac > 0.06 && (
            <text x={s.labelX} y={s.labelY} fill="#fff" fontSize={12} textAnchor="middle" fontWeight={700}>
              {Math.round(s.frac * 100)}{unit ? unit : "%"}
            </text>
          )}
        </g>
      ))}

      {/* legend */}
      {data.map((d, i) => {
        const y = 30 + i * 24;
        return (
          <g key={i}>
            <rect x={320} y={y - 12} width={14} height={14} fill={colors[i % colors.length]} rx={3} />
            <text x={342} y={y - 1} fill="#f5f0e6" fontSize={12}>
              {d.label}
            </text>
            <text x={w - 12} y={y - 1} fill="#9e9a90" fontSize={11} textAnchor="end">
              {formatNumber(d.value)}{unit ? unit : ""}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
