import { ReviewSession } from "@/components/ReviewSession";
import { prisma } from "@/lib/prisma";
import { Furigana } from "@/components/Furigana";

export const dynamic = 'force-dynamic';

export default async function ReviewPage() {
  const cards = await prisma.card.findMany({
    where: { nextReviewAt: { lte: new Date() } },
    orderBy: { nextReviewAt: "asc" },
    take: 60,
    select: {
      id: true,
      type: true,
      front: true,
      back: true,
      reading: true,
      english: true,
      example: true,
    },
  });

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="h-8 w-1 rounded-full bg-[#6b8e5a]" />
          <div>
            <h1 className="text-display text-[#f5f0e6]">Review queue</h1>
            <p className="text-xs text-[#5a5650] tracking-wider">
              <Furigana ja="復習キュー" reading="ふくしゅう キュー" rubyClass="text-[8px] text-[#5a5650]/60" />
            </p>
          </div>
        </div>
        <p className="mt-2 text-sm text-[#9e9a90]">
          SRS-lite: respects <code className="rounded bg-[#201e1b] px-1.5 py-0.5 text-xs text-[#c9a96e]">nextReviewAt</code> from seeded cards.
        </p>
      </div>
      <ReviewSession cards={cards} />
    </div>
  );
}
