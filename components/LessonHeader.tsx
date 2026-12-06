import { Furigana } from "@/components/Furigana";

type Props = {
  title: string;
  ja: string;
  jaReading?: string;
  description?: string;
  level?: string;
  accent?: "shu" | "kon" | "matcha" | "kin";
};

const ACCENT: Record<string, string> = {
  shu: "bg-[#c84a3e]",
  kon: "bg-[#4a6fa5]",
  matcha: "bg-[#6b8e5a]",
  kin: "bg-[#c9a96e]",
};

const PILL: Record<string, string> = {
  shu: "border-[#c84a3e]/30 bg-[#c84a3e]/10 text-[#e07060]",
  kon: "border-[#4a6fa5]/30 bg-[#4a6fa5]/10 text-[#7aa3d1]",
  matcha: "border-[#6b8e5a]/30 bg-[#6b8e5a]/10 text-[#8fb87c]",
  kin: "border-[#c9a96e]/30 bg-[#c9a96e]/10 text-[#d4b87a]",
};

export function LessonHeader({ title, ja, jaReading, description, level, accent = "shu" }: Props) {
  return (
    <header className="space-y-3">
      <div className="flex items-center gap-3">
        <div className={`h-8 w-1 rounded-full ${ACCENT[accent]}`} />
        <div>
          <h1 className="text-display text-[#f5f0e6]">{title}</h1>
          <p className="text-xs text-[#5a5650] tracking-wider">
            {jaReading ? <Furigana ja={ja} reading={jaReading} rubyClass="text-[8px] text-[#5a5650]/60" /> : ja}
          </p>
        </div>
        {level && (
          <span className={`ml-auto rounded-full border ${PILL[accent]} px-2.5 py-1 text-[10px] font-bold tracking-wider`}>
            {level}
          </span>
        )}
      </div>
      {description && (
        <p className="max-w-3xl text-sm text-[#9e9a90] leading-relaxed">
          {description}
        </p>
      )}
    </header>
  );
}
