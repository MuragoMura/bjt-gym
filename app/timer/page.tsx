import { TimerBoard } from "@/components/TimerBoard";
import { prisma } from "@/lib/prisma";
import { Furigana } from "@/components/Furigana";

export const dynamic = 'force-dynamic';

export default async function TimerPage() {
  const blocks = await prisma.timerBlock.findMany({ orderBy: { createdAt: "asc" } });

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="h-8 w-1 rounded-full bg-[#4a6fa5]" />
          <div>
            <h1 className="text-display text-[#f5f0e6]">Timer kanban</h1>
            <p className="text-xs text-[#5a5650] tracking-wider">
              <Furigana ja="タイマー看板" reading="タイマー かんばん" rubyClass="text-[8px] text-[#5a5650]/60" />
            </p>
          </div>
        </div>
        <p className="mt-2 text-sm text-[#9e9a90]">Statuses persist through <code className="rounded bg-[#201e1b] px-1.5 py-0.5 text-xs text-[#c9a96e]">/api/timer</code>.</p>
      </div>
      <TimerBoard initialBlocks={blocks} />
    </div>
  );
}
