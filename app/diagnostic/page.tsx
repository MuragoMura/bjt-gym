import { LessonHeader } from "@/components/LessonHeader";
import { ReadinessBar } from "@/components/ReadinessBar";
import { DiagnosticRunner } from "@/components/DiagnosticRunner";
import { computeReadinessSnapshot } from "@/lib/readiness";
import { prisma } from "@/lib/prisma";

export const dynamic = 'force-dynamic';

export default async function DiagnosticPage() {
  const snap = await computeReadinessSnapshot(prisma);

  return (
    <div className="space-y-8">
      <LessonHeader
        title="Diagnostic"
        ja="診断"
        jaReading="しんだん"
        accent="matcha"
        level="Placement"
        description="Before you dive in, take a 20-question placement test. Answers flow back into phase readiness and point you at the right drills. Current readiness snapshot shown below the test."
      />

      <DiagnosticRunner />

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-[#2d2a26] bg-[#161513] p-6 sm:p-8 ink-wash space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="h-5 w-1 rounded-full bg-[#4a6fa5]" />
            <h2 className="font-semibold text-[#f5f0e6]">Current foundation readiness</h2>
          </div>
          <ReadinessBar label="Kana" score={snap.kana} />
          <ReadinessBar label="JLPT N5" score={snap.n5} />
          <ReadinessBar label="JLPT N4" score={snap.n4} />
          <ReadinessBar label="JLPT N3" score={snap.n3} />
        </div>
        <div className="rounded-3xl border border-[#2d2a26] bg-[#161513] p-6 sm:p-8 ink-wash space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="h-5 w-1 rounded-full bg-[#c84a3e]" />
            <h2 className="font-semibold text-[#f5f0e6]">Business readiness</h2>
          </div>
          <ReadinessBar label="BJT aggregate" score={snap.bjt} />
          <ReadinessBar label="Conversation" score={snap.conversation} />
          <div className="rounded-xl bg-[#201e1b] border border-[#2d2a26] p-4">
            <p className="text-xs text-[#9e9a90]">
              Debt heuristic:{" "}
              <span className="text-[#f5f0e6] font-medium">{snap.debtSummary}</span>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
