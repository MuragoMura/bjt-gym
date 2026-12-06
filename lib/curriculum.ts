/**
 * Complete Japanese Learning Roadmap: Absolute Beginner → JLPT N2 / BJT 420+
 *
 * This mirrors the pedagogical plan documented in the app README.
 * Used to render the Course page, checkpoints, and phase pages so the
 * data-driven UI always reflects the same structured curriculum.
 */

import { CoursePhase } from "./domain";

export type Pillar = "kana" | "vocab" | "kanji" | "grammar" | "listening" | "output";

export type PhaseSpec = {
  id: CoursePhase;
  order: number;
  phaseNumber: number; // "Phase 1", "Phase 2", etc. (0 = setup)
  title: string;
  titleJa: string;
  titleJaReading: string;
  description: string;
  /** JLPT equivalent label shown in the UI */
  level: "Setup" | "Pre-N5" | "N5" | "N4" | "N3" | "N2" | "BJT";
  /** Estimated duration */
  durationLabel: string;
  /** Pedagogical goal summary */
  goal: string;
  /** Target vocab (active words by end of phase) */
  activeVocab: number;
  /** Target kanji recognized */
  kanjiCount: number;
  /** Total hours estimate */
  estimatedHours: number;
  /** Pillars this phase heavily emphasises */
  pillars: Pillar[];
  /** Exit criteria — learner should be able to do all these */
  exitCriteria: string[];
  /** Primary route */
  href: string;
  /** Accent color for UI */
  color: string;
  /** Kanji used as visual anchor */
  kanji: string;
};

