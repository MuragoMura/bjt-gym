import { ReadinessBar } from "@/components/ReadinessBar";
import { Furigana } from "@/components/Furigana";
import { computeReadinessSnapshot } from "@/lib/readiness";
import { prisma } from "@/lib/prisma";
import { PHASE_ORDER, CoursePhase } from "@/lib/domain";
import { PHASE_PRIMARY_HREF } from "@/lib/phaseRoutes";
import { refreshPhaseReadinessScores } from "@/lib/phaseSync";
import Link from "next/link";

export const dynamic = 'force-dynamic';

const PHASE_LABEL: Record<CoursePhase, string> = {
  BEGINNER_DIAGNOSTIC: "Diagnostic",
  KANA_BOOTCAMP: "Kana Bootcamp",
  SURVIVAL_A1: "Survival A1",
  JLPT_N5_VOCAB: "N5 Vocabulary",
  JLPT_N5_GRAMMAR: "N5 Grammar",
  JLPT_N5_LISTENING_READING: "N5 Listen / Read",
  JLPT_N4_VOCAB: "N4 Vocabulary",
  JLPT_N4_GRAMMAR: "N4 Grammar",
  JLPT_N4_LISTENING_READING: "N4 Listen / Read",
  N4_TO_N3_BRIDGE: "N4 → N3 Bridge",
  JLPT_N3_VOCAB: "N3 Vocabulary",
  JLPT_N3_GRAMMAR: "N3 Grammar",
  JLPT_N3_LISTENING_READING: "N3 Listen / Read",
  BUSINESS_FOUNDATION: "Business Foundation",
  KEIGO_DIRECTION: "Keigo Direction",
  JLPT_N2_VOCAB: "N2 Vocabulary & Reading",
  JLPT_N2_GRAMMAR: "N2 Grammar",
  JLPT_N2_LISTENING_READING: "N2 Listening + Mocks",
  BJT_400_TRAINING: "BJT 420+ Training",
  BUSINESS_OUTPUT: "Business Output",
  SPRINT_1000_HOURS: "1,000-Hour Sprint",
};

const quickLinks = [
  { href: "/course", label: "Course Track", ja: "コース", reading: "コース", desc: "Structured 18-phase roadmap", color: "kon" },
  { href: "/review", label: "Card Review", ja: "復習", reading: "ふくしゅう", desc: "SRS due cards", color: "matcha" },
  { href: "/diagnostic", label: "Diagnostic", ja: "診断", reading: "しんだん", desc: "Placement test", color: "matcha" },
  { href: "/kana", label: "Kana", ja: "仮名", reading: "かな", desc: "Hiragana / katakana quiz", color: "shu" },
  { href: "/particles", label: "Particles", ja: "助詞", reading: "じょし", desc: "60+ cloze drills", color: "kon" },
  { href: "/keigo", label: "Keigo", ja: "敬語", reading: "けいご", desc: "Honorifics direction", color: "shu" },
  { href: "/charts", label: "Charts", ja: "図表", reading: "ずひょう", desc: "BJT Part II", color: "kon" },
  { href: "/bjt/listening", label: "BJT Listening", ja: "聴解", reading: "ちょうかい", desc: "Part I MCQ", color: "shu" },
  { href: "/pitch", label: "Pitch Coach", ja: "プレゼン", reading: "プレゼンテーション", desc: "Founder pitch", color: "kin" },
];

const colorMap: Record<string, { border: string; bg: string; text: string; glow: string }> = {
  kon: { border: "border-[#5a6cff]/30", bg: "bg-[#5a6cff]/10", text: "text-[#8aa0ff]", glow: "shadow-[#5a6cff]/10" },
  shu: { border: "border-[#e0463a]/30", bg: "bg-[#e0463a]/10", text: "text-[#ff7a5c]", glow: "shadow-[#e0463a]/10" },
  matcha: { border: "border-[#7ad3a3]/30", bg: "bg-[#7ad3a3]/10", text: "text-[#a8e8c4]", glow: "shadow-[#7ad3a3]/10" },
  kin: { border: "border-[#f5c453]/30", bg: "bg-[#f5c453]/10", text: "text-[#f5d68a]", glow: "shadow-[#f5c453]/10" },
};

