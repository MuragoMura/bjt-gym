import { prisma } from "@/lib/prisma";
import { LessonHeader } from "@/components/LessonHeader";
import { KanaTabs } from "@/components/KanaTabs";

export const dynamic = 'force-dynamic';

export default async function KanaPage() {
  const items = await prisma.kanaItem.findMany({
    orderBy: [{ script: "asc" }, { groupName: "asc" }],
    take: 400,
  });

  const lite = items.map(i => ({
    id: i.id,
    script: i.script,
    kana: i.kana,
    romaji: i.romaji,
    mastery: i.mastery,
    groupName: i.groupName,
    exampleWord: i.exampleWord,
  }));

  const hira = lite.filter(i => i.script === "HIRAGANA");
  const kata = lite.filter(i => i.script === "KATAKANA");
  const avgMastery = (set: typeof lite) =>
    set.length === 0 ? 0 : Math.round(set.reduce((s, i) => s + i.mastery, 0) / set.length);

  return (
    <div className="space-y-8">
      <LessonHeader
        title="Kana Foundation"
        ja="仮名・基礎"
        jaReading="かな きそ"
        accent="shu"
        level="Foundation"
        description="Hiragana and katakana — the two phonetic alphabets you must read instantly. Quiz tracks mastery per character; Reference is searchable."
      />

      {/* Mastery snapshot */}
      <div className="grid grid-cols-3 gap-3">
        <Card label="Hiragana mastery" value={`${avgMastery(hira)}%`} sub={`${hira.length} chars`} accent="#c84a3e" />
        <Card label="Katakana mastery" value={`${avgMastery(kata)}%`} sub={`${kata.length} chars`} accent="#4a6fa5" />
        <Card
          label="Total"
          value={`${avgMastery(lite)}%`}
          sub={`${lite.filter(i => i.mastery >= 70).length} mastered`}
          accent="#6b8e5a"
        />
      </div>

      <KanaTabs items={lite} />
    </div>
  );
}

function Card({ label, value, sub, accent }: { label: string; value: string; sub: string; accent: string }) {
  return (
    <div className="rounded-2xl border border-[#2d2a26] bg-[#161513] p-4 ink-wash">
      <div className="text-[10px] uppercase tracking-widest text-[#5a5650]">{label}</div>
      <div className="mt-1 text-2xl font-bold" style={{ color: accent }}>{value}</div>
      <div className="text-[10px] text-[#5a5650] mt-1">{sub}</div>
    </div>
  );
}
