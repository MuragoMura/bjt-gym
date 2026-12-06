import { CardList } from "@/components/CardList";
import { prisma } from "@/lib/prisma";
import { Furigana } from "@/components/Furigana";

export const dynamic = 'force-dynamic';

export default async function BridgePage() {
  const cards = await prisma.card.findMany({
    where: {
      OR: [{ level: { startsWith: "N4" } }, { level: { startsWith: "N3" } }, { phase: "N4_TO_N3_BRIDGE" }],
    },
    orderBy: { mastery: "asc" },
    take: 220,
  });

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="h-8 w-1 rounded-full bg-[#c9a96e]" />
          <div>
            <h1 className="text-display text-[#f5f0e6]">N4 → N3 bridge</h1>
            <p className="text-xs text-[#5a5650] tracking-wider">
              <Furigana ja="橋渡し" reading="はしわたし" rubyClass="text-[8px] text-[#5a5650]/60" />
            </p>
          </div>
        </div>
        <p className="mt-2 text-sm text-[#9e9a90]">Combines N4/N3 tagged rows plus explicit bridge phase cards.</p>
      </div>
      <CardList cards={cards} />
    </div>
  );
}
