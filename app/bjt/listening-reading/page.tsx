import { LessonHeader } from "@/components/LessonHeader";
import { ListeningLessonCard } from "@/components/ListeningLessonCard";
import { ChartLessonCard } from "@/components/ChartLessonCard";
import { loadListeningLessons } from "@/lib/bjtData";
import { prisma } from "@/lib/prisma";

export const dynamic = 'force-dynamic';

export default async function BjtListeningReadingPage() {
  const [listening, chartRows] = await Promise.all([
    loadListeningLessons("BJT_LISTENING_READING"),
    prisma.chartLesson.findMany({ orderBy: { createdAt: "asc" } }),
  ]);

  const charts = chartRows.map(r => {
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
        title="BJT Part II — Listening + Reading"
        ja="聴読解"
        jaReading="ちょうどっかい"
        accent="kon"
        level="Part II"
        description="Combined listening-and-reading items: short dialogues paired with charts or business documents. Toggle the transcript, interpret the chart, then answer the comprehension questions."
      />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Stat label="Dialogues" value={listening.length} accent="#c84a3e" />
        <Stat label="Charts" value={charts.length} accent="#4a6fa5" />
        <Stat label="Combined Q" value={listening.reduce((s, l) => s + l.questions.length, 0) + charts.reduce((s, c) => s + c.questions.length, 0)} accent="#c9a96e" />
        <Stat label="Levels" value={new Set([...listening.map(l => l.level), ...charts.map(() => "BJT")]).size} accent="#6b8e5a" />
      </div>

      {/* Listening-paired items */}
      {listening.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="h-6 w-1 rounded-full bg-[#c84a3e]" />
            <h2 className="text-lg font-semibold text-[#f5f0e6]">Listening + reading dialogues</h2>
          </div>
          <div className="space-y-6">
            {listening.map(l => (
              <ListeningLessonCard
                key={l.id}
                lesson={l}
                mode="BJT_LISTENING_READING"
                category={`BJT Listen+Read · ${l.level}`}
              />
            ))}
          </div>
        </section>
      )}

      {/* Chart prompts */}
      {charts.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="h-6 w-1 rounded-full bg-[#4a6fa5]" />
            <h2 className="text-lg font-semibold text-[#f5f0e6]">Chart reading</h2>
            <span className="text-xs text-[#5a5650]">
              Interpret data → answer Japanese MCQ
            </span>
          </div>
          <div className="space-y-6">
            {charts.map(c => (
              <ChartLessonCard key={c.id} lesson={c} />
            ))}
          </div>
        </section>
      )}

      {listening.length === 0 && charts.length === 0 && (
        <div className="rounded-3xl border border-[#2d2a26] bg-[#161513] p-12 text-center ink-wash">
          <p className="text-[#9e9a90]">
            No Part II content seeded. Run{" "}
            <code className="rounded bg-[#201e1b] px-1.5 py-0.5 text-xs text-[#c9a96e]">npm run db:seed</code>.
          </p>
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
