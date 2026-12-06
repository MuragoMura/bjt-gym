import {
  N5_VOCAB,
  N5_GRAMMAR,
  N5_KANJI,
  N5_LESSONS,
  N4_VOCAB,
  N4_GRAMMAR,
  N4_KANJI,
  N4_LESSONS,
  N3_VOCAB,
  N3_GRAMMAR,
  N3_VOCAB_EXTENDED,
  N3_GRAMMAR_EXTENDED,
  N2_VOCAB,
  N2_GRAMMAR,
  BUSINESS_VOCAB,
  KEIGO_PAIRS,
  READING_PASSAGES,
  PARTICLE_DRILLS,
  LISTENING_PROMPTS,
  CHART_PROMPTS,
  casualLessonsForMonth,
  N3_LESSONS,
  BUSINESS_LESSONS,
} from "@/data/content";

export type MaterialKind =
  | "guide"
  | "kana"
  | "kanji"
  | "lesson"
  | "grammar"
  | "vocab"
  | "particle-drill"
  | "reading"
  | "listening"
  | "conversation"
  | "keigo"
  | "business-vocab"
  | "chart"
  | "checkpoint-test";

export type CourseMaterial = {
  id: string;
  kind: MaterialKind;
  title: string;
  description: string;
  estimatedMinutes: number;
  items: unknown[];
};

export type MonthlyCheckpoint = {
  id: string;
  month: number;
  title: string;
  levelTarget: string;
  subtitle: string;
  route: string;
  estimatedHours: number;
  immersionPromise: string;
  goals: string[];
  canDo: string[];
  weeklyPlan: {
    week: string;
    title: string;
    tasks: string[];
  }[];
  materials: CourseMaterial[];
};

const KANA_GUIDES = [
  {
    id: "hiragana-guide",
    title: "Hiragana Full Guide",
    body:
      "Master hiragana as the core Japanese sound system. Learn the 46 base kana, dakuten, handakuten, small ゃゅょ combinations, double consonants with small っ, and long vowels. Do not only memorize symbols; attach each kana to sound, rhythm, and example vocabulary.",
    sections: [
      "あいうえお vowel row",
      "かさたなはまやらわ consonant rows",
      "Dakuten: がざだば",
      "Handakuten: ぱぴぷぺぽ",
      "Combination sounds: きゃ, しゅ, ちょ",
      "Small っ double consonants",
      "Long vowels and pitch awareness",
    ],
    drills: [
      "Read all kana aloud in row order.",
      "Write each kana from memory.",
      "Read 20 simple N5 words without romaji.",
      "Convert romaji to hiragana.",
      "Convert hiragana to romaji only as a check, not as the main skill.",
    ],
  },
  {
    id: "katakana-guide",
    title: "Katakana Full Guide",
    body:
      "Master katakana for loanwords, foreign names, brands, technology terms, menus, and business vocabulary. Katakana is essential for travel, workplace Japanese, product names, and modern Japanese interfaces.",
    sections: [
      "アカサタナ rows",
      "Foreign sound extensions: ファ, ティ, デュ",
      "Long vowel mark: コーヒー, メール",
      "Common loanwords",
      "Technology and business katakana",
    ],
    drills: [
      "Read menus and product labels.",
      "Convert English loanwords into katakana.",
      "Practice confusing pairs: シ/ツ, ソ/ン, ク/ケ, ワ/ウ.",
      "Write your name and city in katakana.",
    ],
  },
  {
    id: "self-intro-guide",
    title: "First Self-Introduction",
    body:
      "Your first speaking milestone is a clean 自己紹介. You should be able to say your name, country, student/work status, Japanese goal, and a polite closing.",
    templateJa:
      "はじめまして。私は___です。___から来ました。大学生です。日本語を勉強しています。将来、日本で働きたいです。よろしくお願いします。",
    templateEn:
      "Nice to meet you. I am ___. I came from ___. I am a university student. I am studying Japanese. In the future, I want to work in Japan. Please treat me favorably.",
    drills: [
      "Say it slowly without reading.",
      "Replace country, school, major, and goal.",
      "Record yourself once per day.",
      "Make a casual version and a polite version.",
    ],
  },
];

const BEGINNER_GUIDES = [
  {
    id: "how-to-study-japanese",
    title: "How to Study Japanese Without Wasting Time",
    body:
      "Use a four-lane system: input, grammar, vocabulary, and output. Input means listening/reading. Grammar gives structure. Vocabulary gives usable content. Output forces recall. Every checkpoint should include all four.",
    sections: [
      "Daily review: 20–30 minutes",
      "New lesson: 30–45 minutes",
      "Active drill: 20 minutes",
      "Output: 5–10 spoken or written sentences",
      "Weekly checkpoint: test yourself before moving forward",
    ],
  },
];

function byLevel<T extends { level?: string; difficulty?: string }>(
  items: readonly T[],
  level: string,
): T[] {
  return items.filter((item) => item.level === level || item.difficulty === level);
}

function material(
  id: string,
  kind: MaterialKind,
  title: string,
  description: string,
  estimatedMinutes: number,
  items: unknown[],
): CourseMaterial {
  return { id, kind, title, description, estimatedMinutes, items };
}

