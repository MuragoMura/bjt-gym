import Link from "next/link";
import { LessonHeader } from "@/components/LessonHeader";
import { prisma } from "@/lib/prisma";

export const dynamic = 'force-dynamic';

export default async function BjtReadingPage() {
  // N2_BJT-level passages are the BJT Part III-style reading prompts
  const passages = await prisma.readingLesson.findMany({
    where: { level: "N2_BJT" },
    orderBy: { createdAt: "asc" },
  });

  return (
    <div className="space-y-8">
      <LessonHeader
        title="BJT Part III — Reading"
        ja="読解"
        jaReading="どっかい"
        accent="matcha"
        level="Part III"
        description="Business-context reading passages — quarterly reports, client emails, internal memos. Each opens a detail page with the full passage, vocabulary hints, and multiple-choice comprehension questions."
      />

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <Stat label="Passages" value={passages.length} accent="#6b8e5a" />
        <Stat
          label="Total questions"
          value={passages.reduce((s, p) => {
            try {
              const qs = JSON.parse(p.questions);
              return s + (Array.isArray(qs) ? qs.length : 0);
            } catch {
              return s;
            }
          }, 0)}
          accent="#c9a96e"
        />
        <Stat
          label="Avg length"
          value={passages.length === 0 ? 0 : Math.round(passages.reduce((s, p) => s + p.bodyJa.length, 0) / passages.length)}
          accent="#4a6fa5"
        />
      </div>

      {passages.length === 0 ? (
        <div className="rounded-3xl border border-[#2d2a26] bg-[#161513] p-12 text-center ink-wash">
          <p className="text-[#9e9a90]">
            No BJT reading passages seeded. Run{" "}
            <code className="rounded bg-[#201e1b] px-1.5 py-0.5 text-xs text-[#c9a96e]">npm run db:seed</code>.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {passages.map(p => {
            let questions: unknown[] = [];
            try {
              const parsed = JSON.parse(p.questions);
              if (Array.isArray(parsed)) questions = parsed;
            } catch {}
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
                    <p className="mt-2 text-xs text-[#9e9a90] line-clamp-3">
                      {p.bodyJa.slice(0, 160)}…
                    </p>
                  </div>
                  <span className="rounded-full border border-[#6b8e5a]/30 bg-[#6b8e5a]/10 px-2 py-0.5 text-[10px] font-bold text-[#8fb87c] shrink-0">
                    {questions.length} Q
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between text-[10px] text-[#5a5650]">
                  <span>~{p.bodyJa.length} chars</span>
                  <span className="text-[#c9a96e]">Open →</span>
                </div>
              </Link>
            );
          })}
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
