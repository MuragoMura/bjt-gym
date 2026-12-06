import { readinessLabel, readinessColor } from "@/lib/readiness";

type Props = {
  label: string;
  score: number;
  sublabel?: string;
};

const barColor = (score: number) => {
  if (score >= 76) return "bg-[#7ad3a3]";
  if (score >= 61) return "bg-[#5a6cff]";
  if (score >= 41) return "bg-[#f5c453]";
  if (score >= 21) return "bg-[#e0463a]";
  return "bg-white/10";
};

const barGlow = (score: number) => {
  if (score >= 76) return "shadow-[0_0_12px_rgba(122,211,163,0.3)]";
  if (score >= 61) return "shadow-[0_0_12px_rgba(90,108,255,0.3)]";
  if (score >= 41) return "shadow-[0_0_12px_rgba(245,196,83,0.3)]";
  if (score >= 21) return "shadow-[0_0_12px_rgba(224,70,58,0.3)]";
  return "";
};

export function ReadinessBar({ label, score, sublabel }: Props) {
  const color = barColor(score);
  const glow = barGlow(score);

  return (
    <div className="group">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-[#f4f1ea]">{label}</p>
          {sublabel && <p className="text-xs text-white/25">{sublabel}</p>}
        </div>
        <div className="text-right">
          <span className={`text-sm font-bold ${readinessColor(score)}`}>
            {score}%
          </span>
          <span className="ml-1.5 text-xs text-white/25">{readinessLabel(score)}</span>
        </div>
      </div>
      <div className="mt-2.5 h-2.5 rounded-full bg-white/5 overflow-hidden">
        <div
          className={`h-full rounded-full ${color} ${glow} progress-shimmer transition-all duration-700 ease-out`}
          style={{ width: `${Math.max(2, score)}%` }}
        />
      </div>
    </div>
  );
}
