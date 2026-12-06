"use client";

/**
 * Level lesson hub — used by /n5 /n4 /n3 pages.
 *
 * Tabs:
 *   • Overview  : level intro + per-section progress
 *   • Vocab     : flashcard runner over the level's vocab cards
 *   • Grammar   : grammar pattern reference + drill
 *   • Reading   : reading passages at this level
 *
 * All flashcards/drills update SRS mastery via /api/review.
 */

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { LessonRunner, type LessonQuestion } from "./LessonRunner";
import { Furigana } from "./Furigana";
import { AutoRuby } from "./AutoRuby";

type CardLite = {
  id: string;
  type: string;
  front: string;
  back: string;
  reading: string | null;
  english: string | null;
  example: string | null;
  level: string;
  mastery: number;
  tags: string;
};

type GrammarLite = {
  id: string;
  level: string;
  category: string;
  pattern: string;
  english: string;
  explanation: string;
  examples: { ja: string; reading?: string; en: string }[];
};

type ReadingLite = {
  id: string;
  title: string;
  titleEn: string;
  level: string;
  bodyJa: string;
  bodyEn: string;
  questions: { promptJa: string; promptEn: string; choices: string[]; correctIndex: number; explanationEn: string }[];
  vocabHints: { ja: string; reading: string; en: string }[];
};

type Props = {
  level: "N5" | "N4" | "N3";
  vocab: CardLite[];
  grammar: GrammarLite[];
  reading: ReadingLite[];
  description: string;
  ja: string;
  jaReading?: string;
};

const ACCENTS: Record<string, { primary: string; bg: string; pill: string }> = {
  N5: { primary: "#c84a3e", bg: "bg-[#c84a3e]/10", pill: "border-[#c84a3e]/30 bg-[#c84a3e]/10 text-[#e07060]" },
  N4: { primary: "#c9a96e", bg: "bg-[#c9a96e]/10", pill: "border-[#c9a96e]/30 bg-[#c9a96e]/10 text-[#d4b87a]" },
  N3: { primary: "#4a6fa5", bg: "bg-[#4a6fa5]/10", pill: "border-[#4a6fa5]/30 bg-[#4a6fa5]/10 text-[#7aa3d1]" },
};

