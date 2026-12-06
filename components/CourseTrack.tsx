"use client";

import { PHASE_EXTRA_HREF, PHASE_PRIMARY_HREF } from "@/lib/phaseRoutes";
import { CURRICULUM, type PhaseSpec } from "@/lib/curriculum";
import Link from "next/link";

type Phase = {
  phase: string;
  readinessScore: number;
  hoursLogged: number;
  unlocked: boolean;
  completedAt: string | null;
};

// Map spec.level to color bucket
const levelToBucket: Record<PhaseSpec["level"], "kon" | "shu" | "kin" | "matcha" | "sakura"> = {
  Setup: "matcha",
  "Pre-N5": "shu",
  N5: "kin",
  N4: "kon",
  N3: "sakura",
  N2: "shu",
  BJT: "shu",
};

const bucketStyles: Record<
  "kon" | "shu" | "kin" | "matcha" | "sakura",
  { border: string; bg: string; badge: string; bar: string; ring: string; text: string }
> = {
  kon: {
    border: "border-[#5a6cff]/25 hover:border-[#5a6cff]/55",
    bg: "bg-[#5a6cff]/[0.04] hover:bg-[#5a6cff]/[0.10]",
    badge: "bg-[#5a6cff]/15 text-[#8aa0ff]",
    bar: "bg-[#5a6cff]",
    ring: "focus-visible:ring-[#5a6cff]",
    text: "text-[#8aa0ff]",
  },
  shu: {
    border: "border-[#e0463a]/25 hover:border-[#e0463a]/55",
    bg: "bg-[#e0463a]/[0.04] hover:bg-[#e0463a]/[0.10]",
    badge: "bg-[#e0463a]/15 text-[#ff7a5c]",
    bar: "bg-[#e0463a]",
    ring: "focus-visible:ring-[#e0463a]",
    text: "text-[#ff7a5c]",
  },
  kin: {
    border: "border-[#f5c453]/25 hover:border-[#f5c453]/55",
    bg: "bg-[#f5c453]/[0.04] hover:bg-[#f5c453]/[0.10]",
    badge: "bg-[#f5c453]/15 text-[#f5d68a]",
    bar: "bg-[#f5c453]",
    ring: "focus-visible:ring-[#f5c453]",
    text: "text-[#f5d68a]",
  },
  matcha: {
    border: "border-[#7ad3a3]/25 hover:border-[#7ad3a3]/55",
    bg: "bg-[#7ad3a3]/[0.04] hover:bg-[#7ad3a3]/[0.10]",
    badge: "bg-[#7ad3a3]/15 text-[#a8e8c4]",
    bar: "bg-[#7ad3a3]",
    ring: "focus-visible:ring-[#7ad3a3]",
    text: "text-[#a8e8c4]",
  },
  sakura: {
    border: "border-[#ffb8c5]/25 hover:border-[#ffb8c5]/55",
    bg: "bg-[#ffb8c5]/[0.04] hover:bg-[#ffb8c5]/[0.10]",
    badge: "bg-[#ffb8c5]/15 text-[#ffc9d3]",
    bar: "bg-[#ffb8c5]",
    ring: "focus-visible:ring-[#ffb8c5]",
    text: "text-[#ffc9d3]",
  },
};

type Props = { phases: Phase[] };

