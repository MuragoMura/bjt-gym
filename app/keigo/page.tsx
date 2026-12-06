import { prisma } from "@/lib/prisma";
import { LessonHeader } from "@/components/LessonHeader";
import { KeigoDrill } from "@/components/KeigoDrill";

export const dynamic = 'force-dynamic';

export default async function KeigoPage() {
  const lessons = await prisma.keigoLesson.findMany({ orderBy: { plain: "asc" } });

  const lite = lessons.map(l => ({
    id: l.id,
    plain: l.plain,
    reading: l.reading,
    teineigo: l.teineigo,
    sonkeigo: l.sonkeigo,
    kenjougo: l.kenjougo,
    english: l.english,
    example: l.example,
    exampleEn: l.exampleEn,
    category: l.category,
  }));

  return (
    <div className="space-y-8">
      <LessonHeader
        title="Keigo Direction"
        ja="敬語練習"
        jaReading="けいご れんしゅう"
        accent="shu"
        level="Business"
        description="Convert plain-form verbs into sonkeigo (honorific), kenjougo (humble), or teineigo (polite). Choose multiple-choice or typed input — mistakes show the full conversion set plus business-context example sentences."
      />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Stat label="Conversions" value={lessons.length} accent="#c84a3e" />
        <Stat label="Irregular" value={lessons.filter(l => l.category === "irregular").length} accent="#c9a96e" />
        <Stat label="Regular" value={lessons.filter(l => l.category === "regular").length} accent="#4a6fa5" />
        <Stat label="Directions" value={3} accent="#6b8e5a" />
      </div>

      <KeigoDrill lessons={lite} />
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
