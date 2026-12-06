"use client";

import { useEffect, useState } from "react";

/**
 * Japan-flavored confetti: mix of sakura petals and gold/red streamers
 * triggered on quiz/session completion.
 */
export function Confetti({ count = 40 }: { count?: number }) {
  const [pieces, setPieces] = useState<JSX.Element[]>([]);

  useEffect(() => {
    const colors = ["#c84a3e", "#f5c453", "#6b8e5a", "#4a6fa5", "#ffb8c5", "#c9a96e"];
    const shapes = ["square", "petal", "circle"] as const;

    const generated = Array.from({ length: count }, (_, i) => {
      const left = Math.random() * 100;
      const color = colors[i % colors.length];
      const shape = shapes[i % shapes.length];
      const delay = Math.random() * 0.4;
      const duration = 1.8 + Math.random() * 1.6;
      const rotate = Math.random() * 720;
      const size = 6 + Math.random() * 8;

      const borderRadius =
        shape === "petal" ? "70% 30% 70% 30% / 50% 50% 50% 50%" :
        shape === "circle" ? "50%" :
        "2px";

      return (
        <span
          key={i}
          className="confetti-piece"
          style={{
            left: `${left}%`,
            width: size,
            height: size,
            background: color,
            borderRadius,
            animationDelay: `${delay}s`,
            animationDuration: `${duration}s`,
            ["--rot" as string]: `${rotate}deg`,
          }}
        />
      );
    });
    setPieces(generated);

    const t = setTimeout(() => setPieces([]), 3500);
    return () => clearTimeout(t);
  }, [count]);

  if (pieces.length === 0) return null;

  return (
    <div aria-hidden="true" className="confetti-stage pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {pieces}
    </div>
  );
}