export const CURRICULUM: PhaseSpec[] = [
  {
    id: CoursePhase.BEGINNER_DIAGNOSTIC,
    order: 0,
    phaseNumber: 0,
    title: "Setup & Diagnostic",
    titleJa: "準備",
    titleJaReading: "じゅんび",
    description:
      "Install tools. Take the placement test. Establish daily study environment before the real climb begins.",
    level: "Setup",
    durationLabel: "3–7 days",
    goal: "Build your study operating system — Anki, dictionary, course selection, daily loop.",
    activeVocab: 0,
    kanjiCount: 0,
    estimatedHours: 3,
    pillars: [],
    exitCriteria: [
      "Know your starting level",
      "Have Anki or SRS tool ready",
      "Chosen main course (Genki / Minna / Irodori)",
      "Daily study block scheduled",
    ],
    href: "/diagnostic",
    color: "#7ad3a3",
    kanji: "準",
  },
  {
    id: CoursePhase.KANA_BOOTCAMP,
    order: 1,
    phaseNumber: 1,
    title: "Kana Bootcamp",
    titleJa: "仮名道場",
    titleJaReading: "かなどうじょう",
    description:
      "Master hiragana and katakana to instant recognition. Small つ, long vowels, and basic sound changes (が, ぱ, きゃ, しゅ, ちょ). Start pitch-accent awareness.",
    level: "Pre-N5",
    durationLabel: "2–4 weeks",
    goal: "Read any kana instantly — no decoding.",
    activeVocab: 50,
    kanjiCount: 0,
    estimatedHours: 15,
    pillars: ["kana"],
    exitCriteria: [
      "Read full hiragana chart in under 90 seconds",
      "Read full katakana chart in under 90 seconds",
      "Recognise small っ vs large つ in context",
      "Distinguish long vowels (おばさん vs おばあさん)",
    ],
    href: "/kana",
    color: "#c84a3e",
    kanji: "仮",
  },
  {
    id: CoursePhase.SURVIVAL_A1,
    order: 2,
    phaseNumber: 2,
    title: "Survival A1 — Pre-N5",
    titleJa: "生存会話",
    titleJaReading: "せいぞんかいわ",
    description:
      "First 500–800 words. First 100 kanji. Master basic particles (は/が/を/に/で/へ/と/も/の), です, あります/います, i/na-adjectives, counters. Can self-introduce.",
    level: "Pre-N5",
    durationLabel: "1–2 months",
    goal: "Build the Japanese operating system.",
    activeVocab: 800,
    kanjiCount: 100,
    estimatedHours: 50,
    pillars: ["vocab", "grammar", "kana"],
    exitCriteria: [
      "Self-introduce for 2 minutes",
      "Understand slow beginner audio",
      "Make simple present/past sentences",
      "Recognise 100+ kanji",
    ],
    href: "/particles",
    color: "#c84a3e",
    kanji: "生",
  },
  {
    id: CoursePhase.JLPT_N5_VOCAB,
    order: 3,
    phaseNumber: 3,
    title: "N5 Vocabulary",
    titleJa: "N5 語彙",
    titleJaReading: "エヌゴ ごい",
    description:
      "Core 800–1,000 N5 words: greetings, family, numbers, time, places, food, daily objects, directions, basic verbs and adjectives.",
    level: "N5",
    durationLabel: "4–6 weeks",
    goal: "Recognise and recall 800–1,000 N5 words in sentence contexts.",
    activeVocab: 1000,
    kanjiCount: 150,
    estimatedHours: 40,
    pillars: ["vocab", "kanji"],
    exitCriteria: [
      "Pass N5 vocab practice tests comfortably",
      "Know 800+ active words",
      "Recognise 150+ N5 kanji in common compounds",
    ],
    href: "/n5",
    color: "#a87bff",
    kanji: "語",
  },
  {
    id: CoursePhase.JLPT_N5_GRAMMAR,
    order: 4,
    phaseNumber: 4,
    title: "N5 Grammar",
    titleJa: "N5 文法",
    titleJaReading: "エヌゴ ぶんぽう",
    description:
      "25 core patterns: て-form, ～てください, ～てもいい, ～てはいけない, ～ています, ～たい, ～たことがある, ～ほうがいい, ～と思う, から/ので, より, 一番, ～つもり, ～でしょう, ～かもしれません.",
    level: "N5",
    durationLabel: "4–6 weeks",
    goal: "Own the 25 core N5 grammar patterns — read, hear, and produce them.",
    activeVocab: 1000,
    kanjiCount: 150,
    estimatedHours: 40,
    pillars: ["grammar"],
    exitCriteria: [
      "Use ～て form correctly in requests",
      "Connect clauses with から/ので",
      "Produce comparisons with より / 一番",
      "Pass N5 grammar practice tests",
    ],
    href: "/n5",
    color: "#a87bff",
    kanji: "文",
  },
  {
    id: CoursePhase.JLPT_N5_LISTENING_READING,
    order: 5,
    phaseNumber: 5,
    title: "N5 Listening + Reading",
    titleJa: "N5 聴読",
    titleJaReading: "エヌゴ ちょうどく",
    description:
      "Slow textbook audio, Tadoku level 0–1, textbook dialogues, simple diary entries. Shadow 5–10 sentences daily.",
    level: "N5",
    durationLabel: "3–4 weeks",
    goal: "Pass JLPT N5 mock in a timed setting.",
    activeVocab: 1000,
    kanjiCount: 150,
    estimatedHours: 25,
    pillars: ["listening", "vocab"],
    exitCriteria: [
      "Full N5 mock ≥ 75% pass line",
      "Understand slow daily conversations",
      "Read simple daily messages fluently",
    ],
    href: "/n5",
    color: "#a87bff",
    kanji: "聴",
  },
  {
    id: CoursePhase.JLPT_N4_VOCAB,
    order: 6,
    phaseNumber: 6,
    title: "N4 Vocabulary",
    titleJa: "N4 語彙",
    titleJaReading: "エヌヨン ごい",
    description:
      "Grow to 2,000–2,500 words. Daily life, transport, school, work basics, weather, health, shopping, directions, feelings, technology basics.",
    level: "N4",
    durationLabel: "5–6 weeks",
    goal: "Recognise and use 2,000+ words covering daily life.",
    activeVocab: 2500,
    kanjiCount: 400,
    estimatedHours: 50,
    pillars: ["vocab", "kanji"],
    exitCriteria: [
      "Know 2,000+ active words",
      "Recognise 300–400 kanji",
      "Read manga with furigana comfortably",
    ],
    href: "/n4",
    color: "#5a6cff",
    kanji: "彙",
  },
  {
    id: CoursePhase.JLPT_N4_GRAMMAR,
    order: 7,
    phaseNumber: 7,
    title: "N4 Grammar",
    titleJa: "N4 文法",
    titleJaReading: "エヌヨン ぶんぽう",
    description:
      "Plain form, ～と思う/言う, ～んです, ～そう (hearsay + appearance), ～よう, ～みたい, ～ために, ～ように, ～ことができる, ～にする/なる, ～てしまう, ～ておく, ～てみる, ～ながら, all 4 conditionals (ば/たら/なら/と), passive, causative intro, giving/receiving.",
    level: "N4",
    durationLabel: "6–8 weeks",
    goal: "Own 33 patterns including plain form, conditionals, passive/causative, giving/receiving.",
    activeVocab: 2500,
    kanjiCount: 400,
    estimatedHours: 55,
    pillars: ["grammar"],
    exitCriteria: [
      "Use all four conditionals correctly",
      "Distinguish passive vs causative patterns",
      "Use あげる/くれる/もらう with correct particles",
      "Pass N4 grammar mocks",
    ],
    href: "/n4",
    color: "#5a6cff",
    kanji: "法",
  },
  {
    id: CoursePhase.JLPT_N4_LISTENING_READING,
    order: 8,
    phaseNumber: 8,
    title: "N4 Listening + Reading",
    titleJa: "N4 聴読",
    titleJaReading: "エヌヨン ちょうどく",
    description:
      "Tadoku level 1–2, NHK-Easy-style articles, travel guides, slow natural conversations. Start listening without translating.",
    level: "N4",
    durationLabel: "4–5 weeks",
    goal: "Pass JLPT N4 mock. Hold 5-minute slow conversations.",
    activeVocab: 2500,
    kanjiCount: 400,
    estimatedHours: 35,
    pillars: ["listening", "output"],
    exitCriteria: [
      "Full N4 mock ≥ 75% pass line",
      "Read short paragraphs without translating every word",
      "Understand slow natural conversation on familiar topics",
      "Write 100–150 characters daily",
    ],
    href: "/n4",
    color: "#5a6cff",
    kanji: "読",
  },
  {
    id: CoursePhase.N4_TO_N3_BRIDGE,
    order: 9,
    phaseNumber: 9,
    title: "N4 → N3 Bridge",
    titleJa: "橋渡し",
    titleJaReading: "はしわたし",
    description:
      "Relative clauses, ～ところ, expanded passive/causative/causative-passive, compound sentences, transitive/intransitive pairs, longer narratives.",
    level: "N3",
    durationLabel: "3–4 weeks",
    goal: "Stop speaking in broken sentences. Start sounding intermediate.",
    activeVocab: 3000,
    kanjiCount: 500,
    estimatedHours: 25,
    pillars: ["grammar", "listening"],
    exitCriteria: [
      "Use relative clauses fluently",
      "Understand causative-passive sentences",
      "Read 500-char articles with minimal lookups",
    ],
    href: "/bridge",
    color: "#ffb8c5",
    kanji: "橋",
  },
  {
    id: CoursePhase.JLPT_N3_VOCAB,
    order: 10,
    phaseNumber: 10,
    title: "N3 Vocabulary",
    titleJa: "N3 語彙",
    titleJaReading: "エヌサン ごい",
    description:
      "Grow to 4,000–5,000 words. Society, education, work, health, news, environment, technology, abstract nouns, opinions, culture, customer service.",
    level: "N3",
    durationLabel: "6–8 weeks",
    goal: "Handle adult conversation topics. Read news Japanese.",
    activeVocab: 5000,
    kanjiCount: 800,
    estimatedHours: 60,
    pillars: ["vocab", "kanji"],
    exitCriteria: [
      "Know 4,000–5,000 active words",
      "Recognise 650–800 kanji",
      "Read NHK Easy News without major lookups",
    ],
    href: "/n3",
    color: "#ffb8c5",
    kanji: "語",
  },
  {
    id: CoursePhase.JLPT_N3_GRAMMAR,
    order: 11,
    phaseNumber: 11,
    title: "N3 Grammar",
    titleJa: "N3 文法",
    titleJaReading: "エヌサン ぶんぽう",
    description:
      "～ばかり/ばかりでなく, ほど, くらい, ほど～ない, ついでに, うちに, ところ, たびに, かわりに, によって, に対して, について, として, わけではない/がない, はず, べき, ～こそ, ～ざるをえない, ～わけにはいかない, honorifics/humble intro, ～っぽい, がち, 気味.",
    level: "N3",
    durationLabel: "6–8 weeks",
    goal: "Own 35+ discourse-level patterns for opinions and comparisons.",
    activeVocab: 5000,
    kanjiCount: 800,
    estimatedHours: 55,
    pillars: ["grammar"],
    exitCriteria: [
      "Use について / によって / に対して with correct particle logic",
      "Produce わけ / はず / べき with correct nuance",
      "Pass N3 grammar mocks",
    ],
    href: "/n3",
    color: "#ffb8c5",
    kanji: "文",
  },
  {
    id: CoursePhase.JLPT_N3_LISTENING_READING,
    order: 12,
    phaseNumber: 12,
    title: "N3 Listening + Reading",
    titleJa: "N3 聴読",
    titleJaReading: "エヌサン ちょうどく",
    description:
      "Tadoku level 2–4, NHK-Easy News, simple essays, YouTube commentary, product/restaurant reviews, short manga chapters. Weekly speaking practice: 2-minute daily explanations.",
    level: "N3",
    durationLabel: "5–6 weeks",
    goal: "Pass JLPT N3 mock. Hold 5-minute opinion conversations.",
    activeVocab: 5000,
    kanjiCount: 800,
    estimatedHours: 50,
    pillars: ["listening", "output"],
    exitCriteria: [
      "Full N3 mock ≥ 75% pass line",
      "Explain opinions with reasons for 5 minutes",
      "Write 200–300 characters 3–5× per week",
      "Understand near-natural conversation on familiar topics",
    ],
    href: "/n3",
    color: "#ffb8c5",
    kanji: "聴",
  },
  {
    id: CoursePhase.BUSINESS_FOUNDATION,
    order: 13,
    phaseNumber: 13,
    title: "Business Foundation",
    titleJa: "商務基礎",
    titleJaReading: "しょうむきそ",
    description:
      "弊社・御社・貴社 distinction. Meeting openers. Basic email templates (request, apology, follow-up, confirmation). Phone answering etiquette. Business vocab: 報告・連絡・相談・確認・検討.",
    level: "BJT",
    durationLabel: "4–6 weeks",
    goal: "Know the core business vocabulary and email templates.",
    activeVocab: 6000,
    kanjiCount: 900,
    estimatedHours: 40,
    pillars: ["vocab", "output"],
    exitCriteria: [
      "Write request/apology/confirmation emails from memory",
      "Distinguish 弊社 / 御社 / 貴社 correctly",
      "Use 報連相 (hou-ren-sou) vocabulary in context",
    ],
    href: "/business-response",
    color: "#f5c453",
    kanji: "商",
  },
  {
    id: CoursePhase.KEIGO_DIRECTION,
    order: 14,
    phaseNumber: 14,
    title: "Keigo Direction",
    titleJa: "敬語方向",
    titleJaReading: "けいごほうこう",
    description:
      "Full sonkeigo / kenjougo / teineigo paradigm. Uchi / soto logic. Irregular verbs: いらっしゃる・ご覧になる・おっしゃる / 伺う・拝見する・申す・いたす. Regular ～される / お～になる / お～する forms.",
    level: "BJT",
    durationLabel: "3–5 weeks",
    goal: "Choose the correct politeness form instantly in any situation.",
    activeVocab: 6500,
    kanjiCount: 950,
    estimatedHours: 30,
    pillars: ["grammar", "output"],
    exitCriteria: [
      "Convert plain → sonkeigo / kenjougo / teineigo on demand",
      "Apply uchi/soto logic consistently",
      "Recognise all 20 irregular keigo verbs",
    ],
    href: "/keigo",
    color: "#f5c453",
    kanji: "敬",
  },
  {
    id: CoursePhase.JLPT_N2_VOCAB,
    order: 15,
    phaseNumber: 15,
    title: "N2 Vocabulary & Reading",
    titleJa: "N2 語彙読解",
    titleJaReading: "エヌニ ごいどっかい",
    description:
      "7,000–9,000 words across politics, economy, education, technology, environment, law, society. Read articles, essays, commentary. Start sentence-mining from native material.",
    level: "N2",
    durationLabel: "8–12 weeks",
    goal: "Read adult Japanese — articles, commentary, workplace material.",
    activeVocab: 9000,
    kanjiCount: 1100,
    estimatedHours: 90,
    pillars: ["vocab", "kanji"],
    exitCriteria: [
      "Know 7,000–9,000 active words",
      "Recognise 1,000–1,200+ kanji",
      "Read N2-length articles with < 5% lookup rate",
    ],
    href: "/n2",
    color: "#e0463a",
    kanji: "語",
  },
  {
    id: CoursePhase.JLPT_N2_GRAMMAR,
    order: 16,
    phaseNumber: 16,
    title: "N2 Grammar",
    titleJa: "N2 文法",
    titleJaReading: "エヌニ ぶんぽう",
    description:
      "Formal written grammar (において, に関して, に伴って, にしたがって, につれて, をめぐって, に基づいて, にわたって). Evaluation / judgment (わけにはいかない, ものの, に違いない, かねない). Contrast (ながら, 反面, 一方で, どころか). Time / process (次第, 途端に, 以来, にあたって).",
    level: "N2",
    durationLabel: "8–10 weeks",
    goal: "Own 80+ N2 grammar patterns across formal/contrast/time/evaluation.",
    activeVocab: 9000,
    kanjiCount: 1100,
    estimatedHours: 70,
    pillars: ["grammar"],
    exitCriteria: [
      "Recognise all N2 patterns under time pressure",
      "Produce formal writing using において / にあたって / を通じて",
      "Pass Shin Kanzen N2 grammar drill",
    ],
    href: "/n2",
    color: "#e0463a",
    kanji: "文",
  },
  {
    id: CoursePhase.JLPT_N2_LISTENING_READING,
    order: 17,
    phaseNumber: 17,
    title: "N2 Listening + Mock Tests",
    titleJa: "N2 聴解・模試",
    titleJaReading: "エヌニ ちょうかい もし",
    description:
      "Near-natural-speed native audio. JLPT N2 mocks: 105 min language knowledge/reading + 50 min listening. Listen for でも / しかし / つまり / 実は / 結局 as answer signposts.",
    level: "N2",
    durationLabel: "6–8 weeks",
    goal: "Pass full JLPT N2 mocks repeatedly above the pass line.",
    activeVocab: 9000,
    kanjiCount: 1200,
    estimatedHours: 60,
    pillars: ["listening", "output"],
    exitCriteria: [
      "Full N2 mock ≥ pass line 3 times in a row",
      "Summarise a 2-minute news clip in Japanese",
      "Write 400–600 character opinion essay",
    ],
    href: "/n2",
    color: "#e0463a",
    kanji: "模",
  },
  {
    id: CoursePhase.BJT_400_TRAINING,
    order: 18,
    phaseNumber: 18,
    title: "BJT 420+ Training",
    titleJa: "BJT 420点以上",
    titleJaReading: "ビージェーティー よんひゃくにじゅってん いじょう",
    description:
      "Full BJT Part I (Listening, 45 min 45Q), Part II (Listening+Reading, 30 min 20Q with charts/schedules/docs), Part III (Reading, 45 min 15Q emails/notices/reports/memos). Target J2 band: 420+.",
    level: "BJT",
    durationLabel: "8–12 weeks",
    goal: "Score 420+ on full BJT simulation (J2 band).",
    activeVocab: 9000,
    kanjiCount: 1200,
    estimatedHours: 80,
    pillars: ["listening", "vocab", "output"],
    exitCriteria: [
      "BJT Part I ≥ 70% on practice sets",
      "BJT Part II (charts) ≥ 65%",
      "BJT Part III (reading) ≥ 75%",
      "Overall practice score 420+ consistently",
    ],
    href: "/bjt/listening",
    color: "#e0463a",
    kanji: "試",
  },
  {
    id: CoursePhase.BUSINESS_OUTPUT,
    order: 19,
    phaseNumber: 19,
    title: "Business Output — Email + Speaking",
    titleJa: "商務出力",
    titleJaReading: "しょうむしゅつりょく",
    description:
      "Full email templates (request, apology, follow-up, confirmation, scheduling, complaint, cancellation). Meeting language: 議題確認, 進捗報告, 補足, 持ち帰り, 次回対応. Report structure: 結論 → 理由 → 詳細 → 次の対応. Pitch coach.",
    level: "BJT",
    durationLabel: "6–8 weeks",
    goal: "Produce business Japanese on demand — emails, meetings, reports, pitches.",
    activeVocab: 10000,
    kanjiCount: 1250,
    estimatedHours: 60,
    pillars: ["output", "listening"],
    exitCriteria: [
      "Write 5 business email types without templates",
      "Summarise a meeting in 結論先出し format",
      "Deliver 90-second founder pitch in keigo",
      "Handle customer complaint roleplay",
    ],
    href: "/pitch",
    color: "#e0463a",
    kanji: "出",
  },
  {
    id: CoursePhase.SPRINT_1000_HOURS,
    order: 20,
    phaseNumber: 20,
    title: "1,000-Hour Sprint & Maintenance",
    titleJa: "千時間",
    titleJaReading: "せんじかん",
    description:
      "Adaptive endurance: daily Anki, native reading (news/novels), native listening (podcasts/YouTube), weekly mocks. Maintain N2/BJT sharpness with ~60-min daily minimum.",
    level: "BJT",
    durationLabel: "Ongoing",
    goal: "Sustain fluency. Build toward JLPT N1 if desired.",
    activeVocab: 12000,
    kanjiCount: 1500,
    estimatedHours: 1000,
    pillars: ["vocab", "kanji", "listening", "output"],
    exitCriteria: [
      "1,000+ hours logged across all phases",
      "Daily 60-min minimum habit for 12+ weeks",
      "Can function in business meetings without English crutch",
    ],
    href: "/study",
    color: "#e0463a",
    kanji: "千",
  },
];

