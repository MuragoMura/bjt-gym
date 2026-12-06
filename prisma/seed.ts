/**
 * Comprehensive seed for the BJT Gym revamp.
 *
 * Pulls structured content from `data/content/` and populates:
 *   - KanaItem        : full hiragana / katakana inventory (idempotent)
 *   - Card            : N5/N4/N3 vocab + N5/N4/N3 grammar + business vocab + keigo + pitch + listening
 *   - GrammarLesson   : all N5/N4/N3 patterns
 *   - ParticleDrill   : ~60 cloze drills with options/explanation/category
 *   - KeigoLesson     : 40 sonkeigo/kenjougo conversion sets
 *   - ReadingLesson   : 12 reading passages (N5..BJT)
 *   - ListeningLesson : 10 listening prompts
 *   - ChartLesson     : 8 chart prompts
 *   - PhaseProgress   : all 18 phases initialised at 0
 *   - TimerBlock      : starter kanban blocks
 *
 * Idempotent: each section only runs when its target table is empty.
 * Re-run `npm run db:seed` after adding content to top-up safely.
 */

import { PrismaClient } from "@prisma/client";
import { allKanaData } from "../data/kanaData";
import { CardType, CoursePhase } from "../lib/domain";
import {
  N5_VOCAB,
  N5_GRAMMAR,
  N4_VOCAB,
  N4_GRAMMAR,
  N3_VOCAB,
  N3_GRAMMAR,
  BUSINESS_VOCAB,
  KEIGO_PAIRS,
  READING_PASSAGES,
  PARTICLE_DRILLS,
  LISTENING_PROMPTS,
  CHART_PROMPTS,
  ALL_CASUAL_VOCAB,
  type VocabEntry,
} from "../data/content";

const prisma = new PrismaClient();

/* ──────────────────────────────────────────────────────────────
   Kana inventory  (idempotent)
   ────────────────────────────────────────────────────────────── */
function katakanaComboSeed() {
  const combos: { script: string; kana: string; romaji: string; groupName: string }[] = [];
  const base: [string, string][] = [
    ["キャ", "kya"], ["キュ", "kyu"], ["キョ", "kyo"],
    ["シャ", "sha"], ["シュ", "shu"], ["ショ", "sho"],
    ["チャ", "cha"], ["チュ", "chu"], ["チョ", "cho"],
    ["ニャ", "nya"], ["ニュ", "nyu"], ["ニョ", "nyo"],
    ["ヒャ", "hya"], ["ヒュ", "hyu"], ["ヒョ", "hyo"],
    ["ミャ", "mya"], ["ミュ", "myu"], ["ミョ", "myo"],
    ["リャ", "rya"], ["リュ", "ryu"], ["リョ", "ryo"],
    ["ギャ", "gya"], ["ギュ", "gyu"], ["ギョ", "gyo"],
    ["ジャ", "ja"],  ["ジュ", "ju"],  ["ジョ", "jo"],
    ["ビャ", "bya"], ["ビュ", "byu"], ["ビョ", "byo"],
    ["ピャ", "pya"], ["ピュ", "pyu"], ["ピョ", "pyo"],
  ];
  for (const [kana, romaji] of base) {
    combos.push({ script: "KATAKANA", kana, romaji, groupName: "katakana-combo" });
  }
  return combos;
}

async function seedKana() {
  const existing = await prisma.kanaItem.count();
  if (existing > 0) {
    console.log(`  • kana: ${existing} rows present, skipping.`);
    return;
  }
  const rows = [...allKanaData, ...katakanaComboSeed()].map(item => ({
    script: item.script,
    kana: item.kana,
    romaji: item.romaji,
    groupName: item.groupName,
    exampleWord: (item as any).exampleWord ?? null,
    exampleReading: (item as any).exampleReading ?? null,
    exampleEnglish: (item as any).exampleEnglish ?? null,
  }));
  await prisma.kanaItem.createMany({ data: rows });
  console.log(`  • kana: ${rows.length} rows inserted.`);
}

/* ──────────────────────────────────────────────────────────────
   Cards: vocab/grammar/business/keigo/pitch from real content
   ────────────────────────────────────────────────────────────── */
