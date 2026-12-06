"use client";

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