export function phaseSpecFor(phase: CoursePhase): PhaseSpec | undefined {
  return CURRICULUM.find(p => p.id === phase);
}

/** Monthly checkpoint snapshots from the roadmap */
export const MONTHLY_CHECKPOINTS: {
  month: number;
  label: string;
  vocab: number;
  kanji: number;
  milestones: string[];
}[] = [
  { month: 1, label: "Month 1", vocab: 400, kanji: 75, milestones: ["Kana complete", "Basic particles", "Self-intro"] },
  { month: 3, label: "Month 3", vocab: 1000, kanji: 150, milestones: ["N5 grammar mostly done", "Slow listening usable", "Can self-intro"] },
  { month: 6, label: "Month 6", vocab: 2500, kanji: 400, milestones: ["N4 grammar mostly done", "Read short daily texts"] },
  { month: 12, label: "Month 12", vocab: 5000, kanji: 800, milestones: ["N3 grammar + vocab", "Understand intermediate Japanese"] },
  { month: 20, label: "Month 20", vocab: 9000, kanji: 1200, milestones: ["N2 prep", "Read articles", "Follow natural conversation"] },
  { month: 24, label: "Month 24", vocab: 10000, kanji: 1250, milestones: ["BJT 420+ prep", "Full JLPT N2 mocks passing"] },
];

