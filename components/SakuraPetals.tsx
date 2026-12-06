"use client";

import { useEffect, useState } from "react";

/**
 * Falling sakura petals — decorative-only.
 * Renders 12 petals with randomised position, duration, and delay.
 * Mounted once in the layout; falls behind all content.
 */
export function SakuraPetals() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const petals = Array.from({ length: 14 }, (_, i) => {
    const left = Math.random() * 100;
    const fallDuration = 14 + Math.random() * 10;
    const swayDuration = 3 + Math.random() * 2;
    const delay = Math.random() * 20;
    const scale = 0.6 + Math.random() * 0.7;
    const opacity = 0.3 + Math.random() * 0.4;
    return (
      <div
        key={i}
        className="sakura-petal"
        style={{
          left: `${left}%`,
          transform: `scale(${scale})`,
          opacity,
          animationDuration: `${fallDuration}s, ${swayDuration}s`,
          animationDelay: `${delay}s, 0s`,
        }}
      />
    );
  });

  return <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-0">{petals}</div>;
}
