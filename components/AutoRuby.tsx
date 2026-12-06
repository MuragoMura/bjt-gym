import { segmentJapanese, type Level } from "@/lib/autoFurigana";

type Props = {
  text: string;
  level?: Level | "ALL";
  rubyClass?: string;
  className?: string;
};

/**
 * Render Japanese text with automatic furigana derived from the built-in
 * vocabulary dictionary. Works in both server and client components.
 *
 * `level` controls density:
 *   - "ALL" or "N5" : ruby on every known kanji word
 *   - "N4"          : ruby on N4+ words (N5 words shown bare)
 *   - "N3"          : ruby only on N3/business/unknown words
 *   - "BIZ"         : ruby only on business/unknown
 */
export function AutoRuby({ text, level = "N5", rubyClass = "text-[10px] text-[#c9a96e]/90", className }: Props) {
  const segments = segmentJapanese(text, level);
  return (
    <span className={className}>
      {segments.map((seg, i) => {
        if (seg.kind === "kanji" && seg.reading) {
          return (
            <ruby key={i}>
              {seg.surface}
              <rt className={rubyClass}>{seg.reading}</rt>
            </ruby>
          );
        }
        return <span key={i}>{seg.surface}</span>;
      })}
    </span>
  );
}