export function CourseTrack({ phases }: Props) {
  const byId = new Map(phases.map(p => [p.phase, p]));

  // Group curriculum by level label for section headers
  const groups: { label: string; level: PhaseSpec["level"]; entries: PhaseSpec[] }[] = [];
  for (const spec of CURRICULUM) {
    const last = groups[groups.length - 1];
    if (last && last.level === spec.level) {
      last.entries.push(spec);
    } else {
      groups.push({ label: labelForLevel(spec.level), level: spec.level, entries: [spec] });
    }
  }

  return (
    <div className="space-y-10">
      {groups.map(group => {
        const bucket = levelToBucket[group.level];
        const s = bucketStyles[bucket];
        return (
          <section key={group.label} className="space-y-3">
            <div className="flex items-baseline gap-3">
              <div className={`h-5 w-1 rounded-full ${s.bar}`} />
              <div>
                <h2 className="text-sm font-bold uppercase tracking-widest text-[#f4f1ea]">
                  {group.label}
                </h2>
                <p className="text-[10px] text-white/30 mt-0.5">
                  {group.entries.length} {group.entries.length === 1 ? "phase" : "phases"}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {group.entries.map(spec => {
                const row = byId.get(spec.id);
                if (!row) return null;
                return (
                  <PhaseRow
                    key={spec.id}
                    spec={spec}
                    row={row}
                    bucket={bucket}
                    hasExtras={Boolean(PHASE_EXTRA_HREF[spec.id])}
                  />
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}

function labelForLevel(level: PhaseSpec["level"]): string {
  switch (level) {
    case "Setup":
      return "Setup — start here";
    case "Pre-N5":
      return "Pre-N5 — foundations";
    case "N5":
      return "JLPT N5 — beginner";
    case "N4":
      return "JLPT N4 — elementary";
    case "N3":
      return "JLPT N3 — intermediate";
    case "N2":
      return "JLPT N2 — upper intermediate";
    case "BJT":
      return "BJT 420+ — business Japanese";
  }
}

function PhaseRow({
  spec,
  row,
  bucket,
  hasExtras,
}: {
  spec: PhaseSpec;
  row: Phase;
  bucket: keyof typeof bucketStyles;
  hasExtras: boolean;
}) {
  const s = bucketStyles[bucket];
  const isComplete = row.completedAt !== null;
  const isUnlocked = row.unlocked;
  const score = Math.round(row.readinessScore);
  const href = PHASE_PRIMARY_HREF[spec.id] ?? "/course";
  const extras = hasExtras ? PHASE_EXTRA_HREF[spec.id] : undefined;

  const shellClass = `card-lift group relative rounded-2xl border p-5 transition-all duration-300 ${
    isComplete
      ? "border-[#7ad3a3]/30 bg-[#7ad3a3]/5"
      : isUnlocked
        ? `border-white/5 bg-white/[0.02] ${s.border} ${s.bg}`
        : "border-white/5 bg-white/[0.01] opacity-55"
  }`;

  const content = (
    <>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold jp ${
                isComplete
                  ? "bg-[#7ad3a3] text-[#06070d]"
                  : isUnlocked
                    ? `${s.bg} ${s.text} border border-white/5`
                    : "bg-white/[0.02] text-white/20 border border-white/5"
              }`}
              title={`Phase ${spec.phaseNumber}`}
            >
              {isComplete ? (
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              ) : (
                spec.kanji
              )}
            </span>

            <div className="min-w-0">
              <h3 className="font-semibold text-[#f4f1ea] text-sm sm:text-base">
                Phase {spec.phaseNumber} · {spec.title}
              </h3>
              <p className="text-[10px] text-white/30 mt-0.5 jp">
                {spec.titleJa} · {spec.titleJaReading}
              </p>
            </div>

            <span className={`rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${s.badge}`}>
              {spec.level}
            </span>
            <span className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[10px] text-white/40">
              {spec.durationLabel}
            </span>
          </div>

          <p className="mt-2.5 text-sm text-white/45 leading-relaxed">{spec.description}</p>

          {/* Target metrics */}
          <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-white/35">
            {spec.activeVocab > 0 && (
              <span className="rounded-md bg-white/[0.03] border border-white/5 px-2 py-0.5">
                <span className="text-white/55 font-semibold">{spec.activeVocab.toLocaleString()}</span> words
              </span>
            )}
            {spec.kanjiCount > 0 && (
              <span className="rounded-md bg-white/[0.03] border border-white/5 px-2 py-0.5">
                <span className="text-white/55 font-semibold">{spec.kanjiCount}</span> kanji
              </span>
            )}
            <span className="rounded-md bg-white/[0.03] border border-white/5 px-2 py-0.5">
              <span className="text-white/55 font-semibold">~{spec.estimatedHours}h</span> est.
            </span>
            {spec.pillars.length > 0 && (
              <span className="rounded-md bg-white/[0.03] border border-white/5 px-2 py-0.5 capitalize">
                {spec.pillars.join(" · ")}
              </span>
            )}
          </div>

          {isUnlocked && extras && extras.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {extras.map(x => (
                <Link
                  key={x.href}
                  href={x.href}
                  onClick={e => e.stopPropagation()}
                  className="rounded-lg border border-white/5 bg-white/[0.03] px-2.5 py-1 text-[11px] text-white/40 hover:border-[#5a6cff]/30 hover:text-[#8aa0ff] transition-colors"
                >
                  {x.label}
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="shrink-0 text-left sm:text-right">
          <p className="text-2xl font-bold text-[#f4f1ea] tabular-nums">{score}%</p>
          <p className="text-xs text-white/30 mono">
            {row.hoursLogged.toFixed(1)}h / {spec.estimatedHours}h
          </p>
          <p className="text-[10px] text-white/20 mt-0.5">
            {isComplete ? "✓ complete" : isUnlocked ? "unlocked" : "locked"}
          </p>
        </div>
      </div>

      {isUnlocked && (
        <div className="mt-4 h-1.5 rounded-full bg-white/[0.04] overflow-hidden">
          <div
            className={`h-full rounded-full ${s.bar} transition-all duration-700 ${score >= 80 ? "animate-pulse" : ""}`}
            style={{ width: `${score}%` }}
          />
        </div>
      )}

      {/* Exit criteria (always visible, compact) */}
      <details className="mt-3 group/crit">
        <summary className="cursor-pointer text-[11px] text-white/30 hover:text-white/50 transition-colors select-none">
          <span className="group-open/crit:hidden">Show exit criteria ▾</span>
          <span className="hidden group-open/crit:inline">Hide exit criteria ▴</span>
        </summary>
        <ul className="mt-2 space-y-1">
          {spec.exitCriteria.map(c => (
            <li key={c} className="flex items-start gap-2 text-[11px] text-white/50">
              <span className={`mt-1 h-1 w-1 shrink-0 rounded-full ${s.bar}`} />
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </details>
    </>
  );

  if (!isUnlocked) {
    return (
      <div className={shellClass} title="Phase locked — complete earlier phases to unlock">
        {content}
      </div>
    );
  }

  return (
    <Link
      href={href}
      onClick={e => {
        // Prevent click when user is clicking inside <details> or <a> child
        const target = e.target as HTMLElement;
        if (target.closest("summary") || target.closest("a:not([href='" + href + "'])")) {
          // Let those handle their own click
        }
      }}
      className={`block ${shellClass} ${s.ring} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06070d]`}
    >
      {content}
    </Link>
  );
}
