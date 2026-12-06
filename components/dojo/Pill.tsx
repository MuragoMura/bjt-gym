import type { ReactNode } from "react";

export function Pill({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "red" | "gold" | "jade";
}) {
  const cls =
    "chip" +
    (tone === "red" ? " chip-red" : tone === "gold" ? " chip-gold" : tone === "jade" ? " chip-jade" : "");
  return <span className={cls}>{children}</span>;
}

export function Kbd({ children }: { children: ReactNode }) {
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
    <div style={{ display: "flex", alignItems: "baseline", gap: 14, marginBottom: 14 }}>
      <div
        style={{
          width: 6,
          height: 22,
          background: accent,
          borderRadius: 3,
          boxShadow: `0 0 14px ${accent}`,
        }}
      />
      <h2 className="jp" style={{ margin: 0, fontSize: 22, letterSpacing: ".06em" }}>
        {jp}
      </h2>
      <span
        style={{
          fontSize: 12,
          color: "var(--text-faint)",
          letterSpacing: ".22em",
          textTransform: "uppercase",
        }}
      >
        {en}
      </span>
    </div>
  );
}