const getExampleStr = (v: any) => {
  if (typeof v.example === "string") return v.example;
  if (v.example?.ja) return v.example.ja;
  if (v.sentences?.length > 0) return v.sentences[0].ja;
  return null;
};

function vocabToCard(v: VocabEntry, level: string, phase: string, difficulty: string) {
  return {
    type: CardType.VOCAB,
    front: v.ja,
    back: v.en,
    reading: v.reading,
    english: v.en,
    example: getExampleStr(v),
    businessContext: v.theme === "business" ? v.theme : null,
    tags: JSON.stringify([String(level).toLowerCase(), v.theme || v.type, v.pos || ""]),
    level: String(level),
    phase,
    difficulty,
    perspective: "NEUTRAL",
  };
}

async function seedCards() {
  const existing = await prisma.card.count();
  if (existing > 0) {
    console.log(`  • cards: ${existing} rows present, skipping.`);
    return;
  }

  const cards: ReturnType<typeof vocabToCard>[] = [];

  // N5 vocab
  for (const v of N5_VOCAB) cards.push(vocabToCard(v, "N5", CoursePhase.JLPT_N5_VOCAB, "N5_MID"));
  // N4 vocab
  for (const v of N4_VOCAB) cards.push(vocabToCard(v, "N4", CoursePhase.JLPT_N4_VOCAB, "N4_MID"));
  // N3 vocab
  for (const v of N3_VOCAB) cards.push(vocabToCard(v, "N3", CoursePhase.JLPT_N3_VOCAB, "N3_MID"));

  // Casual vocab (500 words per level)
  for (const v of ALL_CASUAL_VOCAB) {
    const lvl = String(v.level || "N5");
    cards.push({
      type: CardType.VOCAB,
      front: v.ja,
      back: v.en,
      reading: v.reading,
      english: v.en,
      example: getExampleStr(v),
      businessContext: "casual",
      tags: JSON.stringify(["casual", String(lvl).toLowerCase(), v.theme || v.type, v.pos || ""]),
      level: lvl === "BJT_J3" ? "N3" : String(lvl),
      phase: lvl === "N5"
        ? CoursePhase.JLPT_N5_VOCAB
        : lvl === "N4"
        ? CoursePhase.JLPT_N4_VOCAB
        : lvl === "N3"
        ? CoursePhase.JLPT_N3_VOCAB
        : lvl === "N2"
        ? CoursePhase.JLPT_N2_VOCAB
        : CoursePhase.BUSINESS_FOUNDATION,
      difficulty: lvl === "N5"
        ? "N5_MID"
        : lvl === "N4"
        ? "N4_MID"
        : lvl === "N3"
        ? "N3_MID"
        : lvl === "N2"
        ? "N2_MID"
        : "BJT_J3",
      perspective: "NEUTRAL",
    });
  }
  // Business vocab
  for (const v of BUSINESS_VOCAB) {
    cards.push({
      type: CardType.VOCAB,
      front: v.ja,
      back: v.en,
      reading: v.reading,
      english: v.en,
      example: getExampleStr(v),
      businessContext: v.theme || null,
      tags: JSON.stringify(["business", v.theme || v.type, v.pos || ""]),
      level: "N3",
      phase: CoursePhase.BUSINESS_FOUNDATION,
      difficulty: "BJT_J3",
      perspective: "NEUTRAL",
    });
  }

  // Grammar pattern cards (front = pattern, back = English meaning + first example)
  const grammarSets: { items: typeof N5_GRAMMAR; level: string; phase: string; difficulty: string }[] = [
    { items: N5_GRAMMAR, level: "N5", phase: CoursePhase.JLPT_N5_GRAMMAR, difficulty: "N5_MID" },
    { items: N4_GRAMMAR, level: "N4", phase: CoursePhase.JLPT_N4_GRAMMAR, difficulty: "N4_MID" },
    { items: N3_GRAMMAR, level: "N3", phase: CoursePhase.JLPT_N3_GRAMMAR, difficulty: "N3_MID" },
  ];
  for (const set of grammarSets) {
    for (const g of set.items) {
      const ex = g.examples[0];
      cards.push({
        type: CardType.GRAMMAR as any,
        front: g.pattern,
        back: g.english,
        reading: ex?.reading || "",
        english: g.english,
        example: ex ? `${ex.ja} — ${ex.en}` : "",
        businessContext: "",
        tags: JSON.stringify([set.level.toLowerCase(), g.category]),
        level: set.level,
        phase: set.phase,
        difficulty: set.difficulty,
        perspective: "NEUTRAL",
      } as any);
    }
  }

  // Keigo cards (one per pair, all four forms shown on the back)
  for (const k of KEIGO_PAIRS) {
    cards.push({
      type: CardType.KEIGO as any,
      front: `${k.plain} (${k.english})`,
      back: `Sonkeigo: ${k.sonkeigo}\nKenjougo: ${k.kenjougo}\nTeineigo: ${k.teineigo}`,
      reading: k.reading || "",
      english: k.english,
      example: k.example ? `${k.example} — ${k.exampleEn ?? ""}` : "",
      businessContext: "keigo",
      tags: JSON.stringify(["keigo", k.category]),
      level: "N3",
      phase: CoursePhase.KEIGO_DIRECTION,
      difficulty: "BJT_J3",
      perspective: "EXTERNAL",
    } as any);
  }

  // Listening cards: spawn vocabulary key terms from each transcript (shallow copy: title + transcript snippet)
  for (const lp of LISTENING_PROMPTS) {
    cards.push({
      type: CardType.LISTENING as any,
      front: lp.title,
      back: lp.scenario,
      reading: "",
      english: lp.scenario,
      example: lp.transcriptJa.slice(0, 80),
      businessContext: lp.partKind,
      tags: JSON.stringify([lp.level, lp.partKind]),
      level: lp.level === "N2_BJT" ? "BJT_J3" : lp.level,
      phase:
        lp.level === "N2_BJT"
          ? CoursePhase.BJT_400_TRAINING
          : lp.level === "N3"
          ? CoursePhase.JLPT_N3_LISTENING_READING
          : lp.level === "N4"
          ? CoursePhase.JLPT_N4_LISTENING_READING
          : CoursePhase.JLPT_N5_LISTENING_READING,
      difficulty:
        lp.level === "N2_BJT" ? "BJT_J3" : lp.level === "N3" ? "N3_MID" : lp.level === "N4" ? "N4_MID" : "N5_MID",
      perspective: "NEUTRAL",
    } as any);
  }

  await prisma.card.createMany({ data: cards });
  console.log(`  • cards: ${cards.length} rows inserted.`);
}

