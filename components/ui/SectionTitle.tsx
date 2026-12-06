"use client";

export function SectionTitle({
  jp,
  en,
  accent = "#e0463a",
}: {
  jp: string;
  en: string;
  accent?: string;
}) {
  return (
    <div className="flex items-baseline gap-3.5 mb-3.5">
      <div
        className="w-1.5 h-5.5 rounded-sm"
        style={{ background: accent, boxShadow: `0 0 14px ${accent}` }}
      />
      <h2 className="jp text-xl tracking-widest m-0">{jp}</h2>
      <span
        className="mono text-xs uppercase tracking-widest"
        style={{ color: "var(--text-faint)" }}
      >
        {en}
      </span>
    </div>
  );
}