export function LevelLessonHub({ level, vocab, grammar, reading, description, ja, jaReading }: Props) {
  const [tab, setTab] = useState<"overview" | "vocab" | "grammar" | "reading">("overview");
  const [themeFilter, setThemeFilter] = useState<string | null>(null);
  const [grammarCategory, setGrammarCategory] = useState<string | null>(null);
  const accent = ACCENTS[level];

  const vocabAvg = vocab.length === 0 ? 0 : Math.round(vocab.reduce((s, c) => s + c.mastery, 0) / vocab.length);
  const vocabMastered = vocab.filter(v => v.mastery >= 70).length;

  return (
    <div className="space-y-6">
      <header>
        <div className="flex items-center gap-3 mb-2">
          <div className="h-8 w-1 rounded-full" style={{ background: accent.primary }} />
          <div>
            <h1 className="text-display text-[#f5f0e6]">{level} Lessons</h1>
            <p className="text-xs text-[#5a5650] tracking-wider">
              {jaReading ? <Furigana ja={ja} reading={jaReading} rubyClass="text-[8px] text-[#5a5650]/60" /> : ja}
            </p>
          </div>
          <span className={`ml-auto rounded-full border ${accent.pill} px-2.5 py-1 text-[10px] font-bold tracking-wider`}>
            {level}
          </span>
        </div>
        <p className="max-w-3xl text-sm text-[#9e9a90] leading-relaxed">{description}</p>
      </header>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Stat label="Vocab" value={String(vocab.length)} sub={`${vocabMastered} mastered`} accent={accent.primary} onClick={() => setTab("vocab")} />
        <Stat label="Mastery" value={`${vocabAvg}%`} sub="start quiz" accent={accent.primary} onClick={() => setTab("vocab")} />
        <Stat label="Grammar" value={String(grammar.length)} sub="patterns" accent={accent.primary} onClick={() => setTab("grammar")} />
        <Stat label="Reading" value={String(reading.length)} sub="passages" accent={accent.primary} onClick={() => setTab("reading")} />
      </div>

      <div className="flex gap-2 border-b border-[#2d2a26] overflow-x-auto">
        {[
          ["overview", "Overview", "概要"],
          ["vocab", "Vocab", "語彙"],
          ["grammar", "Grammar", "文法"],
          ["reading", "Reading", "読解"],
        ].map(([key, label, sub]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key as typeof tab)}
            className={`shrink-0 px-4 py-2 text-sm font-medium transition-colors flex items-center gap-2 ${
              tab === key
                ? "text-[#f5f0e6] border-b-2"
                : "text-[#5a5650] hover:text-[#9e9a90]"
            }`}
            style={tab === key ? { borderColor: accent.primary, color: accent.primary } : {}}
          >
            {label}
            <span className="text-[10px] text-[#5a5650]">{sub}</span>
          </button>
        ))}
      </div>

      {tab === "overview" && (
        <Overview
          level={level}
          vocab={vocab}
          grammar={grammar}
          reading={reading}
          onOpenVocabTheme={(theme) => {
            setThemeFilter(theme);
            setTab("vocab");
          }}
          onOpenGrammarCategory={(category) => {
            setGrammarCategory(category);
            setTab("grammar");
          }}
        />
      )}
      {tab === "vocab" && (
        <VocabSection
          vocab={vocab}
          level={level}
          themeFilter={themeFilter}
          onClearTheme={() => setThemeFilter(null)}
        />
      )}
      {tab === "grammar" && (
        <GrammarSection
          grammar={grammar}
          level={level}
          categoryFilter={grammarCategory}
          onClearCategory={() => setGrammarCategory(null)}
        />
      )}
      {tab === "reading" && <ReadingSection reading={reading} />}
    </div>
  );
}

function Stat({
  label,
  value,
  sub,
  accent,
  onClick,
}: {
  label: string;
  value: string;
  sub: string;
  accent: string;
  onClick?: () => void;
}) {
  const content = (
    <>
      <div className="text-[10px] uppercase tracking-widest text-[#5a5650]">{label}</div>
      <div className="mt-1 text-2xl font-bold" style={{ color: accent }}>{value}</div>
      <div className="text-[10px] text-[#5a5650]">{sub}</div>
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="text-left rounded-2xl border border-[#2d2a26] bg-[#161513] p-4 ink-wash transition hover:border-[#3a3632] hover:bg-[#201e1b] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84a3e]"
      >
        {content}
      </button>
    );
  }

  return (
    <div className="rounded-2xl border border-[#2d2a26] bg-[#161513] p-4 ink-wash">
      {content}
    </div>
  );
}

