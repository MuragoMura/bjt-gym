import { prisma } from "@/lib/prisma";
import { ParticleQuiz } from "@/components/ParticleQuiz";
import { LessonHeader } from "@/components/LessonHeader";

export const dynamic = 'force-dynamic';

export default async function ParticlesPage() {
  const drills = await prisma.particleDrill.findMany({ orderBy: { id: "asc" } });

  // Map DB rows to a shape the quiz can consume.
  const items = drills.map(d => {
    let options: string[] = [];
    try {
      options = JSON.parse(d.options || "[]");
    } catch {
      options = [];
    }
    if (!Array.isArray(options) || options.length === 0) {
      // Fallback: derive 4 options from common particles
      const pool = ["は", "が", "を", "に", "で", "へ", "と", "も", "の", "から", "まで"];
      const correct = d.correctParticle;
      const distractors = pool.filter(p => p !== correct).slice(0, 3);
      options = [correct, ...distractors].sort(() => Math.random() - 0.5);
    }
    return {
      id: d.id,
      sentence: d.sentence,
      blankedSentence: d.blankedSentence,
      correctParticle: d.correctParticle,
      explanation: d.explanation,
      english: d.english ?? "",
      category: d.category ?? "",
      difficulty: d.difficulty,
      options,
    };
  });

  const counts = {
    n5: items.filter(d => d.difficulty.startsWith("N5")).length,
    n4: items.filter(d => d.difficulty.startsWith("N4")).length,
    n3: items.filter(d => d.difficulty.startsWith("N3")).length,
    bjt: items.filter(d => d.difficulty.startsWith("BJT")).length,
  };

  return (
    <div className="space-y-8">
      <LessonHeader
        title="Particle Drills"
        ja="助詞練習"
        jaReading="じょし れんしゅう"
        accent="kon"
        level="N5 – BJT"
        description="Cloze sentences targeting Japanese particles. Pick the correct particle, then read the explanation. Sessions are scored and tracked."
      />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Stat label="N5" value={counts.n5} accent="#c84a3e" />
        <Stat label="N4" value={counts.n4} accent="#c9a96e" />
        <Stat label="N3" value={counts.n3} accent="#4a6fa5" />
        <Stat label="BJT" value={counts.bjt} accent="#6b8e5a" />
      </div>

      <ParticleQuiz items={items} />
    </div>
  );
}

function Stat({ label, value, accent }: { label: string; value: number; accent: string }) {
  return (
    <div className="rounded-2xl border border-[#2d2a26] bg-[#161513] p-4 ink-wash">
      <div className="text-[10px] uppercase tracking-widest text-[#5a5650]">{label}</div>
      <div className="mt-1 text-2xl font-bold" style={{ color: accent }}>{value}</div>
      <div className="text-[10px] text-[#5a5650]">drills</div>
    </div>
  );
}
