import { COURSE_CHECKPOINTS } from "@/lib/course-track";
import { CourseCheckpointCard } from "@/components/course/CourseCheckpointCard";
import { CoursePlayerDashboard } from "@/components/learning/CoursePlayerDashboard";
import { EnglishSpeakerGuide } from "@/components/learning/EnglishSpeakerGuide";
import { getFirstModule } from "@/data/japanese/modules";
import { CASUAL_CONVERSATION_TRACK } from "@/data/content";

export default function CoursePage() {
  const firstModule = getFirstModule();
  const totalHours = COURSE_CHECKPOINTS.reduce(
    (sum, checkpoint) => sum + checkpoint.estimatedHours,
    0,
  );
  const conversationTurns = CASUAL_CONVERSATION_TRACK.reduce(
    (sum, lesson) => sum + lesson.dialogue.length,
    0,
  );

  return (
    <main className="min-h-screen bg-[#07080d] text-white">
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-cyan-400/10 via-purple-400/5 to-transparent p-8 shadow-2xl shadow-black/30">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">
            Japanese Master Course
          </p>
          <h1 className="mt-5 max-w-4xl text-4xl font-black tracking-tight md:text-6xl">
            Absolute Beginner to JLPT N2 + BJT 420+ Interactive Course Track
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-300">
            Every checkpoint is now a clickable learning workspace. No dead
            roadmap cards, no decorative-only lesson plans, and no empty monthly
            milestones. The final target is JLPT N2 + BJT J2 (420+), built from
            a 12-checkpoint path through N5, slang/Kansai recognition, N4, N3,
            business Japanese, and N2.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`/course/play/${firstModule.id}`}
              className="rounded-2xl bg-white px-6 py-4 text-sm font-black uppercase tracking-[0.18em] text-zinc-950 transition hover:bg-cyan-100"
            >
              Play guided course
            </a>
            <a
              href="#monthly-checkpoints"
              className="rounded-2xl border border-white/15 bg-white/[0.04] px-6 py-4 text-sm font-bold text-white transition hover:border-cyan-300/45"
            >
              Open checkpoints
            </a>
            <a
              href="/course/placement"
              className="rounded-2xl border border-emerald-200/30 bg-emerald-200/[0.08] px-6 py-4 text-sm font-bold text-emerald-100 transition hover:border-emerald-200/60"
            >
              Take placement
            </a>
            <a
              href="/course/tasks"
              className="rounded-2xl border border-purple-200/30 bg-purple-200/[0.08] px-6 py-4 text-sm font-bold text-purple-100 transition hover:border-purple-200/60"
            >
              Task list
            </a>
            <a
              href="#friendly-conversation-track"
              className="rounded-2xl border border-emerald-200/30 bg-emerald-200/[0.08] px-6 py-4 text-sm font-bold text-emerald-100 transition hover:border-emerald-200/60"
            >
              Friendly conversation
            </a>
            <a
              href="/course/coach"
              className="rounded-2xl border border-amber-200/30 bg-amber-200/[0.08] px-6 py-4 text-sm font-bold text-amber-100 transition hover:border-amber-200/60"
            >
              English-speaker guide
            </a>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-black/30 p-5">
              <p className="text-sm text-zinc-500">Total Checkpoints</p>
              <p className="mt-2 text-3xl font-black">
                {COURSE_CHECKPOINTS.length}
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-black/30 p-5">
              <p className="text-sm text-zinc-500">Estimated Study Hours</p>
              <p className="mt-2 text-3xl font-black">{totalHours}+</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-black/30 p-5">
              <p className="text-sm text-zinc-500">Target</p>
              <p className="mt-2 text-3xl font-black">N2 · BJT 420+</p>
            </div>
          </div>
        </div>

        <CoursePlayerDashboard />

        <section
          id="friendly-conversation-track"
          className="mt-10 rounded-[2rem] border border-emerald-300/20 bg-emerald-300/[0.055] p-6 shadow-2xl shadow-black/25 md:p-8"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-200">
                New Parallel Lane
              </p>
              <h2 className="mt-3 text-3xl font-black md:text-5xl">
                Casual and friendly real conversation
              </h2>
              <p className="mt-4 text-sm leading-7 text-emerald-50/80">
                The textbook track now has a matching normal-speech track:
                classmate chat, cafe ordering, invitations, texting, group
                talk, advice, disagreement, coworker small talk, networking,
                and full friend/work-social roleplays. It is written for
                English speakers who need the social move, register choice, and
                reusable phrase, not only the grammar rule.
              </p>
            </div>
            <a
              href="#monthly-checkpoints"
              className="w-fit rounded-2xl bg-emerald-100 px-6 py-4 text-sm font-black uppercase tracking-[0.18em] text-zinc-950 transition hover:bg-white"
            >
              Open checkpoint labs
            </a>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-4">
            <div className="rounded-3xl border border-white/10 bg-black/30 p-5">
              <p className="text-sm text-emerald-100/60">Conversation lessons</p>
              <p className="mt-2 text-3xl font-black">
                {CASUAL_CONVERSATION_TRACK.length}
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-black/30 p-5">
              <p className="text-sm text-emerald-100/60">Dialogue turns</p>
              <p className="mt-2 text-3xl font-black">{conversationTurns}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-black/30 p-5">
              <p className="text-sm text-emerald-100/60">Monthly labs</p>
              <p className="mt-2 text-3xl font-black">
                {COURSE_CHECKPOINTS.length}
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-black/30 p-5">
              <p className="text-sm text-emerald-100/60">Focus</p>
              <p className="mt-2 text-3xl font-black">Real speech</p>
            </div>
          </div>
        </section>

        <div className="mt-10">
          <EnglishSpeakerGuide compact />
        </div>

        <section id="monthly-checkpoints" className="mt-14 scroll-mt-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-purple-300">
                Course Track
              </p>
              <h2 className="mt-3 text-3xl font-black">Monthly Checkpoints</h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-zinc-400">
              Click any checkpoint to open its complete lessons, drills, reading,
              listening, business content, and study guide.
            </p>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {COURSE_CHECKPOINTS.map((checkpoint) => (
              <CourseCheckpointCard
                key={checkpoint.id}
                checkpoint={checkpoint}
              />
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