/** Six pillars from the roadmap, used in the Course view header */
export const PILLARS: { key: Pillar; jp: string; en: string; color: string; desc: string }[] = [
  { key: "kana", jp: "仮名", en: "Kana", color: "#c84a3e", desc: "Instant hiragana + katakana recognition" },
  { key: "vocab", jp: "語彙", en: "Vocabulary", color: "#a87bff", desc: "Learn words in sentences, not lists" },
  { key: "kanji", jp: "漢字", en: "Kanji", color: "#5a6cff", desc: "Meaning + readings + compounds in context" },
  { key: "grammar", jp: "文法", en: "Grammar", color: "#ffb8c5", desc: "Structure, examples, production" },
  { key: "listening", jp: "聴解", en: "Listening", color: "#7ad3a3", desc: "Passive → comprehensible → intensive" },
  { key: "output", jp: "出力", en: "Output", color: "#f5c453", desc: "Speak and write daily — N5 routine → BJT pitch" },
];

/** Daily study routines from the roadmap */
export const DAILY_ROUTINES = {
  minimum: {
    label: "Minimum effective day",
    totalMin: 60,
    blocks: [
      { label: "Anki", mins: 15, pillar: "vocab" as Pillar },
      { label: "Listening", mins: 15, pillar: "listening" as Pillar },
      { label: "Reading", mins: 15, pillar: "vocab" as Pillar },
      { label: "Grammar / review", mins: 10, pillar: "grammar" as Pillar },
      { label: "Speak/write 5 sentences", mins: 5, pillar: "output" as Pillar },
    ],
  },
  normal: {
    label: "Normal serious (2 hr)",
    totalMin: 130,
    blocks: [
      { label: "Anki vocab/kanji", mins: 20, pillar: "vocab" as Pillar },
      { label: "Grammar lesson", mins: 25, pillar: "grammar" as Pillar },
      { label: "Reading", mins: 25, pillar: "vocab" as Pillar },
      { label: "Listening", mins: 25, pillar: "listening" as Pillar },
      { label: "Shadowing/speaking", mins: 15, pillar: "output" as Pillar },
      { label: "Writing", mins: 10, pillar: "output" as Pillar },
      { label: "Review mistakes", mins: 10, pillar: "grammar" as Pillar },
    ],
  },
  aggressive: {
    label: "Aggressive (3.5 hr)",
    totalMin: 240,
    blocks: [
      { label: "Anki", mins: 30, pillar: "vocab" as Pillar },
      { label: "Grammar", mins: 40, pillar: "grammar" as Pillar },
      { label: "Reading", mins: 45, pillar: "vocab" as Pillar },
      { label: "Listening", mins: 45, pillar: "listening" as Pillar },
      { label: "Shadowing/speaking", mins: 30, pillar: "output" as Pillar },
      { label: "Writing", mins: 30, pillar: "output" as Pillar },
      { label: "Exam/business drills", mins: 20, pillar: "output" as Pillar },
    ],
  },
};

