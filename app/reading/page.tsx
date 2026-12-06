import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { LessonHeader } from "@/components/LessonHeader";

export const dynamic = 'force-dynamic';

export default async function ReadingIndexPage() {
  const passages = await prisma.readingLesson.findMany({ orderBy: { createdAt: "asc" } });

  const byLevel = new Map<string, typeof passages>();
  for (const p of passages) {
    const list = byLevel.get(p.level) ?? [];
    list.push(p);
    byLevel.set(p.level, list);
  }

  const levelOrder = ["N5", "N4", "N3", "N2_BJT"];
  const accent: Record<string, string> = {
    N5: "#c84a3e",
    N4: "#c9a96e",
    N3: "#4a6fa5",
    N2_BJT: "#6b8e5a",
  };

  return (
    <div className="space-y-8">
      <LessonHeader
        title="Reading Comprehension"
        ja="読解"
        jaReading="どっかい"
        accent="kon"
        description="Tiered reading passages from beginner short notices to BJT business reports. Each passage has multiple-choice comprehension questions and vocabulary hints."
      />

      {levelOrder.map(level => {
        const set = byLevel.get(level) ?? [];
        if (set.length === 0) return null;
        return (
          <section key={level} className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="h-6 w-1 rounded-full" style={{ background: accent[level] }} />
              <h2 className="text-lg font-semibold text-[#f5f0e6]">{level.replace("_", " · ")}</h2>
              <span className="text-xs text-[#5a5650]">{set.length} passages</span>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {set.map(p => {
                let questions: unknown[] = [];
                try { questions = JSON.parse(p.questions); } catch {}
                return (
                  <Link
                    key={p.id}
                    href={`/reading/${p.id}`}
                    className="card-lift block rounded-2xl border border-[#2d2a26] bg-[#161513] p-5 ink-wash hover:border-[#3a3632] transition-all"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <h3 className="text-base font-semibold text-[#f5f0e6]">{p.title}</h3>
                        <p className="text-xs text-[#5a5650]">{p.titleEn}</p>
                        <p className="mt-2 text-xs text-[#9e9a90] line-clamp-2">{p.bodyJa.slice(0, 120)}…</p>
                      </div>
                      <span
                        className="rounded-full px-2 py-0.5 text-[10px] font-bold border"
                        style={{ borderColor: `${accent[level]}40`, background: `${accent[level]}15`, color: accent[level] }}
                      >
                        {questions.length} Q
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