async function seedCasualCards() {
  const existingCasual = await prisma.card.count({
    where: {
      businessContext: "casual"
    }
  });
  if (existingCasual >= ALL_CASUAL_VOCAB.length) {
    console.log(`  • casual cards: ${existingCasual} rows present, skipping.`);
    return;
  }

  if (existingCasual > 0) {
    console.log(`  • casual cards: ${existingCasual} rows present, but not all. Deleting to re-seed...`);
    await prisma.card.deleteMany({
      where: {
        businessContext: "casual"
      }
    });
  }
  const casualCards = ALL_CASUAL_VOCAB.map(v => {
    const lvl = String(v.level || "N5");
    return {
      type: CardType.VOCAB,
      front: v.ja,
      back: v.en,
      reading: v.reading,
      english: v.en,
      example: getExampleStr(v),
      businessContext: "casual",
      tags: JSON.stringify(["casual", String(lvl).toLowerCase(), v.theme || v.type, v.pos || ""]),
      level: lvl === "BJT_J3" ? "N3" : String(lvl),
      phase: lvl === "N5"
        ? CoursePhase.JLPT_N5_VOCAB
        : lvl === "N4"
        ? CoursePhase.JLPT_N4_VOCAB
        : lvl === "N3"
        ? CoursePhase.JLPT_N3_VOCAB
        : lvl === "N2"
        ? CoursePhase.JLPT_N2_VOCAB
        : CoursePhase.BUSINESS_FOUNDATION,
      difficulty: lvl === "N5"
        ? "N5_MID"
        : lvl === "N4"
        ? "N4_MID"
        : lvl === "N3"
        ? "N3_MID"
        : lvl === "N2"
        ? "N2_MID"
        : "BJT_J3",
      perspective: "NEUTRAL",
    };
  });
  await prisma.card.createMany({ data: casualCards });
  console.log(`  • casual cards: ${casualCards.length} rows inserted.`);
}