export default async function HomePage() {
  await refreshPhaseReadinessScores(prisma);
  const [snap, phases, recentSessions] = await Promise.all([
    computeReadinessSnapshot(prisma),
    prisma.phaseProgress.findMany(),
    prisma.studySession.findMany({ orderBy: { startedAt: "desc" }, take: 5 }),
  ]);

  const sortedPhases = PHASE_ORDER
    .map(p => phases.find(row => row.phase === p))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  // Current phase: first unlocked phase with readiness < 80, or first incomplete
  const currentPhase =
    sortedPhases.find(p => p.unlocked && p.readinessScore < 80 && !p.completedAt) ??
    sortedPhases.find(p => p.unlocked && !p.completedAt) ??
    sortedPhases[0];

  const totalHours = phases.reduce((s, p) => s + p.hoursLogged, 0);
  const completedPhases = phases.filter(p => p.completedAt !== null).length;

  const recent = recentSessions.map(s => ({
    id: s.id,
    mode: s.mode,
    category: s.category,
    total: s.totalQuestions,
    correct: s.correctQuestions,
    when: s.startedAt,
  }));

  return (
    <div className="space-y-12">
      {/* Hero */}
      <section className="glass-strong relative overflow-hidden p-8 sm:p-12 tilt">
        <div className="relative z-10 max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#f5c453]/20 bg-[#f5c453]/5 px-3 py-1 text-xs font-medium text-[#f5c453]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#f5c453] animate-pulse" />
            <span className="mono uppercase tracking-widest">BJT Gym · localhost workspace</span>
          </div>
          <h1 className="text-hero text-[#f4f1ea]">
            Train speed, keigo, charts, and reading
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/50 leading-relaxed">
            Navigation mirrors official BJT sections plus foundational drills. SQLite only; no
            accounts; OpenAI optional for pitch practice.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/course" className="btn btn-primary btn-press inline-flex items-center gap-2 text-sm">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" />
              </svg>
              Open course track
            </Link>
            <Link href="/diagnostic" className="btn btn-ghost btn-press inline-flex items-center gap-2 text-sm">
              Run diagnostic
            </Link>
          </div>
        </div>

        {/* Hanko seal */}
        <div className="absolute top-8 right-8 hidden sm:block">
          <div className="hanko jp">
            <Furigana ja="道" reading="みち" rubyClass="text-[5px] text-white/70" />
          </div>
        </div>

        <div className="pointer-events-none absolute right-6 top-1/2 hidden -translate-y-1/2 sm:block">
          <p className="vertical-text jp text-[10px] font-bold tracking-[0.3em] text-white/5">
            <Furigana ja="日本語ビジネス能力試験" reading="にほんごビジネスのうりょくしけん" rubyClass="text-[6px] text-white/10" />
          </p>
        </div>

        {/* Mt. Fuji silhouette */}
        <div className="fuji-silhouette hidden sm:block" />

        <div className="kanji-watermark jp text-[18vw] -right-8 -top-8 leading-none">
          <Furigana ja="道" reading="みち" rubyClass="text-[2vw] text-white/10" />
        </div>
      </section>

      {/* Current phase + stats row */}
      <div className="grid gap-6 lg:grid-cols-3">
        {currentPhase && (
          <div className="lg:col-span-2 rounded-3xl border border-[#c84a3e]/30 bg-[#161513] p-6 sm:p-8 ink-wash space-y-4">
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-[#c84a3e]/15 border border-[#c84a3e]/30 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-[#e07060]">
                Current phase
              </span>
              {currentPhase.completedAt && (
                <span className="rounded-full bg-[#6b8e5a]/15 border border-[#6b8e5a]/30 px-2.5 py-1 text-[10px] font-bold text-[#8fb87c]">
                  Completed
                </span>
              )}
            </div>
            <h2 className="text-2xl font-bold text-[#f5f0e6]">
              {PHASE_LABEL[currentPhase.phase as CoursePhase] ?? currentPhase.phase}
            </h2>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#9e9a90]">Readiness</span>
                <span className="font-bold text-[#f5f0e6]">{Math.round(currentPhase.readinessScore)}%</span>
              </div>
              <div className="h-2 rounded-full bg-[#201e1b] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#c84a3e] transition-all"
                  style={{ width: `${currentPhase.readinessScore}%` }}
                />
              </div>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#5a5650]">Hours logged: {currentPhase.hoursLogged.toFixed(1)}h</span>
              <Link
                href={PHASE_PRIMARY_HREF[currentPhase.phase as CoursePhase] ?? "/course"}
                className="rounded-lg bg-[#c84a3e] px-4 py-2 text-xs font-semibold text-white hover:bg-[#d4533e]"
              >
                Continue phase →
              </Link>
            </div>
          </div>
        )}

        <div className="space-y-3">
          <StatCard label="Total hours" value={`${totalHours.toFixed(1)}h`} accent="#c9a96e" sub="across all phases" />
          <StatCard label="Phases complete" value={`${completedPhases} / ${PHASE_ORDER.length}`} accent="#6b8e5a" />
          <StatCard label="Sessions" value={String(recent.length)} accent="#4a6fa5" sub="last 5 shown below" />
        </div>
      </div>

      {/* Readiness + quick routes */}
      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <section className="space-y-5">
          <div className="flex items-baseline gap-3.5">
            <div className="w-1.5 h-5 rounded-sm" style={{ background: "#e0463a", boxShadow: "0 0 14px #e0463a" }} />
            <div>
              <h2 className="jp text-2xl tracking-widest text-[#f4f1ea]">
                <Furigana ja="準備状況" reading="じゅんびじょうきょう" rubyClass="text-[12px] text-white/40" />
              </h2>
              <p className="mono text-xs uppercase tracking-widest text-white/25 mt-1">Readiness snapshot</p>
            </div>
          </div>
          <div className="glass p-6 sm:p-8 space-y-6">
            <ReadinessBar label="Kana foundation" score={snap.kana} sublabel="Weighted hiragana / katakana + speed" />
            <ReadinessBar label="JLPT N5 core" score={snap.n5} />
            <ReadinessBar label="JLPT N4 bridge" score={snap.n4} />
            <ReadinessBar label="JLPT N3 core" score={snap.n3} />
            <ReadinessBar label="BJT aggregate" score={snap.bjt} />
            <ReadinessBar label="Conversation stack" score={snap.conversation} sublabel={`Debt focus: ${snap.debtSummary}`} />
          </div>

          {/* Recent sessions */}
          <div className="glass p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="h-5 w-1 rounded-full bg-[#c9a96e]" />
                <h3 className="text-sm font-semibold text-[#f4f1ea] uppercase tracking-widest">Recent sessions</h3>
              </div>
              <Link href="/analytics" className="text-xs text-[#c9a96e] hover:text-[#d4b87a]">
                View all →
              </Link>
            </div>
            {recent.length === 0 ? (
              <p className="text-sm text-white/30">
                No sessions yet. Start a drill — your history appears here.
              </p>
            ) : (
              <ul className="space-y-2">
                {recent.map(s => {
                  const acc = s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0;
                  return (
                    <li
                      key={s.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-white/5 bg-white/[0.03] px-4 py-2.5"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-sm text-[#f4f1ea] font-medium truncate">{s.category}</p>
                        <p className="text-[10px] text-white/30">
                          {s.mode} · {new Date(s.when).toLocaleString()}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 rounded-md px-2 py-0.5 text-[10px] font-bold ${
                          acc >= 75
                            ? "bg-[#6b8e5a]/15 text-[#8fb87c]"
                            : acc >= 50
                            ? "bg-[#c9a96e]/15 text-[#d4b87a]"
                            : "bg-[#c84a3e]/15 text-[#e07060]"
                        }`}
                      >
                        {s.correct}/{s.total} · {acc}%
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </section>

        <section className="space-y-5">
          <div className="flex items-baseline gap-3.5">
            <div className="w-1.5 h-5 rounded-sm" style={{ background: "#f5c453", boxShadow: "0 0 14px #f5c453" }} />
            <div>
              <h2 className="jp text-2xl tracking-widest text-[#f4f1ea]">
                <Furigana ja="ルート" reading="ルート" rubyClass="text-[12px] text-white/40" />
              </h2>
              <p className="mono text-xs uppercase tracking-widest text-white/25 mt-1">Quick routes</p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-3">
            {quickLinks.map(link => {
              const c = colorMap[link.color];
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`card-lift group flex items-center gap-4 rounded-2xl border ${c.border} bg-white/[0.02] p-4 hover:${c.bg} hover:shadow-lg hover:${c.glow} transition-all`}
                >
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${c.bg} ${c.text} text-sm font-bold jp`}>
                    <Furigana ja={link.ja} reading={link.reading} rubyClass="text-[6px] text-white/50" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-[#f4f1ea]">{link.label}</p>
                    <p className="text-xs text-white/25">{link.desc}</p>
                  </div>
                  <svg className="h-4 w-4 shrink-0 text-white/20 group-hover:text-[#f4f1ea] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                  </svg>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}

function StatCard({ label, value, accent, sub }: { label: string; value: string; accent: string; sub?: string }) {
  return (
    <div className="rounded-2xl border border-[#2d2a26] bg-[#161513] p-4 ink-wash">
      <div className="text-[10px] uppercase tracking-widest text-[#5a5650]">{label}</div>
      <div className="mt-1 text-2xl font-bold" style={{ color: accent }}>{value}</div>
      {sub && <div className="text-[10px] text-[#5a5650]">{sub}</div>}
    </div>
  );
}