/** Weekly rotation from the roadmap */
export const WEEKLY_STRUCTURE = [
  { day: "Mon", jp: "月", focus: "New grammar + vocabulary" },
  { day: "Tue", jp: "火", focus: "Reading + sentence mining" },
  { day: "Wed", jp: "水", focus: "Listening + shadowing" },
  { day: "Thu", jp: "木", focus: "Writing + speaking" },
  { day: "Fri", jp: "金", focus: "Review weak points" },
  { day: "Sat", jp: "土", focus: "Long reading + mock questions" },
  { day: "Sun", jp: "日", focus: "Review + reset Anki + free immersion" },
];

/** BJT band scale from the official test */
export const BJT_BANDS = [
  { band: "J5", from: 0, to: 199, color: "#3a4264", desc: "Limited ability" },
  { band: "J4", from: 200, to: 319, color: "#5a6cff", desc: "Some ability for limited situations" },
  { band: "J3", from: 320, to: 419, color: "#a87bff", desc: "Some degree of limited business communication" },
  { band: "J2", from: 420, to: 529, color: "#ffb8c5", desc: "Appropriate communication in limited business situations" },
  { band: "J1+", from: 530, to: 599, color: "#f5c453", desc: "Appropriate in wide business situations" },
  { band: "J1", from: 600, to: 800, color: "#e0463a", desc: "Sufficient in any business situation" },
];
