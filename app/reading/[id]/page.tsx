import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Furigana } from "@/components/Furigana";
import { AutoRuby } from "@/components/AutoRuby";
import { ReadingLessonRunner } from "@/components/ReadingLessonRunner";

export const dynamic = 'force-dynamic';

export default async function ReadingDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const row = await prisma.readingLesson.findUnique({ where: { id } });
  if (!row) notFound();

  let questions: {
    promptJa: string;
    promptEn: string;
    choices: string[];
    correctIndex: number;
    explanationEn: string;
  }[] = [];
  let vocabHints: { ja: string; reading: string; en: string }[] = [];

  try { questions = JSON.parse(row.questions); } catch {}
  try { vocabHints = JSON.parse(row.vocabHints); } catch {}

  const accent: Record<string, string> = {
    N5: "#c84a3e",
    N4: "#c9a96e",
    N3: "#4a6fa5",
    N2_BJT: "#6b8e5a",
  };

  return (
    <div className="space-y-8">
      <div>
        <div className="mb-3">
          <Link href="/reading" className="text-xs text-[#5a5650] hover:text-[#9e9a90]">
            ← All reading passages
          </Link>
        </div>
        <div className="flex items-center gap-3 mb-2">
          <div className="h-8 w-1 rounded-full" style={{ background: accent[row.level] ?? "#4a6fa5" }} />
          <div>
            <h1 className="text-display text-[#f5f0e6]">{row.title}</h1>
            <p className="text-xs text-[#5a5650] tracking-wider">
              <Furigana ja={row.titleEn} reading={row.titleEn.toLowerCase()} rubyClass="text-[8px] text-[#5a5650]/60" />
            </p>
          </div>
          <span
            className="ml-auto rounded-full border px-2.5 py-1 text-[10px] font-bold tracking-wider"
            style={{
              borderColor: `${accent[row.level] ?? "#4a6fa5"}40`,
              background: `${accent[row.level] ?? "#4a6fa5"}15`,
              color: accent[row.level] ?? "#4a6fa5",
            }}
          >
            {row.level.replace("_", " · ")}
          </span>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
        <article className="rounded-3xl border border-[#2d2a26] bg-[#161513] p-6 sm:p-8 ink-wash space-y-5">
          <p className="text-xs font-bold uppercase tracking-widest text-[#5a5650]">Japanese</p>
          <div className="space-y-4">
            {row.bodyJa.split(/\n+/).map((para, i) => (
              <p key={i} className="text-[17px] leading-[2.2] text-[#f5f0e6] whitespace-pre-wrap">
                <AutoRuby text={para} level={row.level === "N5" || row.level === "N4" ? "ALL" : row.level === "N3" ? "N3" : "BIZ"} />
              </p>
            ))}
          </div>
          {row.bodyEn && (
            <details className="mt-6 rounded-xl border border-[#2d2a26] bg-[#201e1b] p-4">
              <summary className="cursor-pointer text-sm font-semibold text-[#c9a96e]">
                English reference
              </summary>
              <div className="mt-3 space-y-2 text-sm text-[#9e9a90] whitespace-pre-wrap">
                {row.bodyEn}
              </div>
            </details>
          )}
        </article>

        <aside className="space-y-4">
          {vocabHints.length > 0 && (
            <div className="rounded-2xl border border-[#2d2a26] bg-[#161513] p-4 ink-wash">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#5a5650] mb-3">
                Vocabulary hints
              </h3>
              <ul className="space-y-2">
                {vocabHints.map((v, i) => (
                  <li key={i} className="text-sm">
                    <span className="text-[#f5f0e6] font-semibold">
                      {v.reading ? <Furigana ja={v.ja} reading={v.reading} /> : v.ja}
                    </span>
                    <span className="text-[#9e9a90] ml-2">{v.en}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="rounded-2xl border border-[#2d2a26] bg-[#161513] p-4 ink-wash">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#5a5650] mb-2">
              Session
            </h3>
            <p className="text-xs text-[#9e9a90]">
              {questions.length} comprehension question{questions.length === 1 ? "" : "s"} below — answer
              them to log this passage toward your reading mastery.
            </p>
          </div>
        </aside>
      </div>

      <section className="rounded-3xl border border-[#2d2a26] bg-[#161513] p-6 sm:p-8 ink-wash">
        <div className="flex items-center gap-3 mb-5">
          <div className="h-6 w-1 rounded-full bg-[#6b8e5a]" />
          <h2 className="text-lg font-semibold text-[#f5f0e6]">Comprehension</h2>
          <span className="text-xs text-[#5a5650]">{questions.length} Q</span>
        </div>
        <ReadingLessonRunner
          passageId={row.id}
          title={row.title}
          level={row.level}
          questions={questions}
        />
      </section>
    </div>
  );
}
