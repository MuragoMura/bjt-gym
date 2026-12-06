"use client";

import { segmentFurigana } from "@/lib/furigana";
import { toRomaji } from "wanakana";

type Props = {
  ja: string;
  reading?: string;
  showRomaji?: boolean;
  rubyClass?: string;
  className?: string;
};

/**
 * Renders Japanese text with optional furigana above kanji and (optionally) romaji
 * above the whole phrase. Designed for inline display inside lesson cards/passages.
 */
export function Furigana({
  ja,
  reading,
  showRomaji = false,
  rubyClass = "text-[10px] text-[#c9a96e]",
  className,
}: Props) {
  const segments = reading ? segmentFurigana(ja, reading) : [{ type: "kana" as const, text: ja }];

  const romaji = showRomaji && reading ? toRomaji(reading) : null;

  return (
    <span className={className}>
      {romaji && (
        <span className="block text-[10px] text-[#8aa098] tracking-wide mb-0.5">
          {romaji}
        </span>
      )}
      <span>
        {segments.map((seg, i) => {
          if (seg.type === "kanji") {
            return (
              <ruby key={i}>
                {seg.text}
                <rt className={rubyClass}>{seg.reading}</rt>
              </ruby>
            );
          }
          return <span key={i}>{seg.text}</span>;
        })}
      </span>
    </span>
  );
}