/* ──────────────────────────────────────────────────────────────
   Grammar lessons (full pattern info in its own table)
   ────────────────────────────────────────────────────────────── */
async function seedGrammar() {
  const existing = await prisma.grammarLesson.count();
  if (existing > 0) {
    console.log(`  • grammar lessons: ${existing} present, skipping.`);
    return;
  }
  const all = [...N5_GRAMMAR, ...N4_GRAMMAR, ...N3_GRAMMAR];
  const rows = all.map((g, i) => ({
    level: g.level,
    category: g.category,
    pattern: g.pattern,
    english: g.english,
    explanation: g.explanation,
    examples: JSON.stringify(g.examples),
    sortOrder: i,
  }));
  await prisma.grammarLesson.createMany({ data: rows });
  console.log(`  • grammar lessons: ${rows.length} rows inserted.`);
}

/* ──────────────────────────────────────────────────────────────
   Particle drills (cloze quiz) — populate options/category
   ────────────────────────────────────────────────────────────── */
async function seedParticles() {
  const existing = await prisma.particleDrill.count();
  if (existing > 0) {
    console.log(`  • particle drills: ${existing} present, skipping.`);
    return;
  }
  const rows = PARTICLE_DRILLS.map(p => ({
    sentence: p.sentence,
    blankedSentence: p.blankedSentence,
    correctParticle: p.correctParticle,
    explanation: p.explanation,
    englishTrap: null,
    options: JSON.stringify(p.options),
    english: p.english,
    category: p.category,
    difficulty:
      p.difficulty === "N5"
        ? "N5_MID"
        : p.difficulty === "N4"
        ? "N4_MID"
        : p.difficulty === "N3"
        ? "N3_MID"
        : "BJT_J3",
  }));
  await prisma.particleDrill.createMany({ data: rows });
  console.log(`  • particle drills: ${rows.length} rows inserted.`);
}

/* ──────────────────────────────────────────────────────────────
   Keigo lessons
   ────────────────────────────────────────────────────────────── */
async function seedKeigo() {
  const existing = await prisma.keigoLesson.count();
  if (existing > 0) {
    console.log(`  • keigo lessons: ${existing} present, skipping.`);
    return;
  }
  const rows = KEIGO_PAIRS.map(k => ({
    plain: k.plain,
    reading: k.reading,
    teineigo: k.teineigo,
    sonkeigo: k.sonkeigo,
    kenjougo: k.kenjougo,
    english: k.english,
    example: k.example ?? null,
    exampleEn: k.exampleEn ?? null,
    category: k.category,
  }));
  // Use individual creates so we don't crash on duplicates
  for (const r of rows) {
    try {
      await prisma.keigoLesson.create({ data: r });
    } catch {
      // ignore duplicates from unique(plain)
    }
  }
  console.log(`  • keigo lessons: ${rows.length} rows attempted.`);
}

/* ──────────────────────────────────────────────────────────────
   Reading / Listening / Chart lessons
   ────────────────────────────────────────────────────────────── */
async function seedReading() {
  const existing = await prisma.readingLesson.count();
  if (existing > 0) {
    console.log(`  • reading lessons: ${existing} present, skipping.`);
    return;
  }
  const rows = READING_PASSAGES.map(r => ({
    title: r.title,
    titleEn: r.titleEn,
    level: r.level,
    bodyJa: r.body,
    bodyEn: r.bodyEn,
    questions: JSON.stringify(r.questions),
    vocabHints: JSON.stringify(r.vocabHints ?? []),
  }));
  await prisma.readingLesson.createMany({ data: rows });
  console.log(`  • reading lessons: ${rows.length} rows inserted.`);
}

