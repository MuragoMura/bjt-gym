import { ImportJsonPanel } from "@/components/ImportJsonPanel";
import { Furigana } from "@/components/Furigana";

export default function ImportPage() {
  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="h-8 w-1 rounded-full bg-[#6b8e5a]" />
          <div>
            <h1 className="text-display text-[#f5f0e6]">Import JSON cards</h1>
            <p className="text-xs text-[#5a5650] tracking-wider">
              <Furigana ja="カード読込" reading="カード よみこみ" rubyClass="text-[8px] text-[#5a5650]/60" />
            </p>
          </div>
        </div>
        <p className="mt-2 text-sm text-[#9e9a90]">
          POST body accepts a raw JSON array or an object with a <code className="rounded bg-[#201e1b] px-1.5 py-0.5 text-xs text-[#c9a96e]">cards</code> field.
        </p>
      </div>
      <ImportJsonPanel />
    </div>
  );
}
