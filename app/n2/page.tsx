import { prisma } from "@/lib/prisma";
import { LessonHeader } from "@/components/LessonHeader";
import Link from "next/link";

export const dynamic = 'force-dynamic';

/**
 * N2 page — upper-intermediate / pre-BJT.
 * Since we don't yet have N2-specific content data files (those would be a future expansion),
 * this page shows the N2 study plan, links to existing resources, and allows importing N2 cards.
 */
export default async function N2Page() {
  const n2Cards = await prisma.card.count({ where: { level: "N2" } });
  const bjtCards = await prisma.card.count({ where: { level: { startsWith: "BJT" } } });
  const totalReviews = await prisma.review.count();

  return (
    <div className="space-y-8">
      <LessonHeader
        title="N2 — Upper Intermediate"
        ja="N2 上級前期"
        jaReading="エヌニ じょうきゅうぜんき"
        accent="shu"
        level="N2"
        description="Handle adult Japanese: articles, commentary, workplace language, abstract topics, and near-natural listening. Target: 7,000–9,000 active words, 1,000–1,200+ kanji, pass JLPT N2 mocks."
      />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Stat label="N2 cards" value={n2Cards} accent="#e0463a" />
        <Stat label="BJT cards" value={bjtCards} accent="#f5c453" />
        <Stat label="Total reviews" value={totalReviews} accent="#4a6fa5" />
        <Stat label="Target vocab" value="9,000" accent="#6b8e5a" />
      </div>

      {/* N2 Grammar categories */}
      <section className="rounded-3xl border border-[#2d2a26] bg-[#161513] p-6 sm:p-8 ink-wash space-y-5">
        <div className="flex items-center gap-3">
          <div className="h-6 w-1 rounded-full bg-[#e0463a]" />
          <h2 className="text-lg font-semibold text-[#f5f0e6]">N2 Grammar Categories</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <GrammarCategory
            title="Formal Written"
            ja="書き言葉"
            patterns={["において", "に関して", "に対して", "に伴って", "にしたがって", "につれて", "をめぐって", "に基づいて", "にわたって", "に限って"]}
          />
          <GrammarCategory
            title="Evaluation / Judgment"
            ja="評価・判断"
            patterns={["わけにはいかない", "ものだ", "ものではない", "ものの", "とは限らない", "に違いない", "かねない", "得る/得ない"]}
          />
          <GrammarCategory
            title="Contrast / Concession"
            ja="対比・譲歩"
            patterns={["とはいえ", "ものの", "ながら", "にもかかわらず", "反面", "一方で", "どころか"]}
          />
          <GrammarCategory
            title="Time / Process"
            ja="時間・過程"
            patterns={["次第", "途端に", "最中に", "うちに", "以来", "に先立って", "にあたって", "たびに"]}
          />
          <GrammarCategory
            title="Business Keigo"
            ja="ビジネス敬語"
            patterns={["させていただく", "いただけますでしょうか", "いただければ幸いです", "につきまして", "の件", "次第ご連絡", "承知いたしました", "恐れ入りますが"]}
          />
          <GrammarCategory
            title="Degree / Extent"
            ja="程度・範囲"
            patterns={["に限らず", "をはじめ", "を問わず", "にかけて", "にわたって", "を通じて", "に応じて"]}
          />
        </div>
      </section>

      {/* N2 Vocabulary domains */}
      <section className="rounded-3xl border border-[#2d2a26] bg-[#161513] p-6 sm:p-8 ink-wash space-y-5">
        <div className="flex items-center gap-3">
          <div className="h-6 w-1 rounded-full bg-[#a87bff]" />
          <h2 className="text-lg font-semibold text-[#f5f0e6]">N2 Vocabulary Domains</h2>
        </div>
        <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {[
            { domain: "Work", ja: "仕事", examples: "業務, 勤務, 担当, 提出, 確認, 報告" },
            { domain: "Society", ja: "社会", examples: "制度, 問題, 影響, 原因, 結果, 改善" },
            { domain: "Economy", ja: "経済", examples: "価格, 需要, 供給, 消費, 景気, 収入" },
            { domain: "Technology", ja: "技術", examples: "開発, 機能, 設定, 画面, 情報, 処理" },
            { domain: "Opinion", ja: "意見", examples: "賛成, 反対, 主張, 根拠, 具体的, 一方" },
            { domain: "Environment", ja: "環境", examples: "温暖化, 排出, 再生, 資源, 汚染" },
            { domain: "Education", ja: "教育", examples: "入学, 卒業, 研究, 論文, 学位" },
            { domain: "Health", ja: "健康", examples: "症状, 治療, 予防, 検査, 診断" },
          ].map(d => (
            <div key={d.domain} className="rounded-xl border border-[#2d2a26] bg-[#0c0b0a] p-3">
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-semibold text-[#f5f0e6]">{d.domain}</span>
                <span className="text-[10px] text-[#c9a96e] jp">{d.ja}</span>
              </div>
              <p className="mt-1 text-[10px] text-[#5a5650]">{d.examples}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Study plan */}
      <section className="rounded-3xl border border-[#2d2a26] bg-[#161513] p-6 sm:p-8 ink-wash space-y-5">
        <div className="flex items-center gap-3">
          <div className="h-6 w-1 rounded-full bg-[#f5c453]" />
          <h2 className="text-lg font-semibold text-[#f5f0e6]">N2 Daily Study Plan</h2>
        </div>
        <div className="space-y-2">
          {[
            { task: "Anki vocab/kanji", mins: 30, color: "#a87bff" },
            { task: "Grammar (Shin Kanzen / Bunpro)", mins: 35, color: "#ffb8c5" },
            { task: "Reading (articles, essays)", mins: 40, color: "#5a6cff" },
            { task: "Listening (podcasts, news)", mins: 40, color: "#7ad3a3" },
            { task: "Shadowing / speaking", mins: 20, color: "#f5c453" },
            { task: "Writing (opinions, emails)", mins: 20, color: "#e0463a" },
            { task: "Review mistakes", mins: 15, color: "#c9a96e" },
          ].map(t => (
            <div key={t.task} className="flex items-center gap-3">
              <div className="w-1 h-4 rounded-full" style={{ background: t.color }} />
              <span className="flex-1 text-sm text-[#f5f0e6]">{t.task}</span>
              <span className="mono text-xs text-[#5a5650]">{t.mins} min</span>
            </div>
          ))}
          <div className="mt-3 pt-3 border-t border-[#2d2a26] flex items-center justify-between">
            <span className="text-sm font-semibold text-[#f5f0e6]">Total</span>
            <span className="mono text-sm font-bold text-[#c9a96e]">3h 20min</span>
          </div>
        </div>
      </section>

      {/* Actions */}
      <div className="flex flex-wrap gap-3">
        <Link
          href="/review"
          className="rounded-xl bg-[#c84a3e] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#d4533e] transition-colors"
        >
          Review due cards →
        </Link>
        <Link
          href="/import"
          className="rounded-xl border border-[#2d2a26] bg-[#201e1b] px-5 py-2.5 text-sm font-semibold text-[#f5f0e6] hover:border-[#3a3632] transition-colors"
        >
          Import N2 vocabulary →
        </Link>
        <Link
          href="/bjt/listening"
          className="rounded-xl border border-[#2d2a26] bg-[#201e1b] px-5 py-2.5 text-sm font-semibold text-[#f5f0e6] hover:border-[#3a3632] transition-colors"
        >
          BJT Listening practice →
        </Link>
      </div>
    </div>
  );
}

function Stat({ label, value, accent }: { label: string; value: number | string; accent: string }) {
  return (
    <div className="rounded-2xl border border-[#2d2a26] bg-[#161513] p-4 ink-wash">
      <div className="text-[10px] uppercase tracking-widest text-[#5a5650]">{label}</div>
      <div className="mt-1 text-2xl font-bold" style={{ color: accent }}>{value}</div>
    </div>
  );
}

function GrammarCategory({ title, ja, patterns }: { title: string; ja: string; patterns: string[] }) {
  return (
    <div className="rounded-xl border border-[#2d2a26] bg-[#0c0b0a] p-4 space-y-2">
      <div className="flex items-baseline justify-between">
        <span className="text-sm font-semibold text-[#f5f0e6]">{title}</span>
        <span className="text-[10px] text-[#c9a96e] jp">{ja}</span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {patterns.map(p => (
          <span key={p} className="rounded-md bg-[#201e1b] border border-[#2d2a26] px-2 py-0.5 text-[11px] text-[#9e9a90]">
            {p}
          </span>
        ))}
      </div>
    </div>
  );
}
