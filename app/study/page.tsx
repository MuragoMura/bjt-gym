import { SprintStudy } from "@/components/SprintStudy";
import { prisma } from "@/lib/prisma";
import { Furigana } from "@/components/Furigana";

export const dynamic = 'force-dynamic';

export default async function StudyPage() {
  const cards = await prisma.card.findMany({
    take: 40,
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      type: true,
      front: true,
      back: true,
      reading: true,
      english: true,
      example: true,
      businessContext: true,
      plainForm: true,
      sonkeigo: true,
      kenjougo: true,
      teineigo: true,
    },
  });

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="h-8 w-1 rounded-full bg-[#c84a3e]" />
          <div>
            <h1 className="text-display text-[#f5f0e6]">Vocabulary sprint</h1>
            <p className="text-xs text-[#5a5650] tracking-wider">
              <Furigana ja="語彙スプリント" reading="ごい スプリント" rubyClass="text-[8px] text-[#5a5650]/60" />
            </p>
          </div>
        </div>
        <p className="mt-2 text-sm text-[#9e9a90]">45-second cap · 30-second warning · logs reviews + session rows.</p>
      </div>
      <SprintStudy cards={cards} />
    </div>
  );
}
