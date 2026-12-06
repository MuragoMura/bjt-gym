import Link from "next/link";
import { AutoRuby } from "@/components/AutoRuby";
import {
  eightHundredHourPlan,
  englishSpeakerTips,
  highYieldRules,
} from "@/data/japanese/english-speaker-guide";

type EnglishSpeakerGuideProps = {
  compact?: boolean;
};

export function EnglishSpeakerGuide({ compact = false }: EnglishSpeakerGuideProps) {
  const tips = compact ? englishSpeakerTips.slice(0, 8) : englishSpeakerTips;

  return (
    <section className="rounded-[2rem] border border-white/10 bg-white/[0.035] p-6 shadow-2xl shadow-black/30 md:p-8">
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-200">
            English Speaker Coach Layer
          </p>
          <h2 className="mt-3 max-w-4xl text-3xl font-black tracking-tight md:text-5xl">
            800 hours of Japanese, optimized for native U.S. English speakers.
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-zinc-400">
            This layer teaches the things normal textbooks often leave implicit:
            English interference, particle role logic, tone, social direction,
            listening decisions, reading connectors, and business response frames.
          </p>
        </div>
        {compact && (
          <Link
            href="/course/coach"
            className="rounded-2xl bg-amber-200 px-5 py-3 text-center text-sm font-black uppercase tracking-[0.16em] text-zinc-950 transition hover:bg-white"
          >
            Open full guide
          </Link>
        )}
      </div>

      <div className="mt-8 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {highYieldRules.map((rule) => (
          <div
            key={rule}
            className="rounded-2xl border border-amber-200/15 bg-amber-200/[0.06] p-4 text-sm leading-6 text-amber-50"
          >
            {rule}
          </div>
        ))}
      </div>

      <div className="mt-10">
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
              800-Hour Operating Plan
            </p>
            <h3 className="mt-2 text-2xl font-black">What to do with the time</h3>
          </div>
          <p className="max-w-xl text-sm leading-6 text-zinc-500">
            Each phase has a measurable output target, not just a list of topics.
          </p>
        </div>

        <div className="mt-5 grid gap-4">
          {eightHundredHourPlan.map((phase) => (
            <div
              key={phase.id}
              className="rounded-3xl border border-white/10 bg-black/25 p-5"
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3 py-1 text-xs font-bold text-cyan-100">
                      Hours {phase.range}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-bold text-zinc-300">
                      {phase.hours} hours
                    </span>
                  </div>
                  <h4 className="mt-3 text-2xl font-black text-white">
                    {phase.title}
                  </h4>
                  <p className="mt-2 max-w-4xl text-sm leading-6 text-zinc-400">
                    {phase.outcome}
                  </p>
                </div>
                <Link
                  href={phase.checkpointHref}
                  className="shrink-0 rounded-2xl border border-white/10 px-4 py-3 text-center text-sm font-bold text-zinc-200 transition hover:border-cyan-300/40 hover:text-white"
                >
                  Open checkpoint
                </Link>
              </div>

              {!compact && (
                <div className="mt-5 grid gap-4 lg:grid-cols-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-500">
                      Daily mix
                    </p>
                    <ul className="mt-3 space-y-2 text-sm leading-6 text-zinc-300">
                      {phase.dailyMix.map((item) => (
                        <li key={item}>- {item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-500">
                      Required outputs
                    </p>
                    <ul className="mt-3 space-y-2 text-sm leading-6 text-zinc-300">
                      {phase.requiredOutputs.map((item) => (
                        <li key={item}>- {item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-500">
                      Failure modes to prevent
                    </p>
                    <ul className="mt-3 space-y-2 text-sm leading-6 text-zinc-300">
                      {phase.failureModes.map((item) => (
                        <li key={item}>- {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              <div className="mt-5 flex flex-wrap gap-2">
                {phase.moduleIds.map((moduleId) => (
                  <Link
                    key={moduleId}
                    href={`/course/play/${moduleId}`}
                    className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs font-bold text-cyan-100 transition hover:border-cyan-200 hover:bg-cyan-300/20"
                  >
                    Play {moduleId}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10">
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-purple-300">
              Non-Textbook Hints
            </p>
            <h3 className="mt-2 text-2xl font-black">
              English interference map
            </h3>
          </div>
          {compact && (
            <Link
              href="/course/coach"
              className="text-sm font-bold text-amber-200 transition hover:text-white"
            >
              See all tips
            </Link>
          )}
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {tips.map((tip) => (
            <article
              key={tip.id}
              className="rounded-3xl border border-white/10 bg-black/25 p-5"
            >
              <div className="flex flex-col justify-between gap-3 md:flex-row md:items-start">
                <div>
                  <h4 className="text-xl font-black text-white">{tip.title}</h4>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                    What textbooks usually say
                  </p>
                  <p className="mt-1 text-sm leading-6 text-zinc-400">
                    {tip.normalTextbooksSay}
                  </p>
                </div>
                <Link
                  href={`/course/play/${tip.moduleId}`}
                  className="shrink-0 rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-cyan-100 transition hover:border-cyan-300/40"
                >
                  Play
                </Link>
              </div>

              <div className="mt-4 grid gap-3">
                <div className="rounded-2xl border border-red-300/20 bg-red-400/[0.08] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-200">
                    English trap
                  </p>
                  <p className="mt-2 text-sm leading-6 text-zinc-200">
                    {tip.englishSpeakerTrap}
                  </p>
                </div>
                <div className="rounded-2xl border border-emerald-300/20 bg-emerald-300/[0.08] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200">
                    Better model
                  </p>
                  <p className="mt-2 text-sm leading-6 text-zinc-200">
                    {tip.betterMentalModel}
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <p className="text-2xl font-black leading-relaxed text-white">
                  <AutoRuby
                    text={tip.exampleJa}
                    level="ALL"
                    rubyClass="text-[10px] text-cyan-200/90"
                  />
                </p>
                <p className="mt-1 text-xs text-cyan-100/60">{tip.reading}</p>
                <p className="mt-3 text-sm font-semibold text-zinc-200">
                  {tip.exampleEn}
                </p>
              </div>

              <div className="mt-4 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <p className="text-sm leading-6 text-amber-100">{tip.drill}</p>
                <Link
                  href={tip.checkpointHref}
                  className="text-sm font-bold text-zinc-500 transition hover:text-amber-200"
                >
                  Full materials
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
