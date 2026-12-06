import Link from "next/link";
import { notFound } from "next/navigation";
import {
  COURSE_CHECKPOINTS,
  type CourseMaterial,
  getCheckpointById,
} from "@/lib/course-track";
import { CourseMaterialRenderer } from "@/components/course/CourseMaterialRenderer";
import { learningModules, stageMeta } from "@/data/japanese/modules";

type Props = {
  params: Promise<{
    checkpointId: string;
  }>;
};

export function generateStaticParams() {
  return COURSE_CHECKPOINTS.map((checkpoint) => ({
    checkpointId: checkpoint.id,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { checkpointId } = await params;
  const checkpoint = getCheckpointById(checkpointId);
  if (!checkpoint) {
    return {
      title: "Checkpoint Not Found",
    };
  }
  return {
    title: `${checkpoint.title} | Japanese Course`,
    description: checkpoint.subtitle,
  };
}

export default async function CheckpointPage({ params }: Props) {
  const { checkpointId } = await params;
  const checkpoint = getCheckpointById(checkpointId);
  if (!checkpoint) {
    notFound();
  }

  const firstMaterialHref = materialHref(checkpoint.materials[0]);
  const guidedModules = learningModules.filter((module) =>
    module.checkpointHref?.startsWith(checkpoint.route),
  );
  const firstGuidedModule = guidedModules[0];

  return (
    <main className="min-h-screen bg-[#07080d] text-white">
      <section className="mx-auto max-w-7xl px-6 py-10">
        <Link
          href="/course"
          className="inline-flex rounded-full border border-white/10 px-4 py-2 text-sm text-zinc-300 transition hover:border-cyan-300/40 hover:text-cyan-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
        >
          ← Back to course track
        </Link>

        <header className="mt-8 rounded-[2rem] border border-white/10 bg-gradient-to-br from-cyan-400/10 via-purple-400/5 to-transparent p-8 shadow-2xl shadow-black/30">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">
            Month {checkpoint.month} Checkpoint
          </p>
          <h1 className="mt-5 max-w-5xl text-4xl font-black tracking-tight md:text-6xl">
            {checkpoint.title}
          </h1>
          <p className="mt-4 text-xl text-zinc-300">{checkpoint.subtitle}</p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-black/30 p-5">
              <p className="text-sm text-zinc-500">Target</p>
              <p className="mt-2 text-2xl font-black">{checkpoint.levelTarget}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-black/30 p-5">
              <p className="text-sm text-zinc-500">Estimated Hours</p>
              <p className="mt-2 text-2xl font-black">
                {checkpoint.estimatedHours}
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-black/30 p-5">
              <p className="text-sm text-zinc-500">Material Blocks</p>
              <p className="mt-2 text-2xl font-black">
                {checkpoint.materials.length}
              </p>
            </div>
          </div>
          <div className="mt-8 rounded-3xl border border-cyan-300/20 bg-cyan-300/5 p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-200">
              Immersion Promise
            </p>
            <p className="mt-3 leading-7 text-zinc-200">
              {checkpoint.immersionPromise}
            </p>
          </div>
        </header>

        <section className="mt-8 rounded-[2rem] border border-white/10 bg-white/[0.03] p-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">
                Start Now
              </p>
              <h2 className="mt-3 text-2xl font-black">Open a Material Block</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              {firstGuidedModule && (
                <Link
                  href={`/course/play/${firstGuidedModule.id}`}
                  className="w-fit rounded-full bg-white px-4 py-2 text-sm font-bold text-black transition hover:bg-cyan-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                >
                  Play guided module
                </Link>
              )}
              <Link
                href={firstMaterialHref}
                className="w-fit rounded-full bg-cyan-300 px-4 py-2 text-sm font-bold text-black transition hover:bg-cyan-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                Start first lesson
              </Link>
            </div>
          </div>
          {guidedModules.length > 0 && (
            <div className="mt-5 rounded-3xl border border-cyan-300/20 bg-cyan-300/[0.05] p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-200">
                Guided Player Modules
              </p>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {guidedModules.map((module) => (
                  <Link
                    key={module.id}
                    href={`/course/play/${module.id}`}
                    className="group rounded-2xl border border-white/10 bg-black/25 p-4 transition hover:-translate-y-0.5 hover:border-cyan-300/40 hover:bg-cyan-300/[0.06] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-cyan-300">
                          {stageMeta[module.stage].shortLabel} - {module.skill}
                        </p>
                        <h3 className="mt-2 font-bold text-white">
                          {module.title}
                        </h3>
                      </div>
                      <span className="rounded-full border border-white/10 px-2 py-0.5 text-[10px] text-zinc-400 transition group-hover:border-cyan-300/40 group-hover:text-cyan-100">
                        Play
                      </span>
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs leading-5 text-zinc-400">
                      {module.coachFocus}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
          <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {checkpoint.materials.map((material) => (
              <Link
                key={material.id}
                href={materialHref(material)}
                className="group rounded-2xl border border-white/10 bg-black/25 p-4 transition hover:-translate-y-0.5 hover:border-cyan-300/40 hover:bg-cyan-300/[0.06] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-cyan-300">
                      {material.kind}
                    </p>
                    <h3 className="mt-2 font-bold text-white">{material.title}</h3>
                  </div>
                  <span className="rounded-full border border-white/10 px-2 py-0.5 text-[10px] text-zinc-400 transition group-hover:border-cyan-300/40 group-hover:text-cyan-100">
                    Open
                  </span>
                </div>
                <p className="mt-2 line-clamp-2 text-xs leading-5 text-zinc-400">
                  {material.description}
                </p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-2xl font-black">Learning Goals</h2>
            <ul className="mt-5 space-y-3">
              {checkpoint.goals.map((goal) => (
                <li key={goal}>
                  <Link
                    href={resolveMaterialHref(goal, checkpoint.materials)}
                    className="group flex gap-3 rounded-2xl border border-transparent p-2 text-zinc-300 transition hover:border-cyan-300/30 hover:bg-cyan-300/[0.05] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                  >
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-cyan-300" />
                    <span className="flex-1">{goal}</span>
                    <span className="text-xs text-cyan-200 opacity-0 transition group-hover:opacity-100">
                      Open
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-2xl font-black">Can-Do Outcomes</h2>
            <ul className="mt-5 space-y-3">
              {checkpoint.canDo.map((item) => (
                <li key={item}>
                  <Link
                    href={resolveMaterialHref(item, checkpoint.materials)}
                    className="group flex gap-3 rounded-2xl border border-transparent p-2 text-zinc-300 transition hover:border-purple-300/30 hover:bg-purple-300/[0.05] focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300"
                  >
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-purple-300" />
                    <span className="flex-1">{item}</span>
                    <span className="text-xs text-purple-200 opacity-0 transition group-hover:opacity-100">
                      Open
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-10 rounded-[2rem] border border-white/10 bg-white/[0.03] p-6">
          <h2 className="text-2xl font-black">Weekly Study Guide</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {checkpoint.weeklyPlan.map((week) => (
              <div
                key={week.week}
                className="rounded-3xl border border-white/10 bg-black/25 p-5"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
                  {week.week}
                </p>
                <h3 className="mt-3 text-lg font-bold text-white">
                  {week.title}
                </h3>
                <ul className="mt-4 space-y-2 text-sm leading-6 text-zinc-300">
                  {week.tasks.map((task) => (
                    <li key={task}>
                      <Link
                        href={resolveMaterialHref(task, checkpoint.materials)}
                        className="group flex items-start gap-2 rounded-xl border border-white/5 bg-white/[0.02] px-3 py-2 transition hover:border-cyan-300/30 hover:bg-cyan-300/[0.05] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300/80" />
                        <span className="flex-1">{task}</span>
                        <span className="shrink-0 text-[10px] font-semibold uppercase tracking-widest text-cyan-200 opacity-0 transition group-hover:opacity-100">
                          Start
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="full-materials" className="mt-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-purple-300">
              Full Materials
            </p>
            <h2 className="mt-3 text-3xl font-black">Checkpoint Workspace</h2>
            <p className="mt-3 max-w-3xl leading-7 text-zinc-400">
              These are not static roadmap entries. Each block expands into real
              lessons, vocabulary, drills, readings, listening prompts, charts,
              or keigo/business materials.
            </p>
          </div>
          <div className="mt-8 space-y-6">
            {checkpoint.materials.map((material) => (
              <CourseMaterialRenderer
                key={material.id}
                material={material}
              />
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}

function materialHref(material?: CourseMaterial) {
  return material ? `#${material.id}` : "#full-materials";
}

function resolveMaterialHref(text: string, materials: CourseMaterial[]) {
  const value = text.toLowerCase();
  const find = (...needles: string[]) =>
    materials.find((material) => {
      const haystack = `${material.id} ${material.kind} ${material.title} ${material.description}`.toLowerCase();
      return needles.some((needle) => haystack.includes(needle));
    });

  if (matches(value, ["hiragana", "katakana", "kana", "self-introduction", "self-introduce"])) {
    return materialHref(find("kana"));
  }
  if (matches(value, ["particle", "particles", "は", "が", "を", "に", "で"])) {
    return materialHref(find("particle"));
  }
  if (matches(value, ["kanji", "recognise", "recognize"])) {
    return materialHref(find("kanji"));
  }
  if (matches(value, ["vocab", "word", "words", "verb", "adjective", "loanword", "meeting", "email", "phone", "document", "finance", "number"])) {
    return materialHref(find("vocab", "business-vocab"));
  }
  if (matches(value, ["grammar", "plain form", "condition", "potential", "passive", "causative", "study ～", "study ~", "form", "sentence"])) {
    return materialHref(find("lesson", "grammar"));
  }
  if (matches(value, ["reading", "read ", "passage", "summarize"])) {
    return materialHref(find("reading"));
  }
  if (matches(value, ["listening", "audio", "transcript", "dialogue"])) {
    return materialHref(find("listening"));
  }
  if (matches(value, ["keigo", "honorific", "humble", "polite"])) {
    return materialHref(find("keigo"));
  }
  if (matches(value, ["chart", "graph", "trend", "data", "percentage"])) {
    return materialHref(find("chart"));
  }

  return materialHref(materials[0]);
}

function matches(text: string, terms: string[]) {
  return terms.some((term) => text.includes(term));
}
