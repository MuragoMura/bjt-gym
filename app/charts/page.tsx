import { prisma } from "@/lib/prisma";
import { LessonHeader } from "@/components/LessonHeader";
import { ChartLessonCard } from "@/components/ChartLessonCard";

export const dynamic = 'force-dynamic';

export default async function ChartsPage() {
  const rows = await prisma.chartLesson.findMany({ orderBy: { createdAt: "asc" } });

  const lessons = rows.map(r => {
    let data: { label: string; value: number }[] = [];
    let questions: {
      promptJa: string;
      promptEn: string;
      choices: string[];
      correctIndex: number;
      explanationEn: string;
    }[] = [];
    try { data = JSON.parse(r.dataJson); } catch {}
    try { questions = JSON.parse(r.questions); } catch {}
    return {
      id: r.id,
      title: r.title,
      titleEn: r.titleEn,
      description: r.description,
      scenario: r.scenario,
      chartType: r.chartType as "bar" | "line" | "pie",
      xLabel: r.xLabel,
      yLabel: r.yLabel,
      unit: r.unit,
      data,
      questions,
    };
  });

  return (
    <div className="space-y-8">
      <LessonHeader
        title="Chart Reading"
        ja="図表読解"
        jaReading="ずひょう どっかい"
        accent="kon"
        level="BJT Part II"
        description="BJT Part II-style chart interpretation. Each prompt renders a real bar, line, or pie chart from seed data, followed by Japanese multiple-choice comprehension questions."
      />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Stat label="Total prompts" value={lessons.length} accent="#4a6fa5" />
        <Stat label="Bar charts" value={lessons.filter(l => l.chartType === "bar").length} accent="#c9a96e" />
        <Stat label="Line charts" value={lessons.filter(l => l.chartType === "line").length} accent="#6b8e5a" />
        <Stat label="Pie charts" value={lessons.filter(l => l.chartType === "pie").length} accent="#c84a3e" />
      </div>

      {lessons.length === 0 ? (
        <div className="rounded-3xl border border-[#2d2a26] bg-[#161513] p-12 text-center ink-wash">
          <p className="text-[#9e9a90]">
            No chart lessons seeded. Run <code className="rounded bg-[#201e1b] px-1.5 py-0.5 text-xs text-[#c9a96e]">npm run db:seed</code>.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {lessons.map(l => (
            <ChartLessonCard key={l.id} lesson={l} />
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
