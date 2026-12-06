import { LessonHeader } from "@/components/LessonHeader";
import { ListeningLessonCard } from "@/components/ListeningLessonCard";
import { loadListeningLessons } from "@/lib/bjtData";

export const dynamic = 'force-dynamic';

export default async function BjtListeningPage() {
  const lessons = await loadListeningLessons("BJT_LISTENING");

  return (
    <div className="space-y-8">
      <LessonHeader
        title="BJT Part I — Listening"
        ja="聴解"
        jaReading="ちょうかい"
        accent="shu"
        level="Part I"
        description="Listen-only comprehension dialogues and monologues scaled from N5 greetings to BJT business phone calls. Transcript stays blurred until you reveal it — practise listening first."
      />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Stat label="Total" value={lessons.length} accent="#c84a3e" />
        <Stat label="N5" value={lessons.filter(l => l.level === "N5").length} accent="#c9a96e" />
        <Stat label="N4 – N3" value={lessons.filter(l => l.level === "N4" || l.level === "N3").length} accent="#4a6fa5" />
        <Stat label="N2 / BJT" value={lessons.filter(l => l.level === "N2_BJT").length} accent="#6b8e5a" />
      </div>

      {lessons.length === 0 ? (
        <div className="rounded-3xl border border-[#2d2a26] bg-[#161513] p-12 text-center ink-wash">
          <p className="text-[#9e9a90]">
            No listening lessons seeded. Run{" "}
            <code className="rounded bg-[#201e1b] px-1.5 py-0.5 text-xs text-[#c9a96e]">npm run db:seed</code>.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {lessons.map(l => (
            <ListeningLessonCard
              key={l.id}
              lesson={l}
              mode="BJT_LISTENING"
              category={`BJT Listening · ${l.level}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function Stat({ label, value, accent }: { label: string; value: number; accent: string }) {
  return (
    <div className="rounded-2xl border border-[#2d2a26] bg-[#161513] p-4 ink-wash">
      <div className="text-[10px] uppercase tracking-widest text-[#5a5650]">{label}</div>
      <div className="mt-1 text-2xl font-bold" style={{ color: accent }}>{value}</div>
    </div>
  );
}
