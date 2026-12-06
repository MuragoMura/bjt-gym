"use client";

export function Pill({
  children,
  tone = "neutral",
}: {
  children: React.ReactNode;
  tone?: "neutral" | "red" | "gold" | "jade";
}) {
  const cls =
    "chip" +
    (tone === "red"
      ? " chip-red"
      : tone === "gold"
        ? " chip-gold"
        : tone === "jade"
          ? " chip-jade"
          : "");
  return <span className={cls}>{children}</span>;
}
