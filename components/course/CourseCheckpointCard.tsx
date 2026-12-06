import Link from "next/link";
import type { MonthlyCheckpoint } from "@/lib/course-track";

type Props = {
  checkpoint: MonthlyCheckpoint;
};

export function CourseCheckpointCard({ checkpoint }: Props) {
  const conversationMaterial = checkpoint.materials.find(
    (material) => material.kind === "conversation",
  );

  return (
    <Link
      href={checkpoint.route}
      className="group block rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-2xl shadow-black/20 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-cyan-300/[0.06] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
            Month {checkpoint.month}
          </p>
          <h3 className="mt-3 text-2xl font-bold text-white">
            {checkpoint.title}
          </h3>
          <p className="mt-2 text-sm text-zinc-400">{checkpoint.levelTarget}</p>
        </div>
        <div className="rounded-full border border-cyan-300/30 px-3 py-1 text-xs font-semibold text-cyan-200 transition group-hover:bg-cyan-300/10">
          Open
        </div>
      </div>
      <p className="mt-5 text-sm leading-6 text-zinc-300">
        {checkpoint.subtitle}
      </p>
      <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-2xl bg-black/30 p-3">
          <p className="text-zinc-500">Hours</p>
          <p className="mt-1 font-semibold text-white">
            {checkpoint.estimatedHours}
          </p>
        </div>
        <div className="rounded-2xl bg-black/30 p-3">
          <p className="text-zinc-500">Materials</p>
          <p className="mt-1 font-semibold text-white">
            {checkpoint.materials.length}
          </p>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        {conversationMaterial ? (
          <span className="rounded-full border border-emerald-300/25 bg-emerald-300/10 px-3 py-1 text-xs font-semibold text-emerald-100">
            {conversationMaterial.items.length} real conversations
          </span>
        ) : null}
        {checkpoint.materials.slice(0, 4).map((material) => (
          <span
            key={material.id}
            className="rounded-full bg-white/5 px-3 py-1 text-xs text-zinc-300"
          >
            {material.kind}
          </span>
        ))}
      </div>
    </Link>
  );
}
