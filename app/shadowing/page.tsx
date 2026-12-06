import { prisma } from "@/lib/prisma";
import { ShadowingList } from "@/components/ShadowingList";

export const dynamic = 'force-dynamic';

export default async function ShadowingPage() {
  const lines = await prisma.shadowingLine.findMany({
    orderBy: { sortOrder: "asc" },
    include: { audioPrompt: true },
  });

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="h-8 w-1 rounded-full bg-[#6b8e5a]" />
          <div>
            <h1 className="text-display text-[#f5f0e6]">Shadowing lines</h1>
            <p className="text-xs text-[#5a5650] tracking-wider">シャドーイング</p>
          </div>
        </div>
        <p className="mt-2 text-sm text-[#9e9a90]">Chunk markers are JSON indices for breath pauses (demo).</p>
      </div>
      <ShadowingList lines={lines} />
    </div>
  );
}