async function seedListening() {
  const existing = await prisma.listeningLesson.count();
  if (existing > 0) {
    console.log(`  • listening lessons: ${existing} present, skipping.`);
    return;
  }
  const rows = LISTENING_PROMPTS.map(l => ({
    title: l.title,
    scenario: l.scenario,
    level: l.level,
    partKind: l.partKind,
    transcriptJa: l.transcriptJa,
    transcriptEn: l.transcriptEn,
    durationSec: l.durationSec,
    audioPath: null,
    questions: JSON.stringify(l.questions),
  }));
  await prisma.listeningLesson.createMany({ data: rows });
  console.log(`  • listening lessons: ${rows.length} rows inserted.`);
}

async function seedCharts() {
  const existing = await prisma.chartLesson.count();
  if (existing > 0) {
    console.log(`  • chart lessons: ${existing} present, skipping.`);
    return;
  }
  const rows = CHART_PROMPTS.map(c => ({
    title: c.title,
    titleEn: c.titleEn,
    description: c.description,
    scenario: c.scenario,
    chartType: c.chartType,
    xLabel: c.xLabel ?? null,
    yLabel: c.yLabel ?? null,
    unit: c.unit ?? null,
    dataJson: JSON.stringify(c.data),
    questions: JSON.stringify(c.questions),
  }));
  await prisma.chartLesson.createMany({ data: rows });
  console.log(`  • chart lessons: ${rows.length} rows inserted.`);
}

/* ──────────────────────────────────────────────────────────────
   Phase progress + timer starter
   ────────────────────────────────────────────────────────────── */
async function seedPhases() {
  for (const phase of Object.values(CoursePhase)) {
    await prisma.phaseProgress.upsert({
      where: { phase },
      create: { phase, readinessScore: 0, hoursLogged: 0, unlocked: phase === "BEGINNER_DIAGNOSTIC" || phase === "KANA_BOOTCAMP" || phase === "SURVIVAL_A1" },
      update: {},
    });
  }
  console.log(`  • phases: ${Object.values(CoursePhase).length} initialised.`);
}

async function seedTimers() {
  const existing = await prisma.timerBlock.count();
  if (existing > 0) {
    console.log(`  • timer: ${existing} present, skipping.`);
    return;
  }
  await prisma.timerBlock.createMany({
    data: [
      { category: "Kana",       title: "Hiragana speed recognition",      status: "TODAY",   minutesPlanned: 15 },
      { category: "Kana",       title: "Katakana loanwords drill",         status: "BACKLOG", minutesPlanned: 15 },
      { category: "N5 Vocab",   title: "Daily 50 review",                  status: "TODAY",   minutesPlanned: 25 },
      { category: "Particles",  title: "は / が / を contrast drills",     status: "BACKLOG", minutesPlanned: 20 },
      { category: "Grammar",    title: "N5 grammar patterns sprint",       status: "BACKLOG", minutesPlanned: 25 },
      { category: "Keigo",      title: "Sonkeigo vs kenjougo conversions", status: "BACKLOG", minutesPlanned: 25 },
      { category: "BJT",        title: "Listening Part I — full pass",     status: "BACKLOG", minutesPlanned: 25 },
      { category: "Pitch",      title: "Founder pitch in keigo",           status: "BACKLOG", minutesPlanned: 30 },
    ],
  });
  console.log(`  • timer: starter blocks inserted.`);
}

/* ──────────────────────────────────────────────────────────────
   Written responses (business scenarios)
   ────────────────────────────────────────────────────────────── */
