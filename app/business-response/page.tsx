import { prisma } from "@/lib/prisma";
import { LessonHeader } from "@/components/LessonHeader";
import { BusinessResponseDrill } from "@/components/BusinessResponseDrill";

export const dynamic = 'force-dynamic';

export default async function BusinessResponsePage() {
  const rows = await prisma.writtenResponse.findMany({ orderBy: { createdAt: "asc" } });

  const scenarios = rows.map(r => ({
    id: r.id,
    scenarioJa: r.scenarioJa,
    scenarioEn: r.scenarioEn,
    modelAnswerJa: r.modelAnswerJa,
    hints: r.hints,
    difficulty: r.difficulty,
  }));

  return (
    <div className="space-y-8">
      <LessonHeader
        title="Business Response Drills"
        ja="ビジネス応答練習"
        jaReading="ビジネス おうとう れんしゅう"
        accent="shu"
        level="Output"
        description="Read a business scenario and write your Japanese response. Self-grade 0–5, compare to the model answer, and your history is saved to BusinessSubmission for review."
      />

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <Stat label="Scenarios" value={scenarios.length} accent="#c84a3e" />
        <Stat label="With hints" value={scenarios.filter(s => s.hints).length} accent="#c9a96e" />
        <Stat label="Difficulties" value={new Set(scenarios.map(s => s.difficulty)).size} accent="#4a6fa5" />
      </div>

      <BusinessResponseDrill scenarios={scenarios} />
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