function Overview({
  level,
  vocab,
  grammar,
  reading,
  onOpenVocabTheme,
  onOpenGrammarCategory,
}: {
  level: "N5" | "N4" | "N3";
  vocab: CardLite[];
  grammar: GrammarLite[];
  reading: ReadingLite[];
  onOpenVocabTheme: (theme: string) => void;
  onOpenGrammarCategory: (category: string) => void;
}) {
  // Group vocab by tag-derived theme
  const themeMap = new Map<string, number>();
  for (const v of vocab) {
    const key = vocabTheme(v);
    themeMap.set(key, (themeMap.get(key) ?? 0) + 1);
  }

  const grammarByCategory = new Map<string, number>();
  for (const g of grammar) {
    grammarByCategory.set(g.category, (grammarByCategory.get(g.category) ?? 0) + 1);
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#2d2a26] bg-[#161513] p-5 ink-wash">
          <h3 className="text-sm font-semibold text-[#f5f0e6] mb-3">Vocabulary themes</h3>
          <div className="space-y-2">
            {Array.from(themeMap.entries())
              .sort((a, b) => b[1] - a[1])
              .map(([theme, count]) => (
                <button
                  key={theme}
                  type="button"
                  onClick={() => onOpenVocabTheme(theme)}
                  className="group flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-left text-xs transition hover:bg-[#201e1b] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84a3e]"
                >
                  <span className="text-[#9e9a90] capitalize">{theme.replace(/-/g, " ")}</span>
                  <span className="text-[#5a5650] group-hover:text-[#c9a96e]">{count} · Start</span>
                </button>
              ))}
          </div>
        </div>
        <div className="rounded-2xl border border-[#2d2a26] bg-[#161513] p-5 ink-wash">
          <h3 className="text-sm font-semibold text-[#f5f0e6] mb-3">Grammar categories</h3>
          <div className="space-y-2">
            {Array.from(grammarByCategory.entries())
              .sort((a, b) => b[1] - a[1])
              .map(([cat, count]) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onOpenGrammarCategory(cat)}
                  className="group flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-left text-xs transition hover:bg-[#201e1b] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84a3e]"
                >
                  <span className="text-[#9e9a90] capitalize">{cat}</span>
                  <span className="text-[#5a5650] group-hover:text-[#c9a96e]">{count} · Open</span>
                </button>
              ))}
          </div>
        </div>
      </div>

      {reading.length > 0 && (
        <div className="rounded-2xl border border-[#2d2a26] bg-[#161513] p-5 ink-wash space-y-3">
          <h3 className="text-sm font-semibold text-[#f5f0e6]">Reading passages</h3>
          <ul className="space-y-1.5">
            {reading.map(r => (
              <li key={r.id}>
                <Link
                  href={`/reading/${r.id}`}
                  className="flex items-center justify-between rounded-lg px-2 py-1.5 text-xs text-[#9e9a90] transition hover:bg-[#201e1b] hover:text-[#f5f0e6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84a3e]"
                >
                  <span>
                    <AutoRuby text={r.title} level={level === "N5" || level === "N4" ? "ALL" : "N3"} />
                  </span>
                  <span className="text-[#5a5650]">{r.titleEn}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function VocabSection({
  vocab,
  level,
  themeFilter,
  onClearTheme,
}: {
  vocab: CardLite[];
  level: string;
  themeFilter: string | null;
  onClearTheme: () => void;
}) {
  const [running, setRunning] = useState(false);
  const [batchSize, setBatchSize] = useState(20);

  const deck = useMemo(
    () => (themeFilter ? vocab.filter((card) => vocabTheme(card) === themeFilter) : vocab),
    [vocab, themeFilter],
  );

  const questions: LessonQuestion[] = useMemo(() => {
    const sample = [...deck].sort(() => Math.random() - 0.5).slice(0, batchSize);
    return sample.map(c => {
      // Build distractors from other vocab in same level
      const distractors = vocab
        .filter(v => v.id !== c.id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map(v => v.back);
      const choices = [c.back, ...distractors].sort(() => Math.random() - 0.5);
      return {
        kind: "mcq" as const,
        id: c.id,
        cardId: c.id,
        promptJa: c.front,
        promptReading: c.reading ?? undefined,
        choices,
        correctIndex: choices.indexOf(c.back),
        explanation: c.example ?? undefined,
      };
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deck, vocab, batchSize, running]);

  if (running) {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-xs text-[#5a5650]">
            Batch · {Math.min(batchSize, deck.length)} cards{themeFilter ? ` · ${themeFilter.replace(/-/g, " ")}` : ""}
          </p>
          <button onClick={() => setRunning(false)} className="text-xs text-[#9e9a90] hover:text-[#f5f0e6]">
            ← Stop
          </button>
        </div>
        <LessonRunner
          questions={questions}
          mode="REVIEW"
          category={`${level} Vocab`}
          title={`${level} Vocab`}
          autoRubyLevel={level === "N5" || level === "N4" ? "ALL" : "N3"}
        />
      </div>
    );
  }

  // Browse view
  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-[#2d2a26] bg-[#161513] p-5 ink-wash space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-sm text-[#9e9a90]">Run a multiple-choice quiz over <strong className="text-[#f5f0e6]">{vocab.length}</strong> {level} vocab cards.</p>
        </div>
        {themeFilter && (
          <div className="flex items-center justify-between rounded-xl border border-[#c84a3e]/25 bg-[#c84a3e]/10 px-3 py-2 text-xs text-[#f0a59a]">
            <span>Filtered to {themeFilter.replace(/-/g, " ")} · {deck.length} cards</span>
            <button type="button" onClick={onClearTheme} className="font-semibold text-[#f5f0e6] hover:text-white">
              Clear
            </button>
          </div>
        )}
        <div className="flex items-center gap-2 text-xs">
          {[10, 20, 40].map(n => (
            <button
              key={n}
              type="button"
              onClick={() => setBatchSize(n)}
              className={`rounded-lg px-3 py-1.5 transition-all ${
                batchSize === n
                  ? "bg-[#c84a3e]/10 border border-[#c84a3e]/30 text-[#e07060]"
                  : "border border-[#2d2a26] bg-[#201e1b] text-[#9e9a90] hover:border-[#3a3632]"
              }`}
            >
              {n}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setRunning(true)}
            disabled={deck.length === 0}
            className="ml-auto rounded-xl bg-[#c84a3e] px-5 py-2 text-sm font-semibold text-white hover:bg-[#d4533e] disabled:opacity-50"
          >
            Start →
          </button>
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        {deck.slice(0, 30).map(c => (
          <VocabCard key={c.id} card={c} />
        ))}
      </div>
      {deck.length > 30 && (
        <p className="text-center text-xs text-[#5a5650]">
          + {vocab.length - 30} more in the deck — start the quiz to study them all.
        </p>
      )}
    </div>
  );
}

function VocabCard({ card }: { card: CardLite }) {
  const [open, setOpen] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setOpen(o => !o)}
      className="text-left rounded-xl border border-[#2d2a26] bg-[#161513] p-4 hover:border-[#3a3632] transition-colors"
    >
      <div className="flex items-baseline justify-between">
        <span className="text-base font-semibold text-[#f5f0e6]">
          {card.reading ? <Furigana ja={card.front} reading={card.reading} /> : card.front}
        </span>
        <span className="ml-3 text-[10px] text-[#5a5650]">{card.mastery}%</span>
      </div>
      <p className="mt-1 text-xs text-[#9e9a90]">{card.back}</p>
      {open && card.example && (
        <p className="mt-2 text-[11px] leading-[1.8] text-[#c9a96e]">
          <AutoRuby text={card.example} level="ALL" />
        </p>
      )}
    </button>
  );
}

function GrammarSection({
  grammar,
  categoryFilter,
  onClearCategory,
}: {
  grammar: GrammarLite[];
  level: string;
  categoryFilter: string | null;
  onClearCategory: () => void;
}) {
  const filteredGrammar = useMemo(
    () => (categoryFilter ? grammar.filter((g) => g.category === categoryFilter) : grammar),
    [grammar, categoryFilter],
  );
  const [activeId, setActiveId] = useState<string | null>(grammar[0]?.id ?? null);
  const active = filteredGrammar.find(g => g.id === activeId);

  useEffect(() => {
    if (!filteredGrammar.some((g) => g.id === activeId)) {
      setActiveId(filteredGrammar[0]?.id ?? null);
    }
  }, [activeId, filteredGrammar]);

  return (
    <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
      <div className="rounded-2xl border border-[#2d2a26] bg-[#161513] p-3 ink-wash space-y-1 max-h-[600px] overflow-y-auto">
        {categoryFilter && (
          <div className="mb-2 flex items-center justify-between rounded-lg border border-[#c84a3e]/25 bg-[#c84a3e]/10 px-3 py-2 text-[10px] text-[#f0a59a]">
            <span className="capitalize">{categoryFilter}</span>
            <button type="button" onClick={onClearCategory} className="font-semibold text-[#f5f0e6]">
              Clear
            </button>
          </div>
        )}
        {filteredGrammar.map(g => (
          <button
            key={g.id}
            type="button"
            onClick={() => setActiveId(g.id)}
            className={`w-full text-left rounded-lg px-3 py-2 transition-colors ${
              activeId === g.id ? "bg-[#c84a3e]/10 text-[#f5f0e6]" : "text-[#9e9a90] hover:bg-[#201e1b]"
            }`}
          >
            <p className="text-sm font-medium leading-[1.8]">
              <AutoRuby text={g.pattern} level="ALL" />
            </p>
            <p className="text-[10px] text-[#5a5650]">{g.english}</p>
          </button>
        ))}
      </div>

      {active && (
        <div className="rounded-2xl border border-[#2d2a26] bg-[#161513] p-6 ink-wash space-y-5">
          <div>
            <span className="rounded-md bg-[#201e1b] px-2 py-0.5 text-[10px] text-[#c9a96e] capitalize">
              {active.category}
            </span>
            <h3 className="mt-2 text-2xl font-bold text-[#f5f0e6] leading-[1.8]">
              <AutoRuby text={active.pattern} level="ALL" />
            </h3>
            <p className="text-sm text-[#9e9a90] mt-1">{active.english}</p>
          </div>
          <p className="text-sm text-[#c9c4ba] leading-relaxed">
            <AutoRuby text={active.explanation} level="ALL" />
          </p>
          <div className="space-y-2 border-t border-[#2d2a26] pt-4">
            <p className="text-[10px] uppercase tracking-widest text-[#5a5650]">Examples</p>
            {active.examples.map((ex, i) => (
              <div key={i} className="rounded-xl border border-[#2d2a26] bg-[#0c0b0a] p-3">
                <p className="text-base text-[#f5f0e6] leading-[2]">
                  {ex.reading ? <Furigana ja={ex.ja} reading={ex.reading} /> : <AutoRuby text={ex.ja} level="ALL" />}
                </p>
                <p className="mt-1 text-xs text-[#9e9a90] italic">{ex.en}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function ReadingSection({ reading }: { reading: ReadingLite[] }) {
  if (reading.length === 0) {
    return (
      <div className="rounded-2xl border border-[#2d2a26] bg-[#161513] p-6 text-sm text-[#9e9a90]">
        No reading passages at this level yet.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {reading.map(r => (
        <Link
          key={r.id}
          href={`/reading/${r.id}`}
          className="card-lift block rounded-2xl border border-[#2d2a26] bg-[#161513] p-5 ink-wash hover:border-[#3a3632] transition-all"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-base font-semibold text-[#f5f0e6]">{r.title}</h3>
              <p className="text-xs text-[#5a5650]">{r.titleEn}</p>
              <p className="mt-2 text-xs text-[#9e9a90] line-clamp-2">{r.bodyJa.slice(0, 120)}…</p>
            </div>
            <span className="rounded-full border border-[#2d2a26] bg-[#201e1b] px-2 py-0.5 text-[10px] text-[#c9a96e] shrink-0">
              {r.questions.length} Q
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}

function vocabTheme(card: CardLite) {
  let tags: string[] = [];
  try {
    tags = JSON.parse(card.tags || "[]");
  } catch {
    tags = [];
  }
  const stopTags = new Set([
    "n5",
    "n4",
    "n3",
    "noun",
    "verb",
    "i-adj",
    "na-adj",
    "adv",
    "pron",
    "interj",
    "num",
    "counter",
    "pre-noun",
  ]);
  return tags.find((tag) => !stopTags.has(tag)) ?? "general";
}