async function seedWrittenResponses() {
  const existing = await prisma.writtenResponse.count();
  if (existing > 0) {
    console.log(`  • written responses: ${existing} present, skipping.`);
    return;
  }
  await prisma.writtenResponse.createMany({
    data: [
      {
        scenarioJa: "取引先から納期を一週間早めてほしいと依頼がありました。社内で検討した結果、対応可能です。取引先に返信メールを書いてください。",
        scenarioEn: "A client has requested the delivery date be moved up by one week. After internal review, it is possible. Write a reply email to the client.",
        modelAnswerJa: "○○株式会社\n△△様\n\nいつもお世話になっております。\n\nご依頼いただきました納期の前倒しにつきまして、社内で検討いたしました結果、ご対応可能でございます。\n\n新しい納期は○月○日（○曜日）とさせていただきます。\n\n何かご不明な点がございましたら、お気軽にお問い合わせください。\n\n今後ともよろしくお願い申し上げます。",
        hints: "Use keigo: いただく, ございます, させていただく. Include: greeting, confirmation, new date, closing.",
        difficulty: "N3_MID",
        skill: "BUSINESS_RESPONSE",
      },
      {
        scenarioJa: "会議の日程変更を参加者全員にメールで連絡してください。元の日程は来週月曜日10時、新しい日程は来週水曜日14時です。",
        scenarioEn: "Notify all meeting participants by email about a schedule change. Original: next Monday 10am. New: next Wednesday 2pm.",
        modelAnswerJa: "各位\n\nお疲れ様です。○○部の△△です。\n\n来週月曜日（○日）10時に予定しておりました会議ですが、都合により下記の通り変更させていただきます。\n\n【変更後】\n日時：来週水曜日（○日）14時〜\n場所：変更なし\n\nご多忙のところ恐れ入りますが、ご確認のほどよろしくお願いいたします。",
        hints: "Use 各位 for group address. Include: original date, new date, apology for inconvenience.",
        difficulty: "N3_MID",
        skill: "BUSINESS_RESPONSE",
      },
      {
        scenarioJa: "お客様からクレームを受けました。商品に傷があったとのことです。謝罪と対応策を伝えるメールを書いてください。",
        scenarioEn: "A customer complained about a scratched product. Write an apology email with a proposed resolution.",
        modelAnswerJa: "○○様\n\nこの度は弊社商品に不備がございまして、誠に申し訳ございません。\n\nご指摘いただきました商品の傷につきまして、早急に代替品をお送りさせていただきます。\n\n今後このようなことがないよう、品質管理を徹底してまいります。\n\nご不便をおかけし、重ねてお詫び申し上げます。",
        hints: "Start with sincere apology. Offer concrete solution (replacement). Promise improvement.",
        difficulty: "BJT_J3",
        skill: "BUSINESS_RESPONSE",
      },
      {
        scenarioJa: "新入社員として初めて取引先を訪問します。自己紹介と今後の担当挨拶を準備してください。",
        scenarioEn: "As a new employee, you're visiting a client for the first time. Prepare a self-introduction and greeting as their new contact person.",
        modelAnswerJa: "初めまして。○○株式会社の△△と申します。\n\nこの度、前任の□□に代わりまして、御社を担当させていただくことになりました。\n\nまだ至らない点もあるかと存じますが、精一杯努めてまいりますので、何卒よろしくお願い申し上げます。\n\nお気づきの点がございましたら、いつでもご連絡ください。",
        hints: "Use 申します for self-intro. Mention predecessor. Show humility. Request continued support.",
        difficulty: "N3_MID",
        skill: "BUSINESS_RESPONSE",
      },
      {
        scenarioJa: "上司に有給休暇を申請するメールを書いてください。来月の15日から17日まで、家族の用事のためです。",
        scenarioEn: "Write an email to your boss requesting paid leave from the 15th to 17th of next month for family matters.",
        modelAnswerJa: "○○課長\n\nお疲れ様です。△△です。\n\n私事で恐縮ですが、来月15日（○）〜17日（○）の3日間、有給休暇を取得させていただきたく、ご相談申し上げます。\n\n理由：家族の用事のため\n\n不在中の業務につきましては、□□さんに引き継ぎを行います。\n\nご検討のほど、よろしくお願いいたします。",
        hints: "Be polite but direct. Include: dates, reason (brief), coverage plan, closing request.",
        difficulty: "N4_MID",
        skill: "BUSINESS_RESPONSE",
      },
    ],
  });
  console.log(`  • written responses: 5 rows inserted.`);
}

/* ──────────────────────────────────────────────────────────────
   Main
   ────────────────────────────────────────────────────────────── */
async function main() {
  console.log("Seeding BJT Gym…");
  await seedKana();
  await seedCards();
  await seedCasualCards();
  await seedGrammar();
  await seedParticles();
  await seedKeigo();
  await seedReading();
  await seedListening();
  await seedCharts();
  await seedWrittenResponses();
  await seedPhases();
  await seedTimers();
  console.log("Seed complete ✓");
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async e => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
