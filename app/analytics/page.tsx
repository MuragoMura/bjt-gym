import { prisma } from "@/lib/prisma";
import { LessonHeader } from "@/components/LessonHeader";

export const dynamic = 'force-dynamic';

export default async function AnalyticsPage() {
  const [sessions, reviewsByMode, phases, cards, recentReviews] = await Promise.all([
    prisma.studySession.findMany({ orderBy: { startedAt: "desc" }, take: 100 }),
    prisma.review.groupBy({
      by: ["mode"],
      _count: { mode: true },
      _sum: { responseMs: true },
    }),
    prisma.phaseProgress.findMany(),
    prisma.card.findMany({ select: { mastery: true, type: true } }),
    prisma.review.findMany({
      orderBy: { createdAt: "desc" },
      take: 1000,
      select: { correct: true, createdAt: true },
    }),
  ]);

  const totalHours = phases.reduce((s, p) => s + p.hoursLogged, 0);
  const totalReviews = reviewsByMode.reduce((s, r) => s + r._count.mode, 0);
  const totalSessions = await prisma.studySession.count();

  // --- mastery distribution buckets ---
  const buckets = [
    { label: "0-20", min: 0, max: 20, count: 0, color: "#2d2a26" },
    { label: "21-40", min: 21, max: 40, count: 0, color: "#c84a3e" },
    { label: "41-60", min: 41, max: 60, count: 0, color: "#c9a96e" },
    { label: "61-80", min: 61, max: 80, count: 0, color: "#4a6fa5" },
    { label: "81-100", min: 81, max: 100, count: 0, color: "#6b8e5a" },
  ];
  for (const c of cards) {
    const b = buckets.find(b => c.mastery >= b.min && c.mastery <= b.max);
    if (b) b.count += 1;
  }
  const maxBucket = Math.max(...buckets.map(b => b.count), 1);

  // --- reviews by day for last 30 days ---
  const now = Date.now();
  const dayBuckets: { day: string; correct: number; wrong: number; total: number }[] = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date(now - i * 86_400_000);
    const key = `${d.getMonth() + 1}/${d.getDate()}`;
    dayBuckets.push({ day: key, correct: 0, wrong: 0, total: 0 });
  }
  const startDay = new Date(now - 30 * 86_400_000).getTime();
  for (const r of recentReviews) {
    if (r.createdAt.getTime() < startDay) continue;
    const ageDays = Math.floor((now - r.createdAt.getTime()) / 86_400_000);
    const idx = 29 - ageDays;
    if (idx < 0 || idx >= dayBuckets.length) continue;
    dayBuckets[idx].total += 1;
    if (r.correct) dayBuckets[idx].correct += 1;
    else dayBuckets[idx].wrong += 1;
  }
  const maxDay = Math.max(...dayBuckets.map(d => d.total), 1);

  // --- accuracy trend ---
  const overallAcc =
    totalReviews > 0
      ? Math.round(
          (reviewsByMode.reduce((s, r) => s + r._count.mode, 0) === 0
            ? 0
            : (recentReviews.filter(r => r.correct).length / Math.max(1, recentReviews.length)) * 100),
        )
      : 0;

  const maxModeCount = Math.max(...reviewsByMode.map(r => r._count.mode), 1);

  return (
    <div className="space-y-8">
      <LessonHeader
        title="Analytics"
        ja="分析"
        jaReading="ぶんせき"
        accent="kon"
        description="Study hours, session history, review accuracy, and mastery distribution — all derived from local Prisma tables."
      />

      {/* top KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Stat label="Total hours" value={`${totalHours.toFixed(1)}h`} accent="#c9a96e" />
        <Stat label="Sessions" value={totalSessions} accent="#4a6fa5" />
        <Stat label="Reviews" value={totalReviews} accent="#6b8e5a" />
        <Stat label="Accuracy (1000)" value={`${overallAcc}%`} accent="#c84a3e" sub="recent rolling" />
      </div>

      {/* daily reviews bar chart */}
      <section className="rounded-3xl border border-[#2d2a26] bg-[#161513] p-6 sm:p-8 ink-wash">
        <div className="flex items-center gap-2 mb-4">
          <div className="h-5 w-1 rounded-full bg-[#4a6fa5]" />
          <h2 className="text-lg font-semibold text-[#f5f0e6]">Reviews — last 30 days</h2>
        </div>
        <div className="flex items-end gap-1 h-40">
          {dayBuckets.map((d, i) => {
            const hCorrect = (d.correct / maxDay) * 100;
            const hWrong = (d.wrong / maxDay) * 100;
            const showLabel = i % 5 === 0 || i === dayBuckets.length - 1;
            return (
              <div key={i} className="flex-1 flex flex-col items-center justify-end gap-1" title={`${d.day}: ${d.correct}✓ / ${d.wrong}✗`}>
                <div className="w-full flex flex-col-reverse gap-0.5">
                  {d.correct > 0 && <div className="w-full bg-[#6b8e5a] rounded-sm" style={{ height: `${hCorrect}%`, minHeight: 2 }} />}
                  {d.wrong > 0 && <div className="w-full bg-[#c84a3e] rounded-sm" style={{ height: `${hWrong}%`, minHeight: 2 }} />}
                </div>
                {showLabel && <span className="text-[9px] text-[#5a5650]">{d.day}</span>}
              </div>
            );
          })}
        </div>
        <div className="mt-3 flex items-center gap-4 text-xs text-[#5a5650]">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-sm bg-[#6b8e5a]" /> Correct
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-sm bg-[#c84a3e]" /> Wrong
          </span>
        </div>
      </section>

      {/* mastery distribution */}
      <section className="rounded-3xl border border-[#2d2a26] bg-[#161513] p-6 sm:p-8 ink-wash">
        <div className="flex items-center gap-2 mb-4">
          <div className="h-5 w-1 rounded-full bg-[#6b8e5a]" />
          <h2 className="text-lg font-semibold text-[#f5f0e6]">Card mastery distribution</h2>
          <span className="text-xs text-[#5a5650]">{cards.length} cards</span>
        </div>
        <div className="space-y-3">
          {buckets.map(b => {
            const pct = (b.count / maxBucket) * 100;
            return (
              <div key={b.label}>
                <div className="flex items-center justify-between mb-1 text-xs">
                  <span className="text-[#9e9a90]">{b.label}%</span>
                  <span className="text-[#f5f0e6] font-bold">{b.count}</span>
                </div>
                <div className="h-3 rounded-full bg-[#201e1b] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${pct}%`, background: b.color }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* reviews by mode */}
      <section className="rounded-3xl border border-[#2d2a26] bg-[#161513] p-6 sm:p-8 ink-wash">
        <div className="flex items-center gap-2 mb-4">
          <div className="h-5 w-1 rounded-full bg-[#c84a3e]" />
          <h2 className="text-lg font-semibold text-[#f5f0e6]">Reviews by mode</h2>
        </div>
        {reviewsByMode.length === 0 ? (
          <p className="text-sm text-[#5a5650]">No reviews yet.</p>
        ) : (
          <div className="space-y-3">
            {reviewsByMode
              .sort((a, b) => b._count.mode - a._count.mode)
              .map(r => {
                const pct = (r._count.mode / maxModeCount) * 100;
                return (
                  <div key={r.mode}>
                    <div className="flex items-center justify-between mb-1 text-sm">
                      <span className="text-[#9e9a90]">{r.mode}</span>
                      <span className="text-[#f5f0e6] font-bold">{r._count.mode}</span>
                    </div>
                    <div className="h-2 rounded-full bg-[#201e1b] overflow-hidden">
                      <div className="h-full rounded-full bg-[#4a6fa5] transition-all" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
          </div>
        )}
      </section>

      {/* hours per phase */}
      <section className="rounded-3xl border border-[#2d2a26] bg-[#161513] p-6 sm:p-8 ink-wash">
        <div className="flex items-center gap-2 mb-4">
          <div className="h-5 w-1 rounded-full bg-[#c9a96e]" />
          <h2 className="text-lg font-semibold text-[#f5f0e6]">Hours logged per phase</h2>
        </div>
        {(() => {
          const withHours = phases.filter(p => p.hoursLogged > 0).sort((a, b) => b.hoursLogged - a.hoursLogged);
          const maxHours = Math.max(...withHours.map(p => p.hoursLogged), 1);
          if (withHours.length === 0) {
            return <p className="text-sm text-[#5a5650]">No hours tracked yet. Complete drills to accumulate.</p>;
          }
          return (
            <div className="space-y-3">
              {withHours.map(p => {
                const pct = (p.hoursLogged / maxHours) * 100;
                return (
                  <div key={p.phase}>
                    <div className="flex items-center justify-between mb-1 text-sm">
                      <span className="text-[#9e9a90]">{p.phase}</span>
                      <span className="text-[#f5f0e6] font-bold">{p.hoursLogged.toFixed(1)}h</span>
                    </div>
                    <div className="h-2 rounded-full bg-[#201e1b] overflow-hidden">
                      <div className="h-full rounded-full bg-[#c9a96e] transition-all" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })()}
      </section>

      {/* recent sessions */}
      <section className="rounded-3xl border border-[#2d2a26] bg-[#161513] p-6 sm:p-8 ink-wash">
        <div className="flex items-center gap-2 mb-4">
          <div className="h-5 w-1 rounded-full bg-[#4a6fa5]" />
          <h2 className="text-lg font-semibold text-[#f5f0e6]">Session history</h2>
          <span className="text-xs text-[#5a5650]">last {sessions.length}</span>
        </div>
        {sessions.length === 0 ? (
          <p className="text-sm text-[#5a5650]">Complete a drill to see sessions here.</p>
        ) : (
          <div className="space-y-2 max-h-[400px] overflow-y-auto">
            {sessions.map(s => {
              const acc = s.totalQuestions > 0 ? Math.round((s.correctQuestions / s.totalQuestions) * 100) : 0;
              return (
                <div
                  key={s.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#2d2a26] bg-[#201e1b] px-4 py-3"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-[#f5f0e6] font-medium truncate">{s.category}</p>
                    <p className="text-[10px] text-[#5a5650]">
                      {s.mode} · {s.startedAt.toISOString().slice(0, 19)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-[#9e9a90]">{s.correctQuestions}/{s.totalQuestions}</span>
                    <span
                      className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                        acc >= 75
                          ? "bg-[#6b8e5a]/15 text-[#8fb87c]"
                          : acc >= 50
                          ? "bg-[#c9a96e]/15 text-[#d4b87a]"
                          : "bg-[#c84a3e]/15 text-[#e07060]"
                      }`}
                    >
                      {acc}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

function Stat({ label, value, accent, sub }: { label: string; value: number | string; accent: string; sub?: string }) {
  return (
    <div className="rounded-2xl border border-[#2d2a26] bg-[#161513] p-4 ink-wash">
      <div className="text-[10px] uppercase tracking-widest text-[#5a5650]">{label}</div>
      <div className="mt-1 text-2xl font-bold" style={{ color: accent }}>{value}</div>
      {sub && <div className="text-[10px] text-[#5a5650]">{sub}</div>}
    </div>
  );
}