const BASE_COURSE_CHECKPOINTS: MonthlyCheckpoint[] = [
  {
    id: "month-1",
    month: 1,
    title: "Month 1 — Absolute Beginner Foundation",
    levelTarget: "Pre-N5 → Early N5",
    subtitle: "Kana, survival grammar, particles, greetings, first self-introduction.",
    route: "/course/checkpoints/month-1",
    estimatedHours: 45,
    immersionPromise:
      "By the end, the user can read kana, introduce themselves, understand simple particles, and complete basic N5 drills.",
    goals: [
      "Read hiragana and katakana without romaji dependency.",
      "Understand AはBです, basic questions, の possession, を object marking, に/で location logic.",
      "Build a first self-introduction.",
      "Start particle recognition through active drills.",
    ],
    canDo: [
      "Read beginner kana text.",
      "Introduce yourself politely.",
      "Understand simple sentences like 私は学生です。",
      "Choose は, が, を, に, で in basic contexts.",
    ],
    weeklyPlan: [
      {
        week: "Week 1",
        title: "Hiragana + Japanese Sound System",
        tasks: [
          "Finish hiragana guide.",
          "Write every hiragana from memory.",
          "Read N5 greeting vocabulary aloud.",
        ],
      },
      {
        week: "Week 2",
        title: "Katakana + Loanwords",
        tasks: [
          "Finish katakana guide.",
          "Practice long vowel mark words like コーヒー and メール.",
          "Read simple menu/product words.",
        ],
      },
      {
        week: "Week 3",
        title: "First Grammar",
        tasks: [
          "Study AはBです / AはBではありません / AはBですか.",
          "Practice これ・それ・あれ.",
          "Write ten self-introduction sentences.",
        ],
      },
      {
        week: "Week 4",
        title: "Particles + Self-Intro Checkpoint",
        tasks: [
          "Complete N5 particle drills.",
          "Record a self-introduction.",
          "Complete first reading/listening prompts.",
        ],
      },
    ],
    materials: [
      material("beginner-study-guide", "guide", "Beginner Study Guide", "How to use the course correctly from day one.", 20, BEGINNER_GUIDES),
      material("kana-guides", "kana", "Kana Guides", "Full hiragana, katakana, and self-introduction guides.", 180, KANA_GUIDES),
      material(
        "n5-textbook-foundations",
        "lesson",
        "N5 Textbook — Lessons 1–12 (Foundations)",
        "Self-introduction, demonstratives, possessive の, questions, adjectives, preferences. Digested directly from the Nihongo Library grammar book, point-by-point with the same example sentences and practice drills.",
        420,
        N5_LESSONS.filter((l) => l.number <= 12),
      ),
      material(
        "n5-kanji-first-cohorts",
        "kanji",
        "N5 Kanji — First 30 (numbers, position, size)",
        "Kanji cohorts 1–6 from the Nihongo Library kanji book: 一二三四五 / 六七八九十 / 人何今入出 / 上下中右左 / 道北南東西 / 大小少古新. Each kanji shows meaning, readings, and at least one real example word.",
        180,
        N5_KANJI.filter((k) => k.cohort <= 6),
      ),
      material("n5-first-grammar", "grammar", "N5 First Grammar (reference cards)", "Core beginner sentence patterns for quick reference.", 180, N5_GRAMMAR.slice(0, 12)),
      material("n5-starter-vocab", "vocab", "N5 Starter Vocabulary", "Greetings, people, numbers, time, and common verbs.", 180, N5_VOCAB.slice(0, 90)),
      material("n5-particles", "particle-drill", "N5 Particle Drills", "Active は/が/を/に/で practice.", 120, byLevel(PARTICLE_DRILLS, "N5")),
      material("n5-first-reading", "reading", "First Reading Passages", "Short N5 comprehension passages.", 90, byLevel(READING_PASSAGES, "N5")),
      material("n5-first-listening", "listening", "First Listening Prompts", "Simple N5 dialogues with questions.", 90, byLevel(LISTENING_PROMPTS, "N5")),
    ],
  },
  {
    id: "month-2",
    month: 2,
    title: "Month 2 — N5 Sentence Engine",
    levelTarget: "N5 Core",
    subtitle: "Verb forms, adjectives, existence, counters, preferences, daily-life sentences.",
    route: "/course/checkpoints/month-2",
    estimatedHours: 50,
    immersionPromise:
      "By the end, the user can build basic daily-life sentences and answer short reading/listening questions.",
    goals: [
      "Use polite verb forms.",
      "Understand あります / います.",
      "Use adjectives correctly.",
      "Describe daily routine and preferences.",
    ],
    canDo: [
      "Say what you do every day.",
      "Describe likes/dislikes.",
      "Read short N5 paragraphs.",
      "Answer basic listening questions.",
    ],
    weeklyPlan: [
      {
        week: "Week 1",
        title: "ます Forms",
        tasks: ["Study ～ます / ～ません.", "Write daily routine sentences.", "Drill common verbs."],
      },
      {
        week: "Week 2",
        title: "Past + Te Form",
        tasks: ["Study ～ました / ～ませんでした.", "Study ～てください.", "Practice request sentences."],
      },
      {
        week: "Week 3",
        title: "Adjectives + Preferences",
        tasks: ["Study い/な adjective patterns.", "Use 好き/嫌い.", "Write food and hobby sentences."],
      },
      {
        week: "Week 4",
        title: "N5 Integration",
        tasks: ["Complete N5 readings.", "Complete N5 listening.", "Review all N5 particle drills."],
      },
    ],
    materials: [
      material(
        "n5-textbook-sentence-engine",
        "lesson",
        "N5 Textbook — Lessons 13–28 (Sentence engine)",
        "Verbs, particles に・で・から・まで, ています, て-form, requests, prohibitions, wants, simultaneous actions. Every pattern comes straight from the Nihongo Library book with fill-in-the-blank and translation practice.",
        600,
        N5_LESSONS.filter((l) => l.number >= 13 && l.number <= 28),
      ),
      material(
        "n5-kanji-next-cohorts",
        "kanji",
        "N5 Kanji — Next 40 (directions, size, time, body)",
        "Kanji cohorts 7–14 from the Nihongo Library kanji book: 週月年来食 / 日本木車魚 / 山川雨土天 / 見言話語読 / 口目耳手足 / 店空駅外国 / 書聞飲立買 / 前後午間毎.",
        240,
        N5_KANJI.filter((k) => k.cohort >= 7 && k.cohort <= 14),
      ),
      material("n5-grammar-core", "grammar", "N5 Grammar Core (reference cards)", "Verb forms, adjectives, existence, comparisons, counters.", 240, N5_GRAMMAR.slice(12)),
      material("n5-vocab-core", "vocab", "N5 Core Vocabulary", "High-frequency N5 vocabulary for daily life.", 240, N5_VOCAB.slice(90)),
      material("n5-particle-review", "particle-drill", "N5 Particle Review", "Foundational particle practice.", 120, byLevel(PARTICLE_DRILLS, "N5")),
      material("n5-reading-full", "reading", "N5 Reading Set", "All available N5 reading passages.", 120, byLevel(READING_PASSAGES, "N5")),
      material("n5-listening-full", "listening", "N5 Listening Set", "All available N5 listening prompts.", 120, byLevel(LISTENING_PROMPTS, "N5")),
    ],
  },
  {
    id: "month-3",
    month: 3,
    title: "Month 3 — N4 Entry",
    levelTarget: "Early N4",
    subtitle: "Plain form, quoting, ability, experience, permission, obligation.",
    route: "/course/checkpoints/month-3",
    estimatedHours: 55,
    immersionPromise:
      "By the end, the user can use plain forms and start reading longer structured passages.",
    goals: [
      "Convert polite forms into plain forms.",
      "Use ～と思います and ～と言いました.",
      "Use ～ことができます and ～たことがあります.",
      "Use permission/prohibition/obligation forms.",
    ],
    canDo: [
      "Say what you think.",
      "Report what someone said.",
      "Say what you can do.",
      "Talk about life experience.",
    ],
    weeklyPlan: [
      {
        week: "Week 1",
        title: "Plain Form",
        tasks: ["Study dictionary/ない/た/なかった.", "Convert N5 sentences to plain form."],
      },
      {
        week: "Week 2",
        title: "Thoughts + Quotes",
        tasks: ["Study ～と思います.", "Study ～と言いました.", "Write opinion sentences."],
      },
      {
        week: "Week 3",
        title: "Ability + Experience",
        tasks: ["Study ～ことができます.", "Study ～たことがあります.", "Write travel/skill sentences."],
      },
      {
        week: "Week 4",
        title: "Rules and Advice",
        tasks: ["Study ～なければなりません.", "Study ～てもいいです / ～てはいけません.", "Drill workplace rules."],
      },
    ],
    materials: [
      material(
        "n4-textbook-entry",
        "lesson",
        "N4 Textbook — Lessons 1–7 (Entry grammar)",
        "んです explanation, だけ/しか, potential form, なさい, し / てしまう, てみる, volitional, ために/すぎる, ように. Point-by-point from the Nihongo Library N4 grammar book.",
        420,
        N4_LESSONS.filter((l) => l.number <= 7),
      ),
      material(
        "n4-kanji-entry",
        "kanji",
        "N4 Kanji — Cohorts 1–10 (family, body, seasons, daily life)",
        "Kanji lessons 1–10: 家族 / 体 / 四季 / 住所 / 強弱 / colors / 京都 / nature / food / 代合思知.",
        300,
        N4_KANJI.filter((k) => k.cohort <= 10),
      ),
      material("n4-entry-grammar", "grammar", "N4 Entry Grammar (reference cards)", "Plain form, quoting, ability, experience, permission, obligation.", 300, N4_GRAMMAR.slice(0, 12)),
      material("n4-entry-vocab", "vocab", "N4 Entry Vocabulary", "Daily life, transport, workplace, emotions, communication.", 240, N4_VOCAB.slice(0, 130)),
      material("n4-particles", "particle-drill", "N4 Particle Drills", "Contrast, indirect objects, question-word subjects, and finer usage.", 140, byLevel(PARTICLE_DRILLS, "N4")),
      material("n4-reading-entry", "reading", "N4 Reading Entry", "First N4 passages.", 140, byLevel(READING_PASSAGES, "N4")),
      material("n4-listening-entry", "listening", "N4 Listening Entry", "N4 dialogues and monologues.", 140, byLevel(LISTENING_PROMPTS, "N4")),
    ],
  },
  {
    id: "month-4",
    month: 4,
    title: "Month 4 — N4 Structure Expansion",
    levelTarget: "Mid N4",
    subtitle: "Conditionals, potential form, comparison, giving/receiving, reasons.",
    route: "/course/checkpoints/month-4",
    estimatedHours: 55,
    immersionPromise:
      "By the end, the user can explain conditions, reasons, ability, and common real-life situations.",
    goals: [
      "Use ～ば, ～たら, ～と, ～なら.",
      "Use potential form.",
      "Understand giving/receiving direction.",
      "Explain reasons and choices.",
    ],
    canDo: [
      "Give advice based on conditions.",
      "Describe what happens when something occurs.",
      "Say what you can/cannot do naturally.",
      "Understand N4 readings with practical context.",
    ],
    weeklyPlan: [
      {
        week: "Week 1",
        title: "Conditionals",
        tasks: ["Study ～ば.", "Study ～たら.", "Compare ～と and ～なら."],
      },
      {
        week: "Week 2",
        title: "Potential Form",
        tasks: ["Convert verbs into potential form.", "Describe skills and restrictions."],
      },
      {
        week: "Week 3",
        title: "Giving and Receiving",
        tasks: ["Practice あげる / くれる / もらう.", "Write relationship-based examples."],
      },
      {
        week: "Week 4",
        title: "N4 Checkpoint",
        tasks: ["Complete N4 reading.", "Complete N4 listening.", "Review particle weak points."],
      },
    ],
    materials: [
      material(
        "n4-textbook-expansion",
        "lesson",
        "N4 Textbook — Lessons 8–13 (Structure expansion)",
        "ようになる / ことにする / passive / causative / causative-passive / て+くれる / てあげる & てもらう / ても / のに. All six lessons from the back half of the N4 book.",
        420,
        N4_LESSONS.filter((l) => l.number >= 8 && l.number <= 13),
      ),
      material(
        "n4-kanji-expansion",
        "kanji",
        "N4 Kanji — Cohorts 11–21 (time, work, study, travel, doors)",
        "Kanji lessons 11–21: 朝昼夕夜 / 働員仕事 / 勉教問題 / 映画音楽 / 便利同 / 病院医者 / 力運動場 / 自転乗台 / 漢字文英 / 旅館発着 / 門開閉内.",
        360,
        N4_KANJI.filter((k) => k.cohort >= 11),
      ),
      material("n4-expanded-grammar", "grammar", "N4 Expanded Grammar (reference cards)", "Conditionals, potential, giving/receiving, practical sentence structures.", 300, N4_GRAMMAR.slice(12)),
      material("n4-vocab-expanded", "vocab", "N4 Expanded Vocabulary", "Communication, society, work, transport, emotions.", 240, N4_VOCAB.slice(130)),
      material("n4-particle-review", "particle-drill", "N4 Particle Review", "Intermediate particle contrast drills.", 140, byLevel(PARTICLE_DRILLS, "N4")),
      material("n4-reading-full", "reading", "N4 Reading Full Set", "All N4 reading material.", 160, byLevel(READING_PASSAGES, "N4")),
      material("n4-listening-full", "listening", "N4 Listening Full Set", "All N4 listening material.", 160, byLevel(LISTENING_PROMPTS, "N4")),
    ],
  },
  {
    id: "month-5",
    month: 5,
    title: "Month 5 — N3 Entry",
    levelTarget: "Early N3",
    subtitle: "Topic markers, purpose/reason, logical explanation, expectation.",
    route: "/course/checkpoints/month-5",
    estimatedHours: 60,
    immersionPromise:
      "By the end, the user can handle longer explanations and abstract sentence relationships.",
    goals: [
      "Use ～について, ～にとって, ～によって, ～に関して.",
      "Use ～ために, ～ように, ～せいで, ～おかげで.",
      "Use ～わけだ, ～はず, ～かもしれない, ～に違いない.",
    ],
    canDo: [
      "Explain causes and purposes.",
      "Understand abstract topics.",
      "Discuss society, work, and goals.",
      "Read N3 passages with less translation dependence.",
    ],
    weeklyPlan: [
      {
        week: "Week 1",
        title: "Topic and Perspective",
        tasks: ["Study ～について.", "Study ～にとって.", "Write opinion sentences."],
      },
      {
        week: "Week 2",
        title: "Cause and Purpose",
        tasks: ["Study ～ために.", "Study ～ように.", "Compare せいで and おかげで."],
      },
      {
        week: "Week 3",
        title: "Reasoning",
        tasks: ["Study ～わけだ.", "Study ～はず.", "Study ～かもしれない."],
      },
      {
        week: "Week 4",
        title: "N3 Reading Start",
        tasks: ["Read one N3 passage.", "Answer without looking at English first.", "Review explanations."],
      },
    ],
    materials: [
      material(
        "n3-textbook-lessons",
        "lesson",
        "N3 Lessons — English Speaker Specifics",
        "Targeted lessons addressing common English speaker pitfalls: About/Regarding, Control/Volition, Positive/Negative Cause.",
        240,
        N3_LESSONS
      ),
      material(
        "n3-grammar-extended-first-half",
        "grammar",
        "N3 Grammar — あ〜こ (extended list)",
        "First half of the canonical N3 grammar list with authentic example sentences, covering ～あまり, ～ばかり, ～ほど, ～ことにする and more. Sourced from the japanesetest4you N3 grammar PDF.",
        360,
        N3_GRAMMAR_EXTENDED.slice(0, 60),
      ),
      material(
        "n3-vocab-extended-first-half",
        "vocab",
        "N3 Vocabulary — Workplace, society, emotions (extended set)",
        "First 350 entries of the Migii JLPT N3 vocabulary list, organized around work, people, relationships, and society. Each entry includes kanji, kana, and English.",
        360,
        N3_VOCAB_EXTENDED.slice(0, 350),
      ),
      material("n3-entry-grammar", "grammar", "N3 Entry Grammar (legacy reference cards)", "Topic, cause, purpose, explanation, expectation.", 240, N3_GRAMMAR.slice(0, 30)),
      material("n3-entry-vocab", "vocab", "N3 Entry Vocabulary (legacy cards)", "Workplace, abstract thought, communication.", 180, N3_VOCAB.slice(0, 100)),
      material("n3-particles", "particle-drill", "N3 Particle Drills", "Advanced particle usage and sentence logic.", 160, byLevel(PARTICLE_DRILLS, "N3")),
      material("n3-reading-entry", "reading", "N3 Reading Entry", "N3 reading comprehension passages.", 180, byLevel(READING_PASSAGES, "N3")),
      material("n3-listening-entry", "listening", "N3 Listening Entry", "N3 longer dialogues.", 180, byLevel(LISTENING_PROMPTS, "N3")),
    ],
  },
  {
    id: "month-6",
    month: 6,
    title: "Month 6 — N3 Core Completion",
    levelTarget: "N3 Core",
    subtitle: "Intermediate grammar, workplace vocabulary, reading speed, listening endurance.",
    route: "/course/checkpoints/month-6",
    estimatedHours: 65,
    immersionPromise:
      "By the end, the user has a usable N3 base and can begin BJT workplace specialization.",
    goals: [
      "Finish the main N3 grammar set.",
      "Build workplace and abstract vocabulary.",
      "Improve reading speed.",
      "Handle longer listening prompts.",
    ],
    canDo: [
      "Understand common N3 explanatory grammar.",
      "Read workplace/social passages.",
      "Follow longer dialogues.",
      "Explain opinions with reasons.",
    ],
    weeklyPlan: [
      {
        week: "Week 1",
        title: "N3 Grammar Continuation",
        tasks: ["Study remaining N3 grammar.", "Write original examples."],
      },
      {
        week: "Week 2",
        title: "Workplace Vocabulary",
        tasks: ["Study N3 workplace terms.", "Write short business scenarios."],
      },
      {
        week: "Week 3",
        title: "Reading Speed",
        tasks: ["Read N3 passages under time pressure.", "Summarize in English and Japanese."],
      },
      {
        week: "Week 4",
        title: "N3 Checkpoint Test",
        tasks: ["Complete grammar review.", "Complete reading/listening review.", "Identify weak patterns."],
      },
    ],
    materials: [
      material(
        "n3-grammar-extended-second-half",
        "grammar",
        "N3 Grammar — さ〜わ (extended list)",
        "Second half of the N3 grammar list: ～さえ, ～たびに, ～について, ～によって, ～わけ, ～ように, evidential forms, and more. Each pattern pairs with a real example.",
        360,
        N3_GRAMMAR_EXTENDED.slice(60),
      ),
      material(
        "n3-vocab-extended-second-half",
        "vocab",
        "N3 Vocabulary — Daily life, emotions, systems (extended set)",
        "Remaining N3 vocabulary entries covering daily life, feelings, abstract reasoning, and problem descriptions.",
        360,
        N3_VOCAB_EXTENDED.slice(350),
      ),
      material("n3-core-grammar", "grammar", "N3 Core Grammar (legacy cards)", "Remaining N3 grammar patterns.", 300, N3_GRAMMAR.slice(30)),
      material("n3-core-vocab", "vocab", "N3 Core Vocabulary (legacy cards)", "Remaining N3 vocabulary.", 240, N3_VOCAB.slice(100)),
      material("n3-particle-review", "particle-drill", "N3 Particle Review", "N3-level particle and sentence logic drills.", 160, byLevel(PARTICLE_DRILLS, "N3")),
      material("n3-reading-full", "reading", "N3 Reading Full Set", "All N3 reading passages.", 200, byLevel(READING_PASSAGES, "N3")),
      material("n3-listening-full", "listening", "N3 Listening Full Set", "All N3 listening prompts.", 200, byLevel(LISTENING_PROMPTS, "N3")),
    ],
  },
  {
    id: "month-7",
    month: 7,
    title: "Month 7 — Business Japanese Entry",
    levelTarget: "N3 → BJT Foundation",
    subtitle: "Meetings, emails, phone calls, documents, workplace politeness.",
    route: "/course/checkpoints/month-7",
    estimatedHours: 65,
    immersionPromise:
      "By the end, the user can understand common workplace vocabulary and begin keigo conversion.",
    goals: [
      "Learn business vocabulary by theme.",
      "Start keigo conversion.",
      "Read business emails.",
      "Understand meeting and document language.",
    ],
    canDo: [
      "Understand 会議, 議題, 議事録, 資料, 取引先.",
      "Convert basic verbs into polite/honorific/humble forms.",
      "Read simple client emails.",
      "Respond to workplace prompts.",
    ],
    weeklyPlan: [
      {
        week: "Week 1",
        title: "Meetings",
        tasks: ["Study meeting vocabulary.", "Practice agenda/minutes vocabulary."],
      },
      {
        week: "Week 2",
        title: "Email and Phone",
        tasks: ["Study email/phone vocabulary.", "Write polite email templates."],
      },
      {
        week: "Week 3",
        title: "Documents",
        tasks: ["Study document vocabulary.", "Practice invoice/report/contract terms."],
      },
      {
        week: "Week 4",
        title: "Keigo Entry",
        tasks: ["Study irregular keigo.", "Convert plain verbs into humble forms."],
      },
    ],
    materials: [
      material(
        "business-textbook-lessons",
        "lesson",
        "Business Japanese Lessons",
        "Foundational concepts for Business Japanese and the BJT: The Business Cushion, Keigo Direction, Chart Interpretation.",
        240,
        BUSINESS_LESSONS
      ),
      material("business-vocab-entry", "business-vocab", "Business Vocabulary Entry", "Meetings, email/phone, documents, titles.", 360, BUSINESS_VOCAB.slice(0, 120)),
      material("keigo-entry", "keigo", "Keigo Entry", "Core polite, honorific, and humble transformations.", 240, KEIGO_PAIRS.slice(0, 25)),
      material("business-reading-entry", "reading", "Business Reading Entry", "BJT-style business passages and emails.", 220, byLevel(READING_PASSAGES, "N2_BJT").slice(0, 3)),
      material("business-listening-entry", "listening", "Business Listening Entry", "Workplace listening and listening-reading prompts.", 220, byLevel(LISTENING_PROMPTS, "N2_BJT").slice(0, 3)),
    ],
  },
  {
    id: "month-8",
    month: 8,
    title: "Month 8 — Business Operations",
    levelTarget: "BJT 300+ Track",
    subtitle: "Finance, reports, procedures, approvals, schedules, internal announcements.",
    route: "/course/checkpoints/month-8",
    estimatedHours: 70,
    immersionPromise:
      "By the end, the user can process realistic company notices, procedures, and business numbers.",
    goals: [
      "Understand finance and operations vocabulary.",
      "Read internal procedure announcements.",
      "Interpret dates, approvals, and conditions.",
      "Answer BJT-style comprehension questions.",
    ],
    canDo: [
      "Understand expense reimbursement notices.",
      "Read approval flow changes.",
      "Explain schedule candidates.",
      "Identify conditions in business text.",
    ],
    weeklyPlan: [
      {
        week: "Week 1",
        title: "Finance Vocabulary",
        tasks: ["Study 売上, 利益, 経費, 予算, 決算.", "Write business example sentences."],
      },
      {
        week: "Week 2",
        title: "Procedures",
        tasks: ["Read procedure passages.", "Extract rule changes and conditions."],
      },
      {
        week: "Week 3",
        title: "Approvals and Schedules",
        tasks: ["Practice meeting request emails.", "Identify acceptable dates/times."],
      },
      {
        week: "Week 4",
        title: "Business Reading Checkpoint",
        tasks: ["Complete timed reading set.", "Review wrong answers."],
      },
    ],
    materials: [
      material("business-vocab-ops", "business-vocab", "Business Operations Vocabulary", "Finance, documents, procedures, approvals.", 360, BUSINESS_VOCAB.slice(120)),
      material("keigo-ops", "keigo", "Keigo Operations", "Workplace keigo conversions.", 240, KEIGO_PAIRS.slice(25, 55)),
      material("business-reading-ops", "reading", "Business Operations Reading", "Procedure and client email passages.", 240, byLevel(READING_PASSAGES, "N2_BJT").slice(3, 6)),
      material("business-listening-ops", "listening", "Business Operations Listening", "Workplace listening prompts.", 240, byLevel(LISTENING_PROMPTS, "N2_BJT").slice(3, 6)),
    ],
  },
  {
    id: "month-9",
    month: 9,
    title: "Month 9 — BJT Data Interpretation",
    levelTarget: "BJT 350+ Track",
    subtitle: "Charts, graphs, business metrics, trend questions, numerical reasoning.",
    route: "/course/checkpoints/month-9",
    estimatedHours: 70,
    immersionPromise:
      "By the end, the user can answer BJT Part II-style chart and data questions.",
    goals: [
      "Interpret bar, line, and pie charts.",
      "Answer highest/lowest/difference/trend questions.",
      "Use business number vocabulary.",
      "Read chart descriptions in Japanese.",
    ],
    canDo: [
      "Identify highest and lowest values.",
      "Calculate differences.",
      "Explain trends.",
      "Answer chart comprehension questions.",
    ],
    weeklyPlan: [
      {
        week: "Week 1",
        title: "Chart Vocabulary",
        tasks: ["Study 売上, 利益, 増加, 減少, 割合.", "Read chart descriptions."],
      },
      {
        week: "Week 2",
        title: "Bar and Line Charts",
        tasks: ["Complete quarterly sales prompts.", "Complete visitor/profit prompts."],
      },
      {
        week: "Week 3",
        title: "Pie Charts and Shares",
        tasks: ["Practice budget and market-share questions.", "Explain percentages."],
      },
      {
        week: "Week 4",
        title: "Timed Data Drill",
        tasks: ["Complete chart prompts under time pressure.", "Review calculation mistakes."],
      },
    ],
    materials: [
      material("bjt-chart-prompts", "chart", "BJT Chart/Data Interpretation", "Chart prompts with Japanese questions and explanations.", 420, CHART_PROMPTS),
      material(
        "business-number-vocab",
        "business-vocab",
        "Business Number Vocabulary",
        "Finance, trend, and report vocabulary.",
        240,
        BUSINESS_VOCAB.filter((v) => ["finance", "documents", "meetings"].includes(v.theme || "")),
      ),
      material("bjt-reading-data", "reading", "BJT Reading: Reports and Numbers", "Business passages involving reports and figures.", 240, byLevel(READING_PASSAGES, "N2_BJT")),
    ],
  },
  {
    id: "month-10",
    month: 10,
    title: "Month 10 — Keigo and Response Production",
    levelTarget: "BJT 375+ Track",
    subtitle: "Humble language, honorific language, client responses, workplace judgment.",
    route: "/course/checkpoints/month-10",
    estimatedHours: 75,
    immersionPromise:
      "By the end, the user can recognize and produce core polite business responses.",
    goals: [
      "Master common irregular keigo.",
      "Recognize humble vs honorific direction.",
      "Write client-facing responses.",
      "Improve professional tone.",
    ],
    canDo: [
      "Use 伺う, 拝見する, 申し上げる, いただく.",
      "Avoid using honorific language for your own actions.",
      "Respond politely to client requests.",
      "Understand business email nuance.",
    ],
    weeklyPlan: [
      {
        week: "Week 1",
        title: "Irregular Keigo",
        tasks: ["Study top irregular forms.", "Convert plain forms to humble/honorific."],
      },
      {
        week: "Week 2",
        title: "Client Response Patterns",
        tasks: ["Practice email responses.", "Use お世話になっております and ご確認ください correctly."],
      },
      {
        week: "Week 3",
        title: "Workplace Judgment",
        tasks: ["Choose appropriate response by role/status.", "Fix overly casual sentences."],
      },
      {
        week: "Week 4",
        title: "Production Checkpoint",
        tasks: ["Write five business replies.", "Review keigo direction mistakes."],
      },
    ],
    materials: [
      material("keigo-full", "keigo", "Keigo Full Drill", "All available keigo conversion pairs.", 420, KEIGO_PAIRS),
      material("business-response-vocab", "business-vocab", "Response Vocabulary", "Email, phone, documents, clients, titles.", 300, BUSINESS_VOCAB),
      material("business-email-reading", "reading", "Business Email Reading", "Client request and procedure passages.", 260, byLevel(READING_PASSAGES, "N2_BJT")),
      material("business-listening-response", "listening", "Business Response Listening", "Workplace listening prompts.", 260, byLevel(LISTENING_PROMPTS, "N2_BJT")),
    ],
  },
  {
    id: "month-11",
    month: 11,
    title: "Month 11 — BJT 400+ Simulation",
    levelTarget: "BJT 400+ Track",
    subtitle: "Integrated reading, listening, business judgment, charts, and response speed.",
    route: "/course/checkpoints/month-11",
    estimatedHours: 80,
    immersionPromise:
      "By the end, the user is doing integrated BJT-style practice rather than isolated lessons.",
    goals: [
      "Combine reading, listening, charts, vocabulary, and keigo.",
      "Improve speed and accuracy.",
      "Practice realistic business context.",
      "Build test endurance.",
    ],
    canDo: [
      "Handle multi-part business prompts.",
      "Read client emails quickly.",
      "Interpret charts under time pressure.",
      "Choose appropriate workplace responses.",
    ],
    weeklyPlan: [
      {
        week: "Week 1",
        title: "Integrated Business Reading",
        tasks: ["Complete all BJT readings.", "Summarize each passage."],
      },
      {
        week: "Week 2",
        title: "Integrated Listening",
        tasks: ["Complete BJT listening prompts.", "Answer without transcript first."],
      },
      {
        week: "Week 3",
        title: "Integrated Charts",
        tasks: ["Complete all chart prompts.", "Review trend words and calculations."],
      },
      {
        week: "Week 4",
        title: "Mock Checkpoint",
        tasks: ["Complete mixed timed set.", "Log weak areas.", "Repeat failed items."],
      },
    ],
    materials: [
      material("bjt-reading-sim", "reading", "BJT Reading Simulation", "All BJT-style business reading passages.", 300, byLevel(READING_PASSAGES, "N2_BJT")),
      material("bjt-listening-sim", "listening", "BJT Listening Simulation", "All BJT listening/listening-reading prompts.", 300, byLevel(LISTENING_PROMPTS, "N2_BJT")),
      material("bjt-chart-sim", "chart", "BJT Chart Simulation", "All chart prompts.", 300, CHART_PROMPTS),
      material("bjt-keigo-sim", "keigo", "BJT Keigo Simulation", "All keigo conversion pairs.", 240, KEIGO_PAIRS),
      material("bjt-vocab-sim", "business-vocab", "BJT Vocabulary Simulation", "All business vocabulary.", 300, BUSINESS_VOCAB),
      material(
        "n2-grammar-bridge",
        "grammar",
        "Toward N2 — Grammar Bridge (first half)",
        "First 100 N2 grammar patterns drawn from the Japanesetest4you N2 list. Used to bridge from BJT 400+ into JLPT N2 competency.",
        360,
        N2_GRAMMAR.slice(0, 100),
      ),
      material(
        "n2-vocab-bridge",
        "vocab",
        "Toward N2 — Vocabulary Bridge (first set)",
        "First 500 N2 vocabulary entries (abstract, societal, work, news). Read, don't just memorize.",
        360,
        N2_VOCAB.slice(0, 500),
      ),
    ],
  },
  {
    id: "month-12",
    month: 12,
    title: "Month 12 — Final JLPT N2 + BJT 420+ Consolidation",
    levelTarget: "JLPT N2 / BJT J2 420+",
    subtitle: "Final review across N5→N2, plus BJT business Japanese simulation and weak-point repair.",
    route: "/course/checkpoints/month-12",
    estimatedHours: 80,
    immersionPromise:
      "By the end, the user has a complete review path from beginner foundation through JLPT N2 grammar/vocab and BJT-ready business Japanese.",
    goals: [
      "Repair weak points from N5/N4/N3.",
      "Cover the full N2 grammar and vocabulary lists.",
      "Retake failed BJT drills.",
      "Build speed and confidence for JLPT N2 and BJT J2.",
      "Produce polished business Japanese output.",
    ],
    canDo: [
      "Review any checkpoint by clicking back into it.",
      "Use the full course as a living study workspace.",
      "Handle N2 grammar, N2 vocab, business vocab, keigo, charts, reading, and listening together.",
      "Sit JLPT N2 mocks and BJT practice with confidence.",
    ],
    weeklyPlan: [
      {
        week: "Week 1",
        title: "Foundation Repair",
        tasks: ["Review N5/N4 grammar mistakes.", "Redo particle drills."],
      },
      {
        week: "Week 2",
        title: "N3 Repair",
        tasks: ["Review N3 grammar.", "Redo N3 readings/listening."],
      },
      {
        week: "Week 3",
        title: "BJT Repair",
        tasks: ["Review business vocab.", "Redo keigo and chart prompts."],
      },
      {
        week: "Week 4",
        title: "Final Integrated Review",
        tasks: ["Complete mixed final set.", "Write business responses.", "Create next study plan."],
      },
    ],
    materials: [
      material("final-foundation-review", "grammar", "Final Grammar Review (N5 + N4 + N3)", "All grammar patterns from N5, N4 and N3 combined.", 600, [
        ...N5_GRAMMAR,
        ...N4_GRAMMAR,
        ...N3_GRAMMAR,
      ]),
      material(
        "final-n3-extended-grammar",
        "grammar",
        "Final N3 Extended Grammar (full list)",
        "All 119 N3 grammar patterns from the japanesetest4you N3 grammar list, with authentic example sentences.",
        360,
        [...N3_GRAMMAR_EXTENDED],
      ),
      material(
        "final-n2-grammar",
        "grammar",
        "Final N2 Grammar (full list)",
        "All 200+ N2 grammar patterns with meaning + romaji. Primary exam prep material for JLPT N2.",
        420,
        [...N2_GRAMMAR],
      ),
      material("final-vocab-review", "vocab", "Final Vocabulary Review (N5 + N4 + N3 + Business)", "All legacy vocabulary entries combined.", 420, [
        ...N5_VOCAB,
        ...N4_VOCAB,
        ...N3_VOCAB,
        ...BUSINESS_VOCAB,
      ]),
      material(
        "final-n3-extended-vocab",
        "vocab",
        "Final N3 Extended Vocabulary (full list)",
        "All 700+ entries from the Migii N3 vocabulary list.",
        360,
        [...N3_VOCAB_EXTENDED],
      ),
      material(
        "final-n2-vocab",
        "vocab",
        "Final N2 Vocabulary (full list)",
        "All 1,500+ N2 vocabulary entries. Primary exam prep material for JLPT N2 reading and listening.",
        480,
        [...N2_VOCAB],
      ),
      material("final-particle-review", "particle-drill", "Final Particle Review", "All particle drills.", 240, [...PARTICLE_DRILLS]),
      material("final-reading-review", "reading", "Final Reading Review", "All reading passages.", 360, [...READING_PASSAGES]),
      material("final-listening-review", "listening", "Final Listening Review", "All listening prompts.", 360, [...LISTENING_PROMPTS]),
      material("final-chart-review", "chart", "Final Chart Review", "All BJT chart prompts.", 240, [...CHART_PROMPTS]),
      material("final-keigo-review", "keigo", "Final Keigo Review", "All keigo pairs.", 240, [...KEIGO_PAIRS]),
      material(
        "final-kanji-review",
        "kanji",
        "Final Kanji Review (N5 + N4 — 200+ kanji)",
        "Every kanji from both the N5 and N4 Nihongo Library kanji books, in source order. Use this as your end-of-year readback checkpoint before diving into N3 kanji.",
        480,
        [...N5_KANJI, ...N4_KANJI],
      ),
    ],
  },
];

export const COURSE_CHECKPOINTS: MonthlyCheckpoint[] = BASE_COURSE_CHECKPOINTS.map(
  addCasualConversationMaterial,
);

function addCasualConversationMaterial(checkpoint: MonthlyCheckpoint): MonthlyCheckpoint {
  const lessons = casualLessonsForMonth(checkpoint.month);
  if (lessons.length === 0) return checkpoint;

  return {
    ...checkpoint,
    subtitle: `${checkpoint.subtitle} Includes a friendly conversation lane for normal speech.`,
    materials: [
      ...checkpoint.materials,
      material(
        `${checkpoint.id}-casual-conversation`,
        "conversation",
        `Friendly Conversation Lab - Month ${checkpoint.month}`,
        "Normal friend, classmate, coworker, and everyday conversation practice for English speakers. Each lesson includes dialogue, natural phrases, register notes, repair moves, roleplay tasks, and quick checks.",
        lessons.reduce((sum, lesson) => sum + 35 + lesson.dialogue.length * 4, 0),
        lessons,
      ),
    ],
  };
}

export function getCheckpointById(id: string): MonthlyCheckpoint | undefined {
  return COURSE_CHECKPOINTS.find((checkpoint) => checkpoint.id === id);
}
