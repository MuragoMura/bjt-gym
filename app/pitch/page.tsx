import { PitchCoach } from "@/components/PitchCoach";
import { Furigana } from "@/components/Furigana";

export default function PitchPage() {
  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="h-8 w-1 rounded-full bg-[#c9a96e]" />
          <div>
            <h1 className="text-display text-[#f5f0e6]">Founder pitch → Japanese pack</h1>
            <p className="text-xs text-[#5a5650] tracking-wider">
              <Furigana ja="プレゼン練習" reading="プレゼンテーション れんしゅう" rubyClass="text-[8px] text-[#5a5650]/60" />
            </p>
          </div>
        </div>
        <p className="mt-2 text-sm text-[#9e9a90]">
          Uses <code className="rounded bg-[#201e1b] px-1.5 py-0.5 text-xs text-[#c9a96e]">chat.completions</code> when OPENAI_API_KEY exists; otherwise returns mock scaffolding.
        </p>
      </div>
      <PitchCoach />
    </div>
  );
}
