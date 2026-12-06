import type {
  LearningModule,
  LearningStage,
  LessonStep,
  QuizQuestion,
  SkillType,
} from "@/lib/learning/types";
import { n5ParticlesCore } from "./n5-particles-core";
import {
  CASUAL_CONVERSATION_TRACK,
  type CasualConversationLesson,
} from "@/data/content";

type Example = NonNullable<LessonStep["examples"]>[number];
type RevealItem = NonNullable<LessonStep["revealItems"]>[number];
type Comparison = NonNullable<LessonStep["comparison"]>;
type Builder = NonNullable<LessonStep["sentenceBuilder"]>;

type CoachModuleSeed = {
  id: string;
  title: string;
  stage: LearningStage;
  skill: SkillType;
  estimatedMinutes: number;
  description: string;
  coachFocus: string;
  unlockAfter?: string[];
  tags: string[];
  checkpointHref?: string;
  textbookLabel: string;
  plainMeaning: string;
  mentalModel: string;
  englishMistake: string;
  pattern: string;
  examples: Example[];
  comparison: Comparison;
  mistakeTrap: {
    wrong: string;
    better: string;
    why: string;
  };
  reveal: {
    japanese: string;
    reading: string;
    english: string;
    items: RevealItem[];
  };
  builder: Builder;
  drill: QuizQuestion;
  quiz: QuizQuestion[];
};

export const stageOrder: LearningStage[] = [
  "N5",
  "SLANG_KANSAI",
  "N4",
  "BRIDGE",
  "N3",
  "N2",
  "BJT_400",
];

export const stageMeta: Record<
  LearningStage,
  { label: string; shortLabel: string; accent: string; description: string }
> = {
  N5: {
    label: "N5 Foundation",
    shortLabel: "N5",
    accent: "cyan",
    description: "Kana, sentence order, core particles, polite basics, and first active recall.",
  },
  N4: {
    label: "N4 Control",
    shortLabel: "N4",
    accent: "emerald",
    description: "Casual Japanese, connectors, conditionals, potential form, and daily-life nuance.",
  },
  SLANG_KANSAI: {
    label: "Slang and Kansai-ben Bridge",
    shortLabel: "Slang",
    accent: "pink",
    description: "Recognition-first casual speech, contractions, youth slang, and Kansai-ben before formal N4 control.",
  },
  BRIDGE: {
    label: "N4 to N3 Bridge",
    shortLabel: "Bridge",
    accent: "amber",
    description: "Turn textbook grammar into paragraph reading, listening logic, and natural linking.",
  },
  N3: {
    label: "N3 Real Japanese",
    shortLabel: "N3",
    accent: "purple",
    description: "Purpose, expectation, passive/causative, abstract grammar, and longer passages.",
  },
  N2: {
    label: "N2 Formal Japanese",
    shortLabel: "N2",
    accent: "rose",
    description: "Written grammar, formal connectors, implication, obligation, and dense reading.",
  },
  BJT_400: {
    label: "BJT 400+ and Keigo",
    shortLabel: "BJT",
    accent: "orange",
    description: "Keigo, business email, chart interpretation, workplace response, and BJT J2 habits.",
  },
};

function coachModule(seed: CoachModuleSeed): LearningModule {
  return {
    id: seed.id,
    title: seed.title,
    stage: seed.stage,
    skill: seed.skill,
    estimatedMinutes: seed.estimatedMinutes,
    description: seed.description,
    coachFocus: seed.coachFocus,
    unlockAfter: seed.unlockAfter,
    tags: seed.tags,
    checkpointHref: seed.checkpointHref,
    steps: [
      {
        id: `${seed.id}-intro`,
        type: "intro",
        title: "What textbooks call it vs what it feels like",
        body: seed.description,
        conceptTags: seed.tags,
        bullets: [
          `Textbook label: ${seed.textbookLabel}`,
          `Plain English feel: ${seed.plainMeaning}`,
          `American learner trap: ${seed.englishMistake}`,
          `Coach model: ${seed.mentalModel}`,
        ],
      },
      {
        id: `${seed.id}-bridge`,
        type: "englishBridge",
        title: "English intuition first",
        body: seed.mentalModel,
        examples: seed.examples.slice(0, 1),
        breakdown: seed.examples[0]
          ? [
              { part: seed.examples[0].japanese, meaning: seed.examples[0].english },
              { part: "What to notice", meaning: seed.examples[0].note ?? seed.plainMeaning },
            ]
          : undefined,
      },
      {
        id: `${seed.id}-pattern`,
        type: "pattern",
        title: "Pattern you can reuse",
        body: seed.plainMeaning,
        pattern: seed.pattern,
        examples: seed.examples,
      },
      {
        id: `${seed.id}-contrast`,
        type: "contrast",
        title: "Contrast that prevents false confidence",
        body:
          "Do not learn this as an isolated flashcard. Learn it against the nearby form that Americans usually confuse with it.",
        comparison: seed.comparison,
      },
      {
        id: `${seed.id}-mistake`,
        type: "mistakeTrap",
        title: "Mistake trap",
        body: seed.englishMistake,
        examples: [
          {
            japanese: seed.mistakeTrap.wrong,
            english: "Wrong instinct",
            note: seed.mistakeTrap.why,
          },
          {
            japanese: seed.mistakeTrap.better,
            english: "Better Japanese",
            note: "Use the Japanese mental model, not a direct English translation.",
          },
        ],
      },
      {
        id: `${seed.id}-reveal`,
        type: "tapReveal",
        title: "Tap reveal: sentence anatomy",
        body: "Open each chunk and say what job it has before moving on.",
        japanese: seed.reveal.japanese,
        reading: seed.reveal.reading,
        english: seed.reveal.english,
        revealItems: seed.reveal.items,
      },
      {
        id: `${seed.id}-builder`,
        type: "sentenceBuilder",
        title: "Build it from tiles",
        body: "Drag-free sentence building. Tap tiles in order, then check the logic.",
        sentenceBuilder: seed.builder,
      },
      {
        id: `${seed.id}-drill`,
        type: "microDrill",
        title: "Micro-drill",
        body: "One quick check before the final quiz.",
        drill: seed.drill,
      },
      {
        id: `${seed.id}-checkpoint`,
        type: "checkpoint",
        title: "Coach summary",
        body: "Lock this in before the final quiz.",
        bullets: [
          seed.plainMeaning,
          seed.mentalModel,
          `If you feel tempted to translate word-for-word: ${seed.englishMistake}`,
          "In the full material workspace, repeat this with fresh examples until it feels automatic.",
        ],
      },
    ],
    quiz: seed.quiz,
  };
}

const n5KanaSoundMap = coachModule({
  id: "n5-kana-sound-map",
  title: "N5 Kana Sound Map: Hiragana and Katakana Without Romaji",
  stage: "N5",
  skill: "kana",
  estimatedMinutes: 22,
  description:
    "Build kana as a sound system first, so Japanese stops looking like decorative symbols and starts sounding readable.",
  coachFocus:
    "Americans often learn kana as visual flashcards. This module ties each symbol to mouth position, rhythm, and real beginner words.",
  tags: ["kana", "hiragana", "katakana", "sound-system"],
  checkpointHref: "/course/checkpoints/month-1#material-kana-guides",
  textbookLabel: "Hiragana and katakana charts",
  plainMeaning: "Kana are sound blocks. Read them by sound, not by English spelling.",
  mentalModel:
    "Treat kana like piano keys for Japanese sounds. Press one key, get one steady mora: か is ka, not 'kah' plus English stress.",
  englishMistake:
    "Using romaji habits like English vowels, heavy stress, or silent letters. Japanese kana are short, even beats.",
  pattern: "one kana = one mora beat",
  examples: [
    {
      japanese: "あめ",
      reading: "あめ",
      english: "rain / candy",
      note: "Two even beats: a-me. Do not stretch it like English.",
    },
    {
      japanese: "コーヒー",
      reading: "コーヒー",
      english: "coffee",
      note: "The long vowel mark holds the sound: koo-hii.",
    },
    {
      japanese: "きって",
      reading: "きって",
      english: "stamp",
      note: "Small っ creates a held stop before て.",
    },
  ],
  comparison: {
    leftLabel: "Hiragana",
    leftText: "Native Japanese grammar endings, particles, and many beginner words.",
    rightLabel: "Katakana",
    rightText: "Loanwords, names, menus, brands, technical terms, and many BJT workplace words.",
  },
  mistakeTrap: {
    wrong: "し = shi, ツ = tsu, ソ = so, ン = n treated as random shapes",
    better: "Compare stroke direction and sound aloud: シ/ツ, ソ/ン",
    why: "Visual-only study collapses similar shapes. Sound plus stroke direction keeps them separate.",
  },
  reveal: {
    japanese: "私はコーヒーを飲みます。",
    reading: "わたし は コーヒー を のみます。",
    english: "I drink coffee.",
    items: [
      { label: "わたし", content: "Hiragana word. Read as three even beats: wa-ta-shi." },
      { label: "コーヒー", content: "Katakana loanword. Long vowels matter: koo-hii." },
      { label: "を", content: "Particle written を, pronounced o in modern speech." },
      { label: "飲みます", content: "Kanji plus kana ending. Furigana helps until the reading sticks." },
    ],
  },
  builder: {
    prompt: "Build: I drink coffee.",
    english: "I drink coffee.",
    tiles: ["私", "は", "コーヒー", "を", "飲みます"],
    correctOrder: ["私", "は", "コーヒー", "を", "飲みます"],
    explanation: "The kana and katakana pieces are part of a full sentence, not isolated chart items.",
  },
  drill: {
    id: "n5-kana-drill-1",
    conceptTags: ["kana", "long-vowels"],
    prompt: "What does the long vowel mark do in コーヒー?",
    choices: [
      { id: "a", text: "It makes the previous vowel longer" },
      { id: "b", text: "It makes the word polite" },
      { id: "c", text: "It means the next kana is silent" },
      { id: "d", text: "It changes katakana into hiragana" },
    ],
    correctChoiceId: "a",
    explanation: "Correct. ー holds the previous vowel sound longer.",
  },
  quiz: [
    {
      id: "q1",
      conceptTags: ["kana"],
      prompt: "Best mental model for kana?",
      choices: [
        { id: "a", text: "English letters with Japanese fonts" },
        { id: "b", text: "Sound blocks with steady beats" },
        { id: "c", text: "Kanji radicals" },
        { id: "d", text: "Random symbols to memorize silently" },
      ],
      correctChoiceId: "b",
      explanation: "Kana are sound blocks. Reading aloud is part of learning them.",
    },
    {
      id: "q2",
      conceptTags: ["katakana"],
      prompt: "Which script is most common for loanwords like coffee and email?",
      choices: [
        { id: "a", text: "Hiragana" },
        { id: "b", text: "Katakana" },
        { id: "c", text: "Romaji" },
        { id: "d", text: "Furigana" },
      ],
      correctChoiceId: "b",
      explanation: "Katakana is the main script for loanwords, names, brands, and many modern business terms.",
    },
    {
      id: "q3",
      conceptTags: ["small-tsu"],
      prompt: "What does small っ usually signal?",
      choices: [
        { id: "a", text: "A held stop / double consonant" },
        { id: "b", text: "A question" },
        { id: "c", text: "A noun connector" },
        { id: "d", text: "A long vowel" },
      ],
      correctChoiceId: "a",
      explanation: "Small っ creates a held stop before the next consonant, as in きって.",
    },
  ],
});

const n5SentenceOrder = coachModule({
  id: "n5-sentence-order",
  title: "N5 Sentence Order: Topic, Details, Action",
  stage: "N5",
  skill: "grammar",
  estimatedMinutes: 20,
  description:
    "Learn the sentence spine that makes N5 grammar, particles, and self-introductions fit together.",
  coachFocus:
    "English speakers chase subject-verb-object order. Japanese usually builds a frame, labels details, then lands on the action.",
  unlockAfter: ["n5-kana-sound-map"],
  tags: ["sentence-order", "topic", "verb-final"],
  checkpointHref: "/course/checkpoints/month-1#material-beginner-guides",
  textbookLabel: "Japanese word order",
  plainMeaning: "Japanese is usually topic/detail/action, with the verb or です at the end.",
  mentalModel:
    "Think of Japanese like setting the table before serving the main action. The final verb tells you what happened.",
  englishMistake:
    "Trying to translate in English order and panicking before the final verb arrives.",
  pattern: "Topic は Time に Place で Object を Verb",
  examples: [
    {
      japanese: "私は毎朝家で日本語を勉強します。",
      reading: "わたし は まいあさ いえ で にほんご を べんきょうします。",
      english: "I study Japanese at home every morning.",
      note: "The action comes last. Everything before it is labeled context.",
    },
    {
      japanese: "田中さんは明日学校に行きます。",
      reading: "たなかさん は あした がっこう に いきます。",
      english: "Tanaka will go to school tomorrow.",
      note: "に marks the destination. 行きます is the final action.",
    },
    {
      japanese: "今日は図書館で本を読みます。",
      reading: "きょう は としょかん で ほん を よみます。",
      english: "Today I will read a book at the library.",
      note: "今日は sets the frame: as for today.",
    },
  ],
  comparison: {
    leftLabel: "English",
    leftText: "Subject first, verb early: I study Japanese at home.",
    rightLabel: "Japanese",
    rightText: "Context first, action last: I-topic home-at Japanese-object study.",
  },
  mistakeTrap: {
    wrong: "私は勉強します日本語を。",
    better: "私は日本語を勉強します。",
    why: "English wants the verb early. Japanese puts the object before the action and uses を to label it.",
  },
  reveal: {
    japanese: "私は毎晩部屋で日本語を聞きます。",
    reading: "わたし は まいばん へや で にほんご を ききます。",
    english: "I listen to Japanese in my room every night.",
    items: [
      { label: "私 は", content: "Topic: as for me." },
      { label: "毎晩", content: "Time: every night." },
      { label: "部屋 で", content: "Action location: in my room." },
      { label: "日本語 を", content: "Object: Japanese is what is listened to." },
      { label: "聞きます", content: "Final action: listen." },
    ],
  },
  builder: {
    prompt: "Build: I read a book at school.",
    english: "I read a book at school.",
    tiles: ["私", "は", "学校", "で", "本", "を", "読みます"],
    correctOrder: ["私", "は", "学校", "で", "本", "を", "読みます"],
    explanation: "学校で labels where the action happens. 本を labels what receives the action.",
  },
  drill: {
    id: "n5-order-drill-1",
    conceptTags: ["sentence-order"],
    prompt: "Which sentence best matches Japanese basic order?",
    choices: [
      { id: "a", text: "私は本を読みます。" },
      { id: "b", text: "私は読みます本を。" },
      { id: "c", text: "読みます私は本を。" },
      { id: "d", text: "本私は読みますを。" },
    ],
    correctChoiceId: "a",
    explanation: "Correct. Topic, object, action: 私は 本を 読みます。",
  },
  quiz: [
    {
      id: "q1",
      conceptTags: ["verb-final"],
      prompt: "What usually carries the main action at the end of a Japanese sentence?",
      choices: [
        { id: "a", text: "The first noun" },
        { id: "b", text: "The final verb or です" },
        { id: "c", text: "Romaji" },
        { id: "d", text: "The topic marker only" },
      ],
      correctChoiceId: "b",
      explanation: "The final verb or です usually lands the main meaning.",
    },
    {
      id: "q2",
      conceptTags: ["sentence-order", "を"],
      prompt: "Build the core idea: I read a book.",
      choices: [
        { id: "a", text: "私は本を読みます。" },
        { id: "b", text: "私は読みます本を。" },
        { id: "c", text: "本は私を読みます。" },
        { id: "d", text: "読みます本私は。" },
      ],
      correctChoiceId: "a",
      explanation: "私は sets topic, 本を labels the object, 読みます gives the action.",
    },
    {
      id: "q3",
      conceptTags: ["で", "location"],
      prompt: "In 図書館で勉強します, what does で do?",
      choices: [
        { id: "a", text: "Marks where the action happens" },
        { id: "b", text: "Marks possession" },
        { id: "c", text: "Makes a question" },
        { id: "d", text: "Means and" },
      ],
      correctChoiceId: "a",
      explanation: "で marks the location where an action takes place.",
    },
  ],
});

const n5TeFormFoundation = coachModule({
  id: "n5-te-form-foundation",
  title: "N5 Te-form Foundation: Requests and Linked Actions",
  stage: "N5",
  skill: "grammar",
  estimatedMinutes: 24,
  description:
    "Learn why て-form is the door to requests, permissions, rules, and natural sentence linking.",
  coachFocus:
    "Do not memorize て-form as a chart only. Treat it as the connector form that lets verbs attach to helpful endings.",
  unlockAfter: ["n5-particles-core"],
  tags: ["て-form", "requests", "permissions", "rules"],
  checkpointHref: "/course/checkpoints/month-3#material-n5-grammar",
  textbookLabel: "Verb te-form",
  plainMeaning: "The て form connects a verb to what comes next.",
  mentalModel:
    "Think of て like a hook. 食べて can hook into ください, もいいです, はいけません, or another action.",
  englishMistake:
    "Treating て as a tense. It is not past or present by itself. It waits for the next piece.",
  pattern: "Verbて + ください / もいいです / はいけません",
  examples: [
    {
      japanese: "名前を書いてください。",
      reading: "なまえ を かいて ください。",
      english: "Please write your name.",
      note: "書いて hooks into ください to make a request.",
    },
    {
      japanese: "ここで写真を撮ってもいいです。",
      reading: "ここ で しゃしん を とっても いい です。",
      english: "It is okay to take photos here.",
      note: "撮って hooks into もいいです for permission.",
    },
    {
      japanese: "ここで食べてはいけません。",
      reading: "ここ で たべて は いけません。",
      english: "You must not eat here.",
      note: "てはいけません creates a rule or prohibition.",
    },
  ],
  comparison: {
    leftLabel: "ます form",
    leftText: "Polite sentence ending: 食べます, 飲みます, 書きます.",
    rightLabel: "て form",
    rightText: "Connector form: 食べて, 飲んで, 書いて. It needs the next piece.",
  },
  mistakeTrap: {
    wrong: "名前を書きますください。",
    better: "名前を書いてください。",
    why: "ください attaches to the connector form, not the polite ます form.",
  },
  reveal: {
    japanese: "この紙に住所を書いてください。",
    reading: "この かみ に じゅうしょ を かいて ください。",
    english: "Please write your address on this paper.",
    items: [
      { label: "この紙 に", content: "The target surface: on this paper." },
      { label: "住所 を", content: "The thing being written: address." },
      { label: "書いて", content: "て-form hook of 書く." },
      { label: "ください", content: "Please do it." },
    ],
  },
  builder: {
    prompt: "Build: Please drink water.",
    english: "Please drink water.",
    tiles: ["水", "を", "飲んで", "ください"],
    correctOrder: ["水", "を", "飲んで", "ください"],
    explanation: "飲んで is the て-form hook. ください makes it a request.",
  },
  drill: {
    id: "n5-te-drill-1",
    conceptTags: ["て-form", "requests"],
    prompt: "Choose the natural request: Please read this.",
    choices: [
      { id: "a", text: "これを読みますください。" },
      { id: "b", text: "これを読んでください。" },
      { id: "c", text: "これを読むください。" },
      { id: "d", text: "これを読んだください。" },
    ],
    correctChoiceId: "b",
    explanation: "Correct. 読んでください uses て-form plus ください.",
  },
  quiz: [
    {
      id: "q1",
      conceptTags: ["て-form"],
      prompt: "What is the best mental model for て-form?",
      choices: [
        { id: "a", text: "A connector/hook form" },
        { id: "b", text: "Only past tense" },
        { id: "c", text: "Only a question form" },
        { id: "d", text: "A noun connector" },
      ],
      correctChoiceId: "a",
      explanation: "て-form connects a verb to another expression.",
    },
    {
      id: "q2",
      conceptTags: ["requests"],
      prompt: "Which ending makes a request?",
      choices: [
        { id: "a", text: "てください" },
        { id: "b", text: "の" },
        { id: "c", text: "が" },
        { id: "d", text: "より" },
      ],
      correctChoiceId: "a",
      explanation: "てください means please do the action.",
    },
    {
      id: "q3",
      conceptTags: ["rules"],
      prompt: "What does てはいけません usually express?",
      choices: [
        { id: "a", text: "Permission" },
        { id: "b", text: "Prohibition / must not" },
        { id: "c", text: "Possession" },
        { id: "d", text: "A past experience" },
      ],
      correctChoiceId: "b",
      explanation: "てはいけません means the action is not allowed.",
    },
  ],
});

const slangCasualSurvival = coachModule({
  id: "slang-casual-survival",
  title: "Slang Bridge: Casual Japanese You Recognize Before You Use",
  stage: "SLANG_KANSAI",
  skill: "mixed",
  estimatedMinutes: 26,
  description:
    "Learn the casual contractions and everyday slang Americans hear in shows, YouTube, friends, and messages without accidentally using them in formal settings.",
  coachFocus:
    "This is recognition-first. Understand casual Japanese early, but keep your own output clean until you know the relationship and setting.",
  unlockAfter: ["n5-te-form-foundation"],
  tags: ["slang", "casual", "contractions", "recognition", "tone"],
  checkpointHref: "/course/checkpoints/month-3#material-n5-lessons",
  textbookLabel: "Casual speech and slang",
  plainMeaning:
    "Casual Japanese compresses grammar, drops particles, and changes tone. It is not just 'informal textbook Japanese.'",
  mentalModel:
    "Think of slang as weather: it tells you the social climate. Recognize it before you copy it.",
  englishMistake:
    "Americans often hear slang and immediately reuse it everywhere, which can sound rude, childish, or overly familiar.",
  pattern: "polite base -> plain form -> contraction/slang by context",
  examples: [
    {
      japanese: "何してるの？",
      reading: "なに してる の？",
      english: "What are you doing?",
      note: "しています becomes している, then often compresses to してる.",
    },
    {
      japanese: "めっちゃおいしい。",
      reading: "めっちゃ おいしい。",
      english: "It is super good.",
      note: "めっちゃ is common casual intensifier. Not for formal reports.",
    },
    {
      japanese: "それ、やばいね。",
      reading: "それ、やばい ね。",
      english: "That is crazy / intense / awesome / bad, depending on context.",
      note: "やばい is context-heavy. Do not translate it as one fixed English word.",
    },
  ],
  comparison: {
    leftLabel: "Polite safe output",
    leftText: "何をしていますか。おいしいです。大変ですね。Good for school, work, strangers.",
    rightLabel: "Casual recognition",
    rightText: "何してるの？めっちゃおいしい。やばいね。Good to recognize with friends/media.",
  },
  mistakeTrap: {
    wrong: "先生、この説明めっちゃやばいです。",
    better: "先生、この説明はとても分かりやすいです。",
    why: "Slang plus teacher/formal context can sound too casual. Use とても and precise adjectives.",
  },
  reveal: {
    japanese: "昨日の動画、めっちゃ面白かったけど、少し難しかった。",
    reading: "きのう の どうが、めっちゃ おもしろかった けど、すこし むずかしかった。",
    english: "Yesterday's video was really interesting, but a little difficult.",
    items: [
      { label: "昨日の動画", content: "The video connected to yesterday." },
      { label: "めっちゃ", content: "Casual intensifier: super/really." },
      { label: "面白かった", content: "Past い-adjective: was interesting." },
      { label: "けど", content: "Casual soft contrast: but/though." },
      { label: "少し難しかった", content: "A little difficult." },
    ],
  },
  builder: {
    prompt: "Build: What are you doing?",
    english: "What are you doing?",
    tiles: ["何", "してる", "の"],
    correctOrder: ["何", "してる", "の"],
    explanation:
      "してる is a casual contraction of している. Add の for a casual explanatory question.",
  },
  drill: {
    id: "slang-casual-drill-1",
    conceptTags: ["slang", "tone"],
    prompt: "Which sentence is safest for a teacher or workplace setting?",
    choices: [
      { id: "a", text: "この説明はとても分かりやすいです。" },
      { id: "b", text: "この説明めっちゃやばい。" },
      { id: "c", text: "先生、何してるの？" },
      { id: "d", text: "これ、マジでウケる。" },
    ],
    correctChoiceId: "a",
    explanation:
      "Correct. It is polite, precise, and safe. The others are casual/slang-heavy.",
  },
  quiz: [
    {
      id: "q1",
      conceptTags: ["してる", "contractions"],
      prompt: "してる is usually a casual contraction of...",
      choices: [
        { id: "a", text: "している" },
        { id: "b", text: "しますでした" },
        { id: "c", text: "したいのです" },
        { id: "d", text: "しませんでした only" },
      ],
      correctChoiceId: "a",
      explanation: "している often contracts to してる in casual speech.",
    },
    {
      id: "q2",
      conceptTags: ["めっちゃ"],
      prompt: "めっちゃ usually means...",
      choices: [
        { id: "a", text: "super / really, casually" },
        { id: "b", text: "therefore, formally" },
        { id: "c", text: "direct object marker" },
        { id: "d", text: "humble keigo" },
      ],
      correctChoiceId: "a",
      explanation: "めっちゃ is a casual intensifier.",
    },
    {
      id: "q3",
      conceptTags: ["tone"],
      prompt: "Best rule for slang at this level?",
      choices: [
        { id: "a", text: "Recognize first; use carefully by relationship and setting" },
        { id: "b", text: "Use it with every teacher and customer" },
        { id: "c", text: "Ignore it completely because it is not in textbooks" },
        { id: "d", text: "Replace all polite speech with slang" },
      ],
      correctChoiceId: "a",
      explanation:
        "Slang is essential for listening and media, but output depends on relationship and setting.",
    },
  ],
});

const kansaiBenFoundation = coachModule({
  id: "kansai-ben-foundation",
  title: "Kansai-ben Foundation: や, へん, ちゃう, あかん",
  stage: "SLANG_KANSAI",
  skill: "dialect",
  estimatedMinutes: 30,
  description:
    "Recognize high-frequency Kansai-ben patterns so Osaka/Kyoto/Kansai speech, comedy, food videos, and friends are less opaque.",
  coachFocus:
    "Learn Kansai-ben as a listening and culture bridge first. For JLPT and BJT output, keep standard Japanese unless the situation clearly invites dialect.",
  unlockAfter: ["slang-casual-survival"],
  tags: ["Kansai-ben", "dialect", "や", "へん", "ちゃう", "あかん"],
  checkpointHref: "/course/checkpoints/month-3#material-n5-listening",
  textbookLabel: "Kansai dialect basics",
  plainMeaning:
    "Kansai-ben changes common endings and everyday words: だ becomes や, ない often becomes へん, 違う becomes ちゃう, and だめ becomes あかん.",
  mentalModel:
    "Map Kansai-ben back to standard Japanese first. Do not translate directly to English until you identify the standard equivalent.",
  englishMistake:
    "Hearing Kansai-ben as entirely new grammar instead of a systematic variation of forms you already know.",
  pattern: "standard form -> Kansai form -> meaning",
  examples: [
    {
      japanese: "これは本や。",
      reading: "これ は ほん や。",
      english: "This is a book.",
      note: "や often maps to だ in casual standard Japanese.",
    },
    {
      japanese: "分からへん。",
      reading: "わからへん。",
      english: "I do not understand.",
      note: "へん often maps to ない in negative forms.",
    },
    {
      japanese: "それはちゃう。",
      reading: "それ は ちゃう。",
      english: "That is different / that is not right.",
      note: "ちゃう maps to 違う.",
    },
  ],
  comparison: {
    leftLabel: "Standard Japanese",
    leftText: "これは本だ。分からない。それは違う。だめ。",
    rightLabel: "Kansai-ben",
    rightText: "これは本や。分からへん。それはちゃう。あかん。",
  },
  mistakeTrap: {
    wrong: "Using ちゃう or あかん in a BJT customer apology.",
    better: "Use standard polite Japanese: 違います / できません / 申し訳ございません。",
    why: "Dialect can be friendly, funny, or regional. It is not the default for formal business output.",
  },
  reveal: {
    japanese: "それはちゃうで。ここではあかん。",
    reading: "それ は ちゃう で。ここ では あかん。",
    english: "That is not right. You cannot do that here.",
    items: [
      { label: "ちゃう", content: "Kansai form of 違う: different/not correct." },
      { label: "で", content: "Kansai sentence-ending particle. Often adds assertion or friendly emphasis." },
      { label: "ここでは", content: "As for here / in this setting." },
      { label: "あかん", content: "Kansai equivalent of だめ / not allowed / no good." },
    ],
  },
  builder: {
    prompt: "Build Kansai-ben: I do not understand.",
    english: "I do not understand.",
    tiles: ["分から", "へん"],
    correctOrder: ["分から", "へん"],
    explanation:
      "分からへん maps to standard 分からない. Recognize it first; use standard Japanese in formal output.",
  },
  drill: {
    id: "kansai-drill-1",
    conceptTags: ["Kansai-ben", "へん"],
    prompt: "分からへん maps most directly to standard...",
    choices: [
      { id: "a", text: "分からない" },
      { id: "b", text: "分かります" },
      { id: "c", text: "分かってください" },
      { id: "d", text: "分かるべきです" },
    ],
    correctChoiceId: "a",
    explanation: "Correct. Kansai へん often maps to standard ない.",
  },
  quiz: [
    {
      id: "q1",
      conceptTags: ["や"],
      prompt: "In casual Kansai-ben, や often maps to standard...",
      choices: [
        { id: "a", text: "だ" },
        { id: "b", text: "を" },
        { id: "c", text: "ですか" },
        { id: "d", text: "ください" },
      ],
      correctChoiceId: "a",
      explanation: "や often maps to casual standard だ.",
    },
    {
      id: "q2",
      conceptTags: ["ちゃう"],
      prompt: "ちゃう usually maps to...",
      choices: [
        { id: "a", text: "違う" },
        { id: "b", text: "行く" },
        { id: "c", text: "食べる" },
        { id: "d", text: "尊敬語" },
      ],
      correctChoiceId: "a",
      explanation: "ちゃう is a Kansai form related to 違う.",
    },
    {
      id: "q3",
      conceptTags: ["あかん", "tone"],
      prompt: "Best standard/formal replacement for あかん in a serious setting?",
      choices: [
        { id: "a", text: "だめです / できません" },
        { id: "b", text: "めっちゃ" },
        { id: "c", text: "ほんま" },
        { id: "d", text: "ちゃうで" },
      ],
      correctChoiceId: "a",
      explanation:
        "あかん is useful to recognize, but standard/polite replacements are safer in formal settings.",
    },
  ],
});

const n4CasualThoughts = coachModule({
  id: "n4-casual-thoughts",
  title: "N4 Casual Form + と思う: Saying What You Think",
  stage: "N4",
  skill: "grammar",
  estimatedMinutes: 24,
  description:
    "Turn polite textbook sentences into natural thoughts, opinions, and quoted ideas.",
  coachFocus:
    "Americans often overuse です/ます inside quotes. Japanese usually quotes the plain form before と思います.",
  unlockAfter: ["kansai-ben-foundation"],
  tags: ["casual-form", "と思う", "opinions"],
  checkpointHref: "/course/checkpoints/month-4#material-n4-grammar",
  textbookLabel: "Plain form plus と思います",
  plainMeaning: "Put the thought in plain form, then add と 思います.",
  mentalModel:
    "と is quotation tape. It wraps the thought and hands it to 思います: I think [that whole thing].",
  englishMistake:
    "Keeping the quoted sentence polite because English does not change quote style this way.",
  pattern: "Plain thought + と + 思います",
  examples: [
    {
      japanese: "明日は雨が降ると思います。",
      reading: "あした は あめ が ふる と おもいます。",
      english: "I think it will rain tomorrow.",
      note: "降る is plain form inside the thought.",
    },
    {
      japanese: "この店は高いと思います。",
      reading: "この みせ は たかい と おもいます。",
      english: "I think this shop is expensive.",
      note: "い-adjective plain form: 高い.",
    },
    {
      japanese: "田中さんは来ないと思います。",
      reading: "たなかさん は こない と おもいます。",
      english: "I do not think Tanaka will come.",
      note: "来ない is plain negative.",
    },
  ],
  comparison: {
    leftLabel: "Polite main sentence",
    leftText: "私は行きます。This is a polite sentence by itself.",
    rightLabel: "Quoted thought",
    rightText: "行くと思います。Inside the thought, use plain form.",
  },
  mistakeTrap: {
    wrong: "明日は雨が降りますと思います。",
    better: "明日は雨が降ると思います。",
    why: "The quoted thought uses plain form before と.",
  },
  reveal: {
    japanese: "この仕事は難しいと思います。",
    reading: "この しごと は むずかしい と おもいます。",
    english: "I think this job is difficult.",
    items: [
      { label: "この仕事 は", content: "Topic: this job." },
      { label: "難しい", content: "Plain adjective thought: difficult." },
      { label: "と", content: "Quote marker wrapping the thought." },
      { label: "思います", content: "I think." },
    ],
  },
  builder: {
    prompt: "Build: I think Japanese is interesting.",
    english: "I think Japanese is interesting.",
    tiles: ["日本語", "は", "面白い", "と", "思います"],
    correctOrder: ["日本語", "は", "面白い", "と", "思います"],
    explanation: "面白い stays plain before と. 思います carries the polite ending.",
  },
  drill: {
    id: "n4-thoughts-drill-1",
    conceptTags: ["と思う"],
    prompt: "Choose the natural sentence: I think tomorrow is busy.",
    choices: [
      { id: "a", text: "明日は忙しいと思います。" },
      { id: "b", text: "明日は忙しいですと思います。" },
      { id: "c", text: "明日は忙しくと思います。" },
      { id: "d", text: "明日は忙しいを思います。" },
    ],
    correctChoiceId: "a",
    explanation: "Correct. Plain adjective + と + 思います.",
  },
  quiz: [
    {
      id: "q1",
      conceptTags: ["casual-form", "と思う"],
      prompt: "What form usually appears before と in と思います?",
      choices: [
        { id: "a", text: "Plain form" },
        { id: "b", text: "ます form only" },
        { id: "c", text: "て form only" },
        { id: "d", text: "Katakana only" },
      ],
      correctChoiceId: "a",
      explanation: "Quoted thoughts normally use plain form.",
    },
    {
      id: "q2",
      conceptTags: ["と"],
      prompt: "In 難しいと思います, what does と do?",
      choices: [
        { id: "a", text: "Marks the thought being quoted" },
        { id: "b", text: "Marks a direct object" },
        { id: "c", text: "Shows possession" },
        { id: "d", text: "Means at a location" },
      ],
      correctChoiceId: "a",
      explanation: "と wraps the quoted thought.",
    },
    {
      id: "q3",
      conceptTags: ["plain-negative"],
      prompt: "Choose: I think he will not come.",
      choices: [
        { id: "a", text: "彼は来ないと思います。" },
        { id: "b", text: "彼は来ませんと思います。" },
        { id: "c", text: "彼は来ないを思います。" },
        { id: "d", text: "彼は来てと思います。" },
      ],
      correctChoiceId: "a",
      explanation: "来ない is plain negative, then と 思います.",
    },
  ],
});

const n4Connectors = coachModule({
  id: "n4-karanode-kedo",
  title: "N4 Connectors: から vs ので, けど vs が",
  stage: "N4",
  skill: "grammar",
  estimatedMinutes: 26,
  description:
    "Make reasons and soft contrasts sound Japanese instead of blunt English translations.",
  coachFocus:
    "American learners often use one connector for everything. Japanese connector choice changes tone.",
  unlockAfter: ["n4-casual-thoughts"],
  tags: ["から", "ので", "けど", "が", "tone"],
  checkpointHref: "/course/checkpoints/month-4#material-n4-lessons",
  textbookLabel: "Reason and contrast connectors",
  plainMeaning: "から feels direct. ので feels softer. けど and が soften or contrast what comes next.",
  mentalModel:
    "Connectors are traffic signals for tone: direct reason, polite reason, soft turn, formal turn.",
  englishMistake:
    "Translating all of them as because/but and missing the social tone.",
  pattern: "Reason から/ので Result / Statement けど/が Soft continuation",
  examples: [
    {
      japanese: "雨が降っているから、行きません。",
      reading: "あめ が ふっている から、いきません。",
      english: "Because it is raining, I will not go.",
      note: "から is clear and direct.",
    },
    {
      japanese: "雨が降っていますので、少し遅れます。",
      reading: "あめ が ふっています ので、すこし おくれます。",
      english: "Since it is raining, I will be a little late.",
      note: "ので sounds softer and more explanatory.",
    },
    {
      japanese: "行きたいんですが、時間がありません。",
      reading: "いきたいんですが、じかん が ありません。",
      english: "I want to go, but I do not have time.",
      note: "が softens the turn, useful in polite speech.",
    },
  ],
  comparison: {
    leftLabel: "から",
    leftText: "Direct because. Useful but can sound blunt in requests or excuses.",
    rightLabel: "ので",
    rightText: "Softer since/because. Often better for polite explanations.",
  },
  mistakeTrap: {
    wrong: "忙しいから、会議に出ません。",
    better: "忙しいので、会議に出られません。",
    why: "In workplace-style Japanese, ので plus potential negative sounds less like a blunt refusal.",
  },
  reveal: {
    japanese: "電車が遅れていますので、十時に着きます。",
    reading: "でんしゃ が おくれています ので、じゅうじ に つきます。",
    english: "Since the train is delayed, I will arrive at ten.",
    items: [
      { label: "電車 が", content: "The train is spotlighted as the thing delayed." },
      { label: "遅れています", content: "Is delayed / running late." },
      { label: "ので", content: "Soft reason connector." },
      { label: "十時に着きます", content: "Result: arrive at ten." },
    ],
  },
  builder: {
    prompt: "Build: Since I have a test, I will study.",
    english: "Since I have a test, I will study.",
    tiles: ["テスト", "が", "ある", "ので", "勉強します"],
    correctOrder: ["テスト", "が", "ある", "ので", "勉強します"],
    explanation: "ある is plain before ので. ので gives a softer reason.",
  },
  drill: {
    id: "n4-connectors-drill-1",
    conceptTags: ["ので", "tone"],
    prompt: "Which is softer for a polite reason?",
    choices: [
      { id: "a", text: "ので" },
      { id: "b", text: "を" },
      { id: "c", text: "の" },
      { id: "d", text: "だけ" },
    ],
    correctChoiceId: "a",
    explanation: "ので is the softer reason connector.",
  },
  quiz: [
    {
      id: "q1",
      conceptTags: ["から", "ので"],
      prompt: "Which connector usually sounds softer in polite explanations?",
      choices: [
        { id: "a", text: "ので" },
        { id: "b", text: "から" },
        { id: "c", text: "を" },
        { id: "d", text: "は" },
      ],
      correctChoiceId: "a",
      explanation: "ので is often softer and more explanatory.",
    },
    {
      id: "q2",
      conceptTags: ["けど", "が"],
      prompt: "What do けど and が often do between clauses?",
      choices: [
        { id: "a", text: "Create a soft contrast or turn" },
        { id: "b", text: "Mark direct objects" },
        { id: "c", text: "Make nouns possessive" },
        { id: "d", text: "Show a destination" },
      ],
      correctChoiceId: "a",
      explanation: "They often soften a contrast or transition.",
    },
    {
      id: "q3",
      conceptTags: ["tone"],
      prompt: "Why can connector choice matter in business Japanese?",
      choices: [
        { id: "a", text: "It changes tone, directness, and politeness" },
        { id: "b", text: "It changes all verbs into kanji" },
        { id: "c", text: "It removes particles" },
        { id: "d", text: "It replaces listening practice" },
      ],
      correctChoiceId: "a",
      explanation: "Connector choice affects how blunt, soft, formal, or natural the sentence feels.",
    },
  ],
});

const n4PotentialGiving = coachModule({
  id: "n4-potential-giving-receiving",
  title: "N4 Potential + Giving/Receiving: Can Do and Social Direction",
  stage: "N4",
  skill: "grammar",
  estimatedMinutes: 28,
  description:
    "Learn to say what people can do and track who benefits from an action.",
  coachFocus:
    "Americans often translate give/receive literally. Japanese uses social direction to show who the action benefits.",
  unlockAfter: ["n4-karanode-kedo"],
  tags: ["potential", "あげる", "くれる", "もらう", "social-direction"],
  checkpointHref: "/course/checkpoints/month-5#material-n4-grammar",
  textbookLabel: "Potential form and giving/receiving verbs",
  plainMeaning: "Potential says can do. Giving/receiving says which direction help or benefit moves.",
  mentalModel:
    "Picture arrows. あげる moves benefit away from me. くれる moves benefit toward me. もらう means I receive the benefit.",
  englishMistake:
    "Ignoring the social arrow and using あげる/くれる as simple English 'give.'",
  pattern: "Verb potential / Person が me に Verbてくれる",
  examples: [
    {
      japanese: "日本語が少し話せます。",
      reading: "にほんご が すこし はなせます。",
      english: "I can speak a little Japanese.",
      note: "話せます is potential: can speak.",
    },
    {
      japanese: "友達が手伝ってくれました。",
      reading: "ともだち が てつだって くれました。",
      english: "My friend helped me.",
      note: "くれる shows the help came toward me.",
    },
    {
      japanese: "先生に説明してもらいました。",
      reading: "せんせい に せつめいして もらいました。",
      english: "I had the teacher explain it to me.",
      note: "もらう marks receiving a beneficial action.",
    },
  ],
  comparison: {
    leftLabel: "くれる",
    leftText: "Someone does something for me/us. Benefit arrow points toward the speaker side.",
    rightLabel: "あげる",
    rightText: "I/someone gives benefit outward. It does not point toward me.",
  },
  mistakeTrap: {
    wrong: "友達が私に手伝ってあげました。",
    better: "友達が私を手伝ってくれました。",
    why: "If the friend helped me, the benefit comes toward me, so くれる is natural.",
  },
  reveal: {
    japanese: "先輩が資料を確認してくれました。",
    reading: "せんぱい が しりょう を かくにんして くれました。",
    english: "My senior checked the materials for me.",
    items: [
      { label: "先輩 が", content: "The senior is the person doing the action." },
      { label: "資料 を", content: "The materials receive the checking action." },
      { label: "確認して", content: "て-form connects to the helper verb." },
      { label: "くれました", content: "The benefit moved toward me/us." },
    ],
  },
  builder: {
    prompt: "Build: My friend taught me Japanese.",
    english: "My friend taught me Japanese.",
    tiles: ["友達", "が", "日本語", "を", "教えて", "くれました"],
    correctOrder: ["友達", "が", "日本語", "を", "教えて", "くれました"],
    explanation: "くれました shows the teaching benefited me.",
  },
  drill: {
    id: "n4-giving-drill-1",
    conceptTags: ["くれる"],
    prompt: "Which verb fits: My coworker helped me.",
    choices: [
      { id: "a", text: "手伝ってくれました" },
      { id: "b", text: "手伝ってあげました" },
      { id: "c", text: "手伝っていますでした" },
      { id: "d", text: "手伝うのですました" },
    ],
    correctChoiceId: "a",
    explanation: "くれる points benefit toward the speaker.",
  },
  quiz: [
    {
      id: "q1",
      conceptTags: ["potential"],
      prompt: "What does 話せます mean?",
      choices: [
        { id: "a", text: "can speak" },
        { id: "b", text: "spoke" },
        { id: "c", text: "must speak" },
        { id: "d", text: "will be spoken by someone" },
      ],
      correctChoiceId: "a",
      explanation: "話せます is the potential form of 話します.",
    },
    {
      id: "q2",
      conceptTags: ["くれる"],
      prompt: "Which helper shows someone did something for me/us?",
      choices: [
        { id: "a", text: "くれる" },
        { id: "b", text: "を" },
        { id: "c", text: "なら" },
        { id: "d", text: "だけ" },
      ],
      correctChoiceId: "a",
      explanation: "くれる points the benefit toward the speaker side.",
    },
    {
      id: "q3",
      conceptTags: ["もらう"],
      prompt: "In 先生に説明してもらいました, who receives the benefit?",
      choices: [
        { id: "a", text: "The speaker" },
        { id: "b", text: "Only the teacher" },
        { id: "c", text: "Nobody" },
        { id: "d", text: "The sentence has no action" },
      ],
      correctChoiceId: "a",
      explanation: "もらいました shows the speaker received the beneficial action.",
    },
  ],
});

const bridgeConnectors = coachModule({
  id: "bridge-reading-connectors",
  title: "Bridge: Reading Connectors That Hold Paragraphs Together",
  stage: "BRIDGE",
  skill: "reading",
  estimatedMinutes: 26,
  description:
    "Move from sentence-by-sentence decoding into paragraph logic with contrast, reason, example, and conclusion signals.",
  coachFocus:
    "American learners often understand each sentence but miss the relationship between sentences. N3 reading starts testing the relationship.",
  unlockAfter: ["n4-potential-giving-receiving"],
  tags: ["reading", "connectors", "paragraphs", "N3-bridge"],
  checkpointHref: "/course/checkpoints/month-6#material-n3-reading",
  textbookLabel: "Discourse markers",
  plainMeaning: "Connector words tell you how the next sentence relates to the last one.",
  mentalModel:
    "Read connectors like road signs: however, therefore, for example, in other words, as a result.",
  englishMistake:
    "Reading every sentence as separate information and losing the author's direction.",
  pattern: "Claim -> reason/example/contrast -> conclusion",
  examples: [
    {
      japanese: "しかし、問題はまだ残っています。",
      reading: "しかし、もんだい は まだ のこっています。",
      english: "However, the problem still remains.",
      note: "しかし warns that the direction is turning.",
    },
    {
      japanese: "つまり、この方法は効率的です。",
      reading: "つまり、この ほうほう は こうりつてき です。",
      english: "In other words, this method is efficient.",
      note: "つまり restates the point more clearly.",
    },
    {
      japanese: "そのため、費用が高くなりました。",
      reading: "そのため、ひよう が たかく なりました。",
      english: "For that reason, the cost became high.",
      note: "そのため points to a result.",
    },
  ],
  comparison: {
    leftLabel: "Sentence decoding",
    leftText: "You understand vocabulary and grammar one line at a time.",
    rightLabel: "Passage reading",
    rightText: "You track why the author moved from one line to the next.",
  },
  mistakeTrap: {
    wrong: "Ignoring しかし because the sentence vocabulary is easy.",
    better: "Mark しかし as a turn and ask: what changed?",
    why: "N3/N2 questions often ask about the turn, not just the words.",
  },
  reveal: {
    japanese: "この方法は便利です。しかし、時間がかかります。そのため、毎日は使えません。",
    reading:
      "この ほうほう は べんり です。しかし、じかん が かかります。そのため、まいにち は つかえません。",
    english:
      "This method is convenient. However, it takes time. For that reason, it cannot be used every day.",
    items: [
      { label: "便利です", content: "Positive claim." },
      { label: "しかし", content: "Contrast turn." },
      { label: "時間がかかります", content: "Problem introduced." },
      { label: "そのため", content: "Result signal." },
      { label: "毎日は使えません", content: "Conclusion from the problem." },
    ],
  },
  builder: {
    prompt: "Build: However, this method takes time.",
    english: "However, this method takes time.",
    tiles: ["しかし", "この方法", "は", "時間", "が", "かかります"],
    correctOrder: ["しかし", "この方法", "は", "時間", "が", "かかります"],
    explanation: "しかし marks the turn. 時間がかかります means it takes time.",
  },
  drill: {
    id: "bridge-connectors-drill-1",
    conceptTags: ["しかし"],
    prompt: "What does しかし usually signal?",
    choices: [
      { id: "a", text: "A contrast or turn" },
      { id: "b", text: "A direct object" },
      { id: "c", text: "A possession link" },
      { id: "d", text: "A greeting" },
    ],
    correctChoiceId: "a",
    explanation: "しかし signals a contrast or turn.",
  },
  quiz: [
    {
      id: "q1",
      conceptTags: ["つまり"],
      prompt: "What does つまり usually do?",
      choices: [
        { id: "a", text: "Restates or summarizes the point" },
        { id: "b", text: "Marks a direct object" },
        { id: "c", text: "Makes a verb potential" },
        { id: "d", text: "Shows possession" },
      ],
      correctChoiceId: "a",
      explanation: "つまり means in other words / that is to say.",
    },
    {
      id: "q2",
      conceptTags: ["そのため"],
      prompt: "What relationship does そのため mark?",
      choices: [
        { id: "a", text: "Result or consequence" },
        { id: "b", text: "Question" },
        { id: "c", text: "Alphabet order" },
        { id: "d", text: "Particle possession" },
      ],
      correctChoiceId: "a",
      explanation: "そのため points to the result of the previous information.",
    },
    {
      id: "q3",
      conceptTags: ["reading"],
      prompt: "What should you ask when you see a connector in an N3 passage?",
      choices: [
        { id: "a", text: "How does the next sentence relate to the last one?" },
        { id: "b", text: "Can I skip this sentence?" },
        { id: "c", text: "Can I remove all particles?" },
        { id: "d", text: "Is this katakana only?" },
      ],
      correctChoiceId: "a",
      explanation: "Passage comprehension depends on sentence relationships.",
    },
  ],
});

const bridgeListening = coachModule({
  id: "bridge-listening-gist",
  title: "Bridge: Listening for Task, Constraint, and Decision",
  stage: "BRIDGE",
  skill: "listening",
  estimatedMinutes: 24,
  description:
    "Train the listening pattern behind JLPT and BJT audio: what is the task, what changed, and what decision was made.",
  coachFocus:
    "American learners often chase every word. Real listening tests reward tracking the decision structure.",
  unlockAfter: ["bridge-reading-connectors"],
  tags: ["listening", "gist", "constraints", "decision"],
  checkpointHref: "/course/checkpoints/month-6#material-listening-prompts",
  textbookLabel: "Listening comprehension",
  plainMeaning: "Listen for roles, constraint words, and final decisions, not every syllable.",
  mentalModel:
    "Every audio prompt is a small workplace or daily-life problem. Catch the problem, the condition, and the final action.",
  englishMistake:
    "Trying to translate live audio word-for-word and missing the speaker's final decision.",
  pattern: "Situation -> problem -> constraint -> final action",
  examples: [
    {
      japanese: "今日は雨なので、会議はオンラインになります。",
      reading: "きょう は あめ なので、かいぎ は オンライン に なります。",
      english: "Because it is raining today, the meeting will be online.",
      note: "The decision is after なので.",
    },
    {
      japanese: "資料は明日までに送ってください。",
      reading: "しりょう は あした までに おくって ください。",
      english: "Please send the materials by tomorrow.",
      note: "までに gives the deadline constraint.",
    },
    {
      japanese: "先に受付で名前を書いてください。",
      reading: "さき に うけつけ で なまえ を かいて ください。",
      english: "First, please write your name at reception.",
      note: "先に gives sequence priority.",
    },
  ],
  comparison: {
    leftLabel: "Word hunting",
    leftText: "Trying to catch every noun and verb in order.",
    rightLabel: "Decision tracking",
    rightText: "Catching problem, time limit, location, person, and requested action.",
  },
  mistakeTrap: {
    wrong: "Remembering 雨 but missing オンラインになります.",
    better: "Rain is the reason; online meeting is the decision.",
    why: "Tests often include reasons as setup. The answer is usually the final action or decision.",
  },
  reveal: {
    japanese: "会議は三時からですが、資料は二時までに送ってください。",
    reading: "かいぎ は さんじ から ですが、しりょう は にじ までに おくって ください。",
    english: "The meeting starts at three, but please send the materials by two.",
    items: [
      { label: "会議は三時から", content: "Meeting starts at three. Useful context." },
      { label: "ですが", content: "Soft turn. More important instruction follows." },
      { label: "資料は", content: "Topic shifts to materials." },
      { label: "二時までに", content: "Deadline: by two." },
      { label: "送ってください", content: "Requested action: send them." },
    ],
  },
  builder: {
    prompt: "Build: Please send the materials by tomorrow.",
    english: "Please send the materials by tomorrow.",
    tiles: ["資料", "を", "明日", "までに", "送って", "ください"],
    correctOrder: ["資料", "を", "明日", "までに", "送って", "ください"],
    explanation: "までに marks the deadline. 送ってください gives the requested action.",
  },
  drill: {
    id: "bridge-listening-drill-1",
    conceptTags: ["までに"],
    prompt: "What does までに usually mark?",
    choices: [
      { id: "a", text: "Deadline: by a time" },
      { id: "b", text: "Possession" },
      { id: "c", text: "A topic" },
      { id: "d", text: "A direct object" },
    ],
    correctChoiceId: "a",
    explanation: "までに means by a deadline.",
  },
  quiz: [
    {
      id: "q1",
      conceptTags: ["listening"],
      prompt: "In task-based listening, what should you prioritize?",
      choices: [
        { id: "a", text: "Problem, constraint, and final action" },
        { id: "b", text: "Only isolated nouns" },
        { id: "c", text: "Only romaji spelling" },
        { id: "d", text: "Ignoring deadlines" },
      ],
      correctChoiceId: "a",
      explanation: "Task listening rewards tracking the action structure.",
    },
    {
      id: "q2",
      conceptTags: ["までに"],
      prompt: "資料は金曜日までに means materials are needed...",
      choices: [
        { id: "a", text: "by Friday" },
        { id: "b", text: "from Friday" },
        { id: "c", text: "because Friday" },
        { id: "d", text: "instead of Friday" },
      ],
      correctChoiceId: "a",
      explanation: "までに marks a deadline.",
    },
    {
      id: "q3",
      conceptTags: ["ですが"],
      prompt: "What does ですが often signal in a polite instruction?",
      choices: [
        { id: "a", text: "A soft turn before important information" },
        { id: "b", text: "A noun connector" },
        { id: "c", text: "A direct object" },
        { id: "d", text: "A kana chart" },
      ],
      correctChoiceId: "a",
      explanation: "ですが often softens a turn or leads into the main point.",
    },
  ],
});

const n3Purpose = coachModule({
  id: "n3-tameni-youni",
  title: "N3 Purpose: ために vs ように",
  stage: "N3",
  skill: "grammar",
  estimatedMinutes: 28,
  description:
    "Separate intentional goals from desired states so purpose sentences stop feeling random.",
  coachFocus:
    "Americans translate both as 'in order to.' Japanese cares whether the same actor directly controls the action.",
  unlockAfter: ["bridge-listening-gist"],
  tags: ["ために", "ように", "purpose", "control"],
  checkpointHref: "/course/checkpoints/month-7#material-n3-grammar",
  textbookLabel: "Purpose expressions",
  plainMeaning: "ために is for intentional action goals. ように is for desired states or ability changes.",
  mentalModel:
    "ために is a direct plan. ように is aiming for a condition to become true.",
  englishMistake:
    "Using ために for everything because English says 'in order to' for both.",
  pattern: "Verb dictionary + ために / Verb potential/negative + ように",
  examples: [
    {
      japanese: "日本で働くために、日本語を勉強しています。",
      reading: "にほん で はたらく ために、にほんご を べんきょうしています。",
      english: "I am studying Japanese in order to work in Japan.",
      note: "Direct intentional goal: work in Japan.",
    },
    {
      japanese: "漢字が読めるように、毎日練習しています。",
      reading: "かんじ が よめる ように、まいにち れんしゅうしています。",
      english: "I practice every day so that I can read kanji.",
      note: "Desired ability state: can read.",
    },
    {
      japanese: "忘れないように、メモをします。",
      reading: "わすれない ように、メモ を します。",
      english: "I take notes so that I do not forget.",
      note: "Desired negative state: not forgetting.",
    },
  ],
  comparison: {
    leftLabel: "ために",
    leftText: "Direct purpose. The actor intentionally does A to do B.",
    rightLabel: "ように",
    rightText: "Desired state. Often ability, non-volitional, or negative outcome avoidance.",
  },
  mistakeTrap: {
    wrong: "漢字が読めるために、練習しています。",
    better: "漢字が読めるように、練習しています。",
    why: "読める is an ability state. ように fits better than ために.",
  },
  reveal: {
    japanese: "会議で説明できるように、資料を準備しています。",
    reading: "かいぎ で せつめいできる ように、しりょう を じゅんびしています。",
    english: "I am preparing materials so that I can explain it in the meeting.",
    items: [
      { label: "会議で", content: "Action location/context: in the meeting." },
      { label: "説明できる", content: "Ability state: can explain." },
      { label: "ように", content: "Goal state marker." },
      { label: "資料を準備しています", content: "Current action supporting that state." },
    ],
  },
  builder: {
    prompt: "Build: I study so that I can speak Japanese.",
    english: "I study so that I can speak Japanese.",
    tiles: ["日本語", "が", "話せる", "ように", "勉強します"],
    correctOrder: ["日本語", "が", "話せる", "ように", "勉強します"],
    explanation: "話せる is ability, so ように is the natural purpose marker.",
  },
  drill: {
    id: "n3-purpose-drill-1",
    conceptTags: ["ように"],
    prompt: "Choose the best phrase: so that I can read kanji",
    choices: [
      { id: "a", text: "漢字が読めるように" },
      { id: "b", text: "漢字を読むために only" },
      { id: "c", text: "漢字が読みますので" },
      { id: "d", text: "漢字の読めるを" },
    ],
    correctChoiceId: "a",
    explanation: "読める is ability, so ように is the right model.",
  },
  quiz: [
    {
      id: "q1",
      conceptTags: ["ために"],
      prompt: "Which form fits direct intentional purpose?",
      choices: [
        { id: "a", text: "ために" },
        { id: "b", text: "だけ" },
        { id: "c", text: "を" },
        { id: "d", text: "の" },
      ],
      correctChoiceId: "a",
      explanation: "ために marks direct purpose.",
    },
    {
      id: "q2",
      conceptTags: ["ように"],
      prompt: "Which form fits desired ability state?",
      choices: [
        { id: "a", text: "ように" },
        { id: "b", text: "のに" },
        { id: "c", text: "だけ" },
        { id: "d", text: "より" },
      ],
      correctChoiceId: "a",
      explanation: "ように fits desired states and ability outcomes.",
    },
    {
      id: "q3",
      conceptTags: ["control"],
      prompt: "Why is 読めるように natural?",
      choices: [
        { id: "a", text: "読める is an ability state" },
        { id: "b", text: "読める is a direct object marker" },
        { id: "c", text: "ように makes the sentence past tense" },
        { id: "d", text: "ために cannot be used with any verb" },
      ],
      correctChoiceId: "a",
      explanation: "ように commonly pairs with ability forms like 読める.",
    },
  ],
});

const n3HazuWakeBeki = coachModule({
  id: "n3-hazu-wake-beki",
  title: "N3 Expectation: はず, わけ, and べき",
  stage: "N3",
  skill: "grammar",
  estimatedMinutes: 30,
  description:
    "Learn the difference between expected truth, logical reason, and should-level judgment.",
  coachFocus:
    "Americans often translate all three as vague 'should.' Japanese separates expectation, explanation, and obligation.",
  unlockAfter: ["n3-tameni-youni"],
  tags: ["はず", "わけ", "べき", "expectation"],
  checkpointHref: "/course/checkpoints/month-8#material-n3-grammar-extended",
  textbookLabel: "Modal judgment grammar",
  plainMeaning: "はず = expected. わけ = reason/logic. べき = should by judgment or duty.",
  mentalModel:
    "はず predicts from evidence. わけ explains the logic. べき gives a standard or obligation.",
  englishMistake:
    "Using English 'should' for all of them and losing the speaker's stance.",
  pattern: "Plain form + はず / わけ / べき",
  examples: [
    {
      japanese: "田中さんはもう着いたはずです。",
      reading: "たなかさん は もう ついた はず です。",
      english: "Tanaka should have arrived already.",
      note: "Expected based on evidence or schedule.",
    },
    {
      japanese: "忙しいわけではありません。",
      reading: "いそがしい わけ では ありません。",
      english: "It is not that I am busy.",
      note: "わけ frames the explanation logic.",
    },
    {
      japanese: "約束は守るべきです。",
      reading: "やくそく は まもる べき です。",
      english: "You should keep promises.",
      note: "べき gives a duty/standard judgment.",
    },
  ],
  comparison: {
    leftLabel: "はず",
    leftText: "Expected truth from evidence: this should be the case.",
    rightLabel: "べき",
    rightText: "Normative should: this is what someone ought to do.",
  },
  mistakeTrap: {
    wrong: "電車は時間を守るはずです when giving advice to a person.",
    better: "時間を守るべきです。",
    why: "If you mean a person ought to be punctual, use べき, not evidence-based はず.",
  },
  reveal: {
    japanese: "彼は資料を持っているはずですが、確認するべきです。",
    reading: "かれ は しりょう を もっている はず ですが、かくにんする べき です。",
    english: "He should have the materials, but we should confirm.",
    items: [
      { label: "持っているはず", content: "Expected truth from evidence." },
      { label: "ですが", content: "Soft turn." },
      { label: "確認するべき", content: "Action we ought to take." },
    ],
  },
  builder: {
    prompt: "Build: We should confirm the schedule.",
    english: "We should confirm the schedule.",
    tiles: ["予定", "を", "確認する", "べき", "です"],
    correctOrder: ["予定", "を", "確認する", "べき", "です"],
    explanation: "確認するべきです gives a should-level judgment.",
  },
  drill: {
    id: "n3-hazu-drill-1",
    conceptTags: ["はず"],
    prompt: "Which best means 'Tanaka should already be here' based on expectation?",
    choices: [
      { id: "a", text: "田中さんはもう来たはずです。" },
      { id: "b", text: "田中さんはもう来るべきです only" },
      { id: "c", text: "田中さんはもう来たをです。" },
      { id: "d", text: "田中さんはもう来たのでを。" },
    ],
    correctChoiceId: "a",
    explanation: "はず expresses expectation from evidence.",
  },
  quiz: [
    {
      id: "q1",
      conceptTags: ["はず"],
      prompt: "はず mainly expresses...",
      choices: [
        { id: "a", text: "expected truth from evidence" },
        { id: "b", text: "direct object" },
        { id: "c", text: "katakana loanword" },
        { id: "d", text: "place of action" },
      ],
      correctChoiceId: "a",
      explanation: "はず marks what is expected to be true.",
    },
    {
      id: "q2",
      conceptTags: ["べき"],
      prompt: "べき mainly expresses...",
      choices: [
        { id: "a", text: "should / ought to" },
        { id: "b", text: "can do" },
        { id: "c", text: "was done by someone" },
        { id: "d", text: "topic marker" },
      ],
      correctChoiceId: "a",
      explanation: "べき gives a should-level judgment.",
    },
    {
      id: "q3",
      conceptTags: ["わけ"],
      prompt: "In 忙しいわけではない, わけ frames...",
      choices: [
        { id: "a", text: "the explanation or reason logic" },
        { id: "b", text: "a direct object" },
        { id: "c", text: "a long vowel" },
        { id: "d", text: "an honorific title" },
      ],
      correctChoiceId: "a",
      explanation: "わけ is about reason/explanation logic.",
    },
  ],
});

const n3PassiveCausative = coachModule({
  id: "n3-passive-causative",
  title: "N3 Passive and Causative: Affected vs Made To",
  stage: "N3",
  skill: "grammar",
  estimatedMinutes: 32,
  description:
    "Separate passive affected feeling from causative make/let logic, then combine them without panic.",
  coachFocus:
    "Americans expect passive to be only grammar voice. Japanese passive often carries affected or bothered feeling.",
  unlockAfter: ["n3-hazu-wake-beki"],
  tags: ["passive", "causative", "causative-passive", "affected"],
  checkpointHref: "/course/checkpoints/month-9#material-n3-grammar-extended",
  textbookLabel: "受身, 使役, 使役受身",
  plainMeaning: "Passive = was affected by. Causative = make/let. Causative-passive = was made to.",
  mentalModel:
    "Track force and feeling. Who caused it? Who experienced it? Was the speaker affected?",
  englishMistake:
    "Treating every passive as a neutral English passive and missing the affected emotion.",
  pattern: "A は B に Verb-passive / A は B に Verb-causative-passive",
  examples: [
    {
      japanese: "私は先生に褒められました。",
      reading: "わたし は せんせい に ほめられました。",
      english: "I was praised by the teacher.",
      note: "Passive, positive affected experience.",
    },
    {
      japanese: "母は子どもに野菜を食べさせました。",
      reading: "はは は こども に やさい を たべさせました。",
      english: "The mother made/let the child eat vegetables.",
      note: "Causative: mother caused the child to eat.",
    },
    {
      japanese: "私は上司に残業させられました。",
      reading: "わたし は じょうし に ざんぎょうさせられました。",
      english: "I was made to work overtime by my boss.",
      note: "Causative-passive often feels unwilling.",
    },
  ],
  comparison: {
    leftLabel: "Passive",
    leftText: "The subject receives or is affected by an action.",
    rightLabel: "Causative",
    rightText: "Someone makes or lets someone else do an action.",
  },
  mistakeTrap: {
    wrong: "私は上司を残業させました when you were forced to work overtime.",
    better: "私は上司に残業させられました。",
    why: "You are the affected person. The boss caused you to work overtime.",
  },
  reveal: {
    japanese: "私は部長に急に説明させられました。",
    reading: "わたし は ぶちょう に きゅうに せつめいさせられました。",
    english: "I was suddenly made to explain by the department manager.",
    items: [
      { label: "私 は", content: "Affected person/topic." },
      { label: "部長 に", content: "The person causing the action." },
      { label: "急に", content: "Suddenly. Adds pressure." },
      { label: "説明させられました", content: "Was made to explain." },
    ],
  },
  builder: {
    prompt: "Build: I was made to wait by my boss.",
    english: "I was made to wait by my boss.",
    tiles: ["私", "は", "上司", "に", "待たされました"],
    correctOrder: ["私", "は", "上司", "に", "待たされました"],
    explanation: "待たされました is passive/causative-passive style: I was made to wait.",
  },
  drill: {
    id: "n3-passive-drill-1",
    conceptTags: ["causative-passive"],
    prompt: "Which best means 'I was made to work overtime'?",
    choices: [
      { id: "a", text: "残業させられました" },
      { id: "b", text: "残業しました only" },
      { id: "c", text: "残業をあげました" },
      { id: "d", text: "残業のです" },
    ],
    correctChoiceId: "a",
    explanation: "させられました means was made to do.",
  },
  quiz: [
    {
      id: "q1",
      conceptTags: ["passive"],
      prompt: "Japanese passive often adds what feeling?",
      choices: [
        { id: "a", text: "The subject was affected by the action" },
        { id: "b", text: "The subject owns a noun" },
        { id: "c", text: "The subject asks a question" },
        { id: "d", text: "The verb becomes katakana" },
      ],
      correctChoiceId: "a",
      explanation: "The affected-passive feeling is central in Japanese.",
    },
    {
      id: "q2",
      conceptTags: ["causative"],
      prompt: "Causative mainly means...",
      choices: [
        { id: "a", text: "make/let someone do something" },
        { id: "b", text: "topic marker" },
        { id: "c", text: "noun connector" },
        { id: "d", text: "past tense only" },
      ],
      correctChoiceId: "a",
      explanation: "Causative tracks who causes an action.",
    },
    {
      id: "q3",
      conceptTags: ["causative-passive"],
      prompt: "させられる often means...",
      choices: [
        { id: "a", text: "was made to do" },
        { id: "b", text: "want to do" },
        { id: "c", text: "can do" },
        { id: "d", text: "seems like" },
      ],
      correctChoiceId: "a",
      explanation: "Causative-passive means was made to do something.",
    },
  ],
});

const n2FormalFrame = coachModule({
  id: "n2-formal-grammar-frame",
  title: "N2 Formal Grammar Frame: Written Japanese Without Panic",
  stage: "N2",
  skill: "grammar",
  estimatedMinutes: 30,
  description:
    "Read formal grammar as relationship markers instead of intimidating fixed phrases.",
  coachFocus:
    "Americans often memorize N2 forms as English translations. Better: identify the relationship each form creates.",
  unlockAfter: ["n3-passive-causative"],
  tags: ["formal-grammar", "written-japanese", "N2"],
  checkpointHref: "/course/checkpoints/month-10#material-n2-grammar",
  textbookLabel: "N2 written grammar",
  plainMeaning: "N2 forms usually mark relationship: toward, based on, along with, depending on, across.",
  mentalModel:
    "Treat formal grammar like preposition engines. Each form connects one idea to another in a precise way.",
  englishMistake:
    "Learning each phrase as a memorized English chunk and forgetting what relationship it signals.",
  pattern: "Noun + に対して / に基づいて / に伴って / に応じて",
  examples: [
    {
      japanese: "お客様に対して、丁寧に説明します。",
      reading: "おきゃくさま に たいして、ていねい に せつめいします。",
      english: "We explain politely to customers.",
      note: "に対して points toward the target of attitude/action.",
    },
    {
      japanese: "データに基づいて判断します。",
      reading: "データ に もとづいて はんだんします。",
      english: "We decide based on data.",
      note: "に基づいて gives the basis.",
    },
    {
      japanese: "売上の増加に伴って、仕事も増えました。",
      reading: "うりあげ の ぞうか に ともなって、しごと も ふえました。",
      english: "As sales increased, work also increased.",
      note: "に伴って marks accompanying change.",
    },
  ],
  comparison: {
    leftLabel: "に対して",
    leftText: "Toward / in relation to a target.",
    rightLabel: "に基づいて",
    rightText: "Based on evidence, rule, data, or plan.",
  },
  mistakeTrap: {
    wrong: "データに対して判断します when you mean based on data.",
    better: "データに基づいて判断します。",
    why: "Data is the basis, not the target you are acting toward.",
  },
  reveal: {
    japanese: "調査結果に基づいて、新しい計画を立てます。",
    reading: "ちょうさ けっか に もとづいて、あたらしい けいかく を たてます。",
    english: "We will make a new plan based on the survey results.",
    items: [
      { label: "調査結果", content: "Survey results." },
      { label: "に基づいて", content: "Based on. This is the evidence/basis." },
      { label: "新しい計画を", content: "New plan is the object." },
      { label: "立てます", content: "Make/formulate a plan." },
    ],
  },
  builder: {
    prompt: "Build: Decide based on data.",
    english: "Decide based on data.",
    tiles: ["データ", "に基づいて", "判断します"],
    correctOrder: ["データ", "に基づいて", "判断します"],
    explanation: "に基づいて links the decision to its evidence.",
  },
  drill: {
    id: "n2-formal-drill-1",
    conceptTags: ["に基づいて"],
    prompt: "Which means 'based on data'?",
    choices: [
      { id: "a", text: "データに基づいて" },
      { id: "b", text: "データに対して" },
      { id: "c", text: "データを伴って" },
      { id: "d", text: "データならない" },
    ],
    correctChoiceId: "a",
    explanation: "に基づいて means based on.",
  },
  quiz: [
    {
      id: "q1",
      conceptTags: ["に対して"],
      prompt: "に対して mainly marks...",
      choices: [
        { id: "a", text: "a target or relation toward something" },
        { id: "b", text: "a direct object only" },
        { id: "c", text: "a long vowel" },
        { id: "d", text: "a casual quote" },
      ],
      correctChoiceId: "a",
      explanation: "に対して points toward a target or relation.",
    },
    {
      id: "q2",
      conceptTags: ["に基づいて"],
      prompt: "に基づいて mainly marks...",
      choices: [
        { id: "a", text: "basis or evidence" },
        { id: "b", text: "permission" },
        { id: "c", text: "speaker emotion only" },
        { id: "d", text: "the topic marker" },
      ],
      correctChoiceId: "a",
      explanation: "に基づいて means based on.",
    },
    {
      id: "q3",
      conceptTags: ["に伴って"],
      prompt: "に伴って often marks...",
      choices: [
        { id: "a", text: "a change that accompanies another change" },
        { id: "b", text: "a question word" },
        { id: "c", text: "katakana pronunciation" },
        { id: "d", text: "first-person pronoun" },
      ],
      correctChoiceId: "a",
      explanation: "に伴って means along with/accompanying a change.",
    },
  ],
});

const n2ContrastObligation = coachModule({
  id: "n2-contrast-obligation",
  title: "N2 Contrast and Obligation: ものの, とはいえ, ざるを得ない",
  stage: "N2",
  skill: "grammar",
  estimatedMinutes: 32,
  description:
    "Read N2-level concession and forced-choice grammar without flattening everything into 'but' and 'must.'",
  coachFocus:
    "American learners often miss the emotional logic: concession, still-true contrast, and no-choice obligation.",
  unlockAfter: ["n2-formal-grammar-frame"],
  tags: ["ものの", "とはいえ", "ざるを得ない", "かねない", "concession"],
  checkpointHref: "/course/checkpoints/month-11#material-n2-grammar",
  textbookLabel: "Concession and unavoidable action",
  plainMeaning: "ものの/とはいえ concede a point. ざるを得ない means there is no choice but to do it.",
  mentalModel:
    "These forms express pressure: yes X is true, but Y still matters; or the situation forces action.",
  englishMistake:
    "Translating them as simple 'but' or 'must' and missing nuance like reluctant necessity.",
  pattern: "Plain form + ものの / とはいえ / Verbない-stem + ざるを得ない",
  examples: [
    {
      japanese: "準備はしたものの、不安が残っています。",
      reading: "じゅんび は した ものの、ふあん が のこっています。",
      english: "Although I prepared, some anxiety remains.",
      note: "ものの concedes preparation but contrasts lingering concern.",
    },
    {
      japanese: "安いとはいえ、品質は悪くありません。",
      reading: "やすい とはいえ、ひんしつ は わるく ありません。",
      english: "Even though it is cheap, the quality is not bad.",
      note: "とはいえ concedes and corrects an assumption.",
    },
    {
      japanese: "問題があるので、計画を変更せざるを得ません。",
      reading: "もんだい が ある ので、けいかく を へんこうせざるを えません。",
      english: "Because there is a problem, we have no choice but to change the plan.",
      note: "ざるを得ない carries reluctant necessity.",
    },
  ],
  comparison: {
    leftLabel: "なければならない",
    leftText: "Must do. Often rule-like or required.",
    rightLabel: "ざるを得ない",
    rightText: "Cannot avoid doing. Situation leaves no real choice.",
  },
  mistakeTrap: {
    wrong: "計画を変更しなければなりません when you want reluctant no-choice nuance.",
    better: "計画を変更せざるを得ません。",
    why: "ざるを得ない emphasizes that circumstances force the action.",
  },
  reveal: {
    japanese: "予算は少ないものの、計画を進めざるを得ません。",
    reading: "よさん は すくない ものの、けいかく を すすめざるを えません。",
    english: "Although the budget is small, we have no choice but to move the plan forward.",
    items: [
      { label: "予算は少ない", content: "Conceded problem: the budget is small." },
      { label: "ものの", content: "Although / despite that." },
      { label: "計画を進め", content: "Move the plan forward." },
      { label: "ざるを得ません", content: "No choice but to do it." },
    ],
  },
  builder: {
    prompt: "Build: We have no choice but to change the schedule.",
    english: "We have no choice but to change the schedule.",
    tiles: ["予定", "を", "変更せざるを", "得ません"],
    correctOrder: ["予定", "を", "変更せざるを", "得ません"],
    explanation: "変更せざるを得ません means no choice but to change.",
  },
  drill: {
    id: "n2-obligation-drill-1",
    conceptTags: ["ざるを得ない"],
    prompt: "Which has the strongest no-choice feeling?",
    choices: [
      { id: "a", text: "変更せざるを得ません" },
      { id: "b", text: "変更したいです" },
      { id: "c", text: "変更できると思います" },
      { id: "d", text: "変更の本です" },
    ],
    correctChoiceId: "a",
    explanation: "ざるを得ません means there is no choice but to do it.",
  },
  quiz: [
    {
      id: "q1",
      conceptTags: ["ものの"],
      prompt: "ものの usually creates what relationship?",
      choices: [
        { id: "a", text: "Although X, Y" },
        { id: "b", text: "Direct object" },
        { id: "c", text: "Possession" },
        { id: "d", text: "Alphabet spelling" },
      ],
      correctChoiceId: "a",
      explanation: "ものの marks concession.",
    },
    {
      id: "q2",
      conceptTags: ["とはいえ"],
      prompt: "とはいえ often means...",
      choices: [
        { id: "a", text: "even though / that said" },
        { id: "b", text: "please do" },
        { id: "c", text: "where action happens" },
        { id: "d", text: "topic marker" },
      ],
      correctChoiceId: "a",
      explanation: "とはいえ concedes a point while continuing with a contrast.",
    },
    {
      id: "q3",
      conceptTags: ["ざるを得ない"],
      prompt: "ざるを得ない means...",
      choices: [
        { id: "a", text: "cannot avoid doing / no choice but to" },
        { id: "b", text: "want to do" },
        { id: "c", text: "seems like" },
        { id: "d", text: "noun connector" },
      ],
      correctChoiceId: "a",
      explanation: "ざるを得ない expresses unavoidable necessity.",
    },
  ],
});

const bjtKeigoFoundation = coachModule({
  id: "bjt-keigo-foundation",
  title: "BJT/Keigo Foundation: Respect, Humility, Politeness",
  stage: "BJT_400",
  skill: "keigo",
  estimatedMinutes: 32,
  description:
    "Learn keigo as social direction, not as a scary pile of special verbs.",
  coachFocus:
    "American learners often use politeness as volume. Keigo is not just more polite words; it shows who is elevated and who is lowered.",
  unlockAfter: ["n2-contrast-obligation"],
  tags: ["keigo", "尊敬語", "謙譲語", "丁寧語", "business"],
  checkpointHref: "/course/checkpoints/month-12#material-keigo-drills",
  textbookLabel: "尊敬語, 謙譲語, 丁寧語",
  plainMeaning: "Respectful language raises the other person. Humble language lowers your side. Polite language smooths the sentence.",
  mentalModel:
    "Picture vertical social arrows. 尊敬語 raises the customer/boss. 謙譲語 lowers your own side when acting toward them.",
  englishMistake:
    "Thinking keigo is just 'more formal' and using respectful verbs for your own actions.",
  pattern: "Customer action = 尊敬語 / My action toward customer = 謙譲語",
  examples: [
    {
      japanese: "社長はいらっしゃいます。",
      reading: "しゃちょう は いらっしゃいます。",
      english: "The president is here / goes / comes.",
      note: "いらっしゃる respectfully raises the president's action.",
    },
    {
      japanese: "資料を拝見します。",
      reading: "しりょう を はいけんします。",
      english: "I will look at the materials.",
      note: "拝見する humbles my action of looking.",
    },
    {
      japanese: "少々お待ちください。",
      reading: "しょうしょう おまち ください。",
      english: "Please wait a moment.",
      note: "Useful customer-facing request.",
    },
  ],
  comparison: {
    leftLabel: "尊敬語",
    leftText: "Raises the other person's action: いらっしゃる, ご覧になる, おっしゃる.",
    rightLabel: "謙譲語",
    rightText: "Lowers your side's action toward them: 伺う, 拝見する, 申し上げる.",
  },
  mistakeTrap: {
    wrong: "私はいらっしゃいます when talking about your own arrival.",
    better: "私が伺います。",
    why: "Do not raise your own action. Use humble language when your action goes toward the other person.",
  },
  reveal: {
    japanese: "明日、御社に伺います。",
    reading: "あした、おんしゃ に うかがいます。",
    english: "I will visit your company tomorrow.",
    items: [
      { label: "明日", content: "Time: tomorrow." },
      { label: "御社 に", content: "Destination: your company, respectfully named." },
      { label: "伺います", content: "Humble go/visit. My action toward their side." },
    ],
  },
  builder: {
    prompt: "Build: I will visit your company tomorrow.",
    english: "I will visit your company tomorrow.",
    tiles: ["明日", "御社", "に", "伺います"],
    correctOrder: ["明日", "御社", "に", "伺います"],
    explanation: "伺います humbles your visit toward the customer's company.",
  },
  drill: {
    id: "bjt-keigo-drill-1",
    conceptTags: ["謙譲語"],
    prompt: "Which is humble for 'I will visit/go' in business Japanese?",
    choices: [
      { id: "a", text: "伺います" },
      { id: "b", text: "いらっしゃいます" },
      { id: "c", text: "ございます for my action" },
      { id: "d", text: "ご覧になります for my action" },
    ],
    correctChoiceId: "a",
    explanation: "伺います humbles your own visit/go action.",
  },
  quiz: [
    {
      id: "q1",
      conceptTags: ["尊敬語"],
      prompt: "尊敬語 does what?",
      choices: [
        { id: "a", text: "Raises the other person's action" },
        { id: "b", text: "Lowers the customer" },
        { id: "c", text: "Removes all particles" },
        { id: "d", text: "Means casual speech" },
      ],
      correctChoiceId: "a",
      explanation: "尊敬語 raises the other person's action.",
    },
    {
      id: "q2",
      conceptTags: ["謙譲語"],
      prompt: "謙譲語 does what?",
      choices: [
        { id: "a", text: "Lowers your side's action toward the other person" },
        { id: "b", text: "Raises your own side above the customer" },
        { id: "c", text: "Marks a direct object" },
        { id: "d", text: "Means because" },
      ],
      correctChoiceId: "a",
      explanation: "謙譲語 humbles your side.",
    },
    {
      id: "q3",
      conceptTags: ["keigo"],
      prompt: "Why is 私はいらっしゃいます wrong in normal business self-reference?",
      choices: [
        { id: "a", text: "It respectfully raises your own action" },
        { id: "b", text: "It is missing katakana" },
        { id: "c", text: "It has no verb" },
        { id: "d", text: "It is N5 only" },
      ],
      correctChoiceId: "a",
      explanation: "You normally do not use respectful verbs for your own actions.",
    },
  ],
});

const bjtChartInterpretation = coachModule({
  id: "bjt-chart-interpretation",
  title: "BJT Chart Interpretation: Trend, Cause, Business Action",
  stage: "BJT_400",
  skill: "business",
  estimatedMinutes: 28,
  description:
    "Turn charts into business Japanese: identify trend, explain cause, and propose action.",
  coachFocus:
    "American learners often describe numbers without the business implication. BJT rewards the action after the data.",
  unlockAfter: ["bjt-keigo-foundation"],
  tags: ["BJT", "charts", "sales", "trend", "business-response"],
  checkpointHref: "/course/checkpoints/month-12#material-chart-prompts",
  textbookLabel: "Chart and graph interpretation",
  plainMeaning: "State what changed, why it may have changed, and what the company should do.",
  mentalModel:
    "Use a three-sentence frame: data fact, business meaning, proposed next action.",
  englishMistake:
    "Only saying 'sales increased' and not giving a business response.",
  pattern: "Xが増加しました。原因はYと考えられます。そのため、Zべきです。",
  examples: [
    {
      japanese: "売上は三か月連続で増加しています。",
      reading: "うりあげ は さんかげつ れんぞく で ぞうかしています。",
      english: "Sales have increased for three consecutive months.",
      note: "Start with a precise trend.",
    },
    {
      japanese: "原因は新商品の人気だと考えられます。",
      reading: "げんいん は しんしょうひん の にんき だ と かんがえられます。",
      english: "The cause is thought to be the popularity of the new product.",
      note: "Use cautious business phrasing.",
    },
    {
      japanese: "在庫を増やすべきです。",
      reading: "ざいこ を ふやす べき です。",
      english: "We should increase inventory.",
      note: "End with a business action.",
    },
  ],
  comparison: {
    leftLabel: "JLPT reading",
    leftText: "Often asks what the passage means.",
    rightLabel: "BJT response",
    rightText: "Often asks what a worker should decide or say next.",
  },
  mistakeTrap: {
    wrong: "売上が増えました。以上です。",
    better: "売上が増えました。そのため、在庫を増やすべきです。",
    why: "A BJT answer needs the business implication, not just the observed number.",
  },
  reveal: {
    japanese: "来店者数は減少しています。そのため、広告を見直す必要があります。",
    reading: "らいてんしゃすう は げんしょうしています。そのため、こうこく を みなおす ひつよう が あります。",
    english: "The number of visitors is decreasing. Therefore, we need to review the advertising.",
    items: [
      { label: "来店者数", content: "Visitor count." },
      { label: "減少しています", content: "Trend: decreasing." },
      { label: "そのため", content: "Result/action signal." },
      { label: "広告を見直す必要があります", content: "Business action: need to review ads." },
    ],
  },
  builder: {
    prompt: "Build: Sales increased, so we should increase inventory.",
    english: "Sales increased, so we should increase inventory.",
    tiles: ["売上", "が", "増加した", "ため", "在庫", "を", "増やす", "べきです"],
    correctOrder: ["売上", "が", "増加した", "ため", "在庫", "を", "増やす", "べきです"],
    explanation: "ため links the trend to the action. べきです gives the business recommendation.",
  },
  drill: {
    id: "bjt-chart-drill-1",
    conceptTags: ["business-response"],
    prompt: "Best BJT-style answer after a sales increase?",
    choices: [
      { id: "a", text: "売上が増えたため、在庫を増やすべきです。" },
      { id: "b", text: "売上です。" },
      { id: "c", text: "私は忙しいです。" },
      { id: "d", text: "コーヒーを飲みます。" },
    ],
    correctChoiceId: "a",
    explanation: "It states trend plus action.",
  },
  quiz: [
    {
      id: "q1",
      conceptTags: ["chart"],
      prompt: "A strong chart response includes...",
      choices: [
        { id: "a", text: "trend, likely meaning, and action" },
        { id: "b", text: "only one number" },
        { id: "c", text: "only a greeting" },
        { id: "d", text: "no conclusion" },
      ],
      correctChoiceId: "a",
      explanation: "BJT chart questions reward business interpretation.",
    },
    {
      id: "q2",
      conceptTags: ["増加", "減少"],
      prompt: "増加 and 減少 mean...",
      choices: [
        { id: "a", text: "increase and decrease" },
        { id: "b", text: "customer and employee" },
        { id: "c", text: "respectful and humble" },
        { id: "d", text: "today and tomorrow" },
      ],
      correctChoiceId: "a",
      explanation: "They are core chart trend words.",
    },
    {
      id: "q3",
      conceptTags: ["べき"],
      prompt: "在庫を増やすべきです expresses...",
      choices: [
        { id: "a", text: "a recommendation / should action" },
        { id: "b", text: "a direct object only" },
        { id: "c", text: "past experience" },
        { id: "d", text: "loanword spelling" },
      ],
      correctChoiceId: "a",
      explanation: "べきです gives a should-level recommendation.",
    },
  ],
});

const bjtBusinessResponse = coachModule({
  id: "bjt-business-response",
  title: "BJT Business Response: Apology, Constraint, Proposal",
  stage: "BJT_400",
  skill: "business",
  estimatedMinutes: 34,
  description:
    "Handle workplace scenarios with a polite three-part response instead of direct English-style answers.",
  coachFocus:
    "Americans often answer too directly. Business Japanese usually acknowledges, explains the constraint, then proposes the next action.",
  unlockAfter: ["bjt-chart-interpretation"],
  tags: ["BJT", "apology", "proposal", "email", "workplace"],
  checkpointHref: "/course/checkpoints/month-12#material-business-response",
  textbookLabel: "Business response strategy",
  plainMeaning: "A strong response acknowledges the other side, gives a polite constraint, and offers a concrete next step.",
  mentalModel:
    "Use the service recovery frame: cushion -> reason -> action. This works for email, phone, and meeting responses.",
  englishMistake:
    "Saying only 'I cannot' or 'No' without a cushion or alternative.",
  pattern: "申し訳ございません。Reason ため、できません。Alternative を提案します。",
  examples: [
    {
      japanese: "申し訳ございません。本日は対応できません。",
      reading: "もうしわけございません。ほんじつ は たいおうできません。",
      english: "I am very sorry. We cannot handle it today.",
      note: "Start with a professional cushion.",
    },
    {
      japanese: "担当者が不在のため、明日ご連絡いたします。",
      reading: "たんとうしゃ が ふざい の ため、あした ごれんらくいたします。",
      english: "Because the person in charge is absent, we will contact you tomorrow.",
      note: "Reason plus next action.",
    },
    {
      japanese: "別の日程をご提案してもよろしいでしょうか。",
      reading: "べつ の にってい を ごていあんしても よろしいでしょうか。",
      english: "May I propose another schedule?",
      note: "Polite alternative question.",
    },
  ],
  comparison: {
    leftLabel: "Too direct",
    leftText: "今日は無理です. It can sound abrupt in customer or manager situations.",
    rightLabel: "Business frame",
    rightText: "申し訳ございません + reason + next action keeps the interaction moving.",
  },
  mistakeTrap: {
    wrong: "できません。",
    better: "申し訳ございません。本日は対応できないため、明日ご連絡いたします。",
    why: "A bare negative gives no cushion, no reason, and no next step.",
  },
  reveal: {
    japanese: "申し訳ございません。担当者が不在のため、明日改めてご連絡いたします。",
    reading:
      "もうしわけございません。たんとうしゃ が ふざい の ため、あした あらためて ごれんらくいたします。",
    english:
      "I am very sorry. Because the person in charge is absent, we will contact you again tomorrow.",
    items: [
      { label: "申し訳ございません", content: "Formal apology/cushion." },
      { label: "担当者が不在のため", content: "Reason for the constraint." },
      { label: "明日改めて", content: "Next timing: again tomorrow." },
      { label: "ご連絡いたします", content: "Humble/formal contact action from our side." },
    ],
  },
  builder: {
    prompt: "Build: I am sorry. I will contact you tomorrow.",
    english: "I am sorry. I will contact you tomorrow.",
    tiles: ["申し訳ございません", "明日", "ご連絡", "いたします"],
    correctOrder: ["申し訳ございません", "明日", "ご連絡", "いたします"],
    explanation: "ご連絡いたします is a polished humble business action.",
  },
  drill: {
    id: "bjt-response-drill-1",
    conceptTags: ["business-response"],
    prompt: "Which response is strongest for a customer-facing delay?",
    choices: [
      { id: "a", text: "申し訳ございません。確認のうえ、明日ご連絡いたします。" },
      { id: "b", text: "無理です。" },
      { id: "c", text: "知りません。" },
      { id: "d", text: "忙しい。" },
    ],
    correctChoiceId: "a",
    explanation: "It apologizes, commits to checking, and gives a next action.",
  },
  quiz: [
    {
      id: "q1",
      conceptTags: ["apology"],
      prompt: "Which is a formal apology suitable for business?",
      choices: [
        { id: "a", text: "申し訳ございません" },
        { id: "b", text: "ごめんね" },
        { id: "c", text: "じゃあね" },
        { id: "d", text: "いただきます" },
      ],
      correctChoiceId: "a",
      explanation: "申し訳ございません is formal and business-appropriate.",
    },
    {
      id: "q2",
      conceptTags: ["business-response"],
      prompt: "A strong business refusal usually includes...",
      choices: [
        { id: "a", text: "cushion, reason, and alternative/next action" },
        { id: "b", text: "only 'no'" },
        { id: "c", text: "only slang" },
        { id: "d", text: "no context" },
      ],
      correctChoiceId: "a",
      explanation: "Business Japanese values relationship management plus action.",
    },
    {
      id: "q3",
      conceptTags: ["ご連絡いたします"],
      prompt: "ご連絡いたします means...",
      choices: [
        { id: "a", text: "I/we will contact you" },
        { id: "b", text: "You must contact me" },
        { id: "c", text: "I am eating" },
        { id: "d", text: "It is raining" },
      ],
      correctChoiceId: "a",
      explanation: "ご連絡いたします is a humble/polite business contact phrase.",
    },
  ],
});

const conversationModuleIds = [
  "m1-simple-repair",
  "m2-invite-lunch",
  "m3-making-plans-casual",
  "m4-telling-short-story",
  "m5-friend-advice",
  "m6-friendly-disagreement",
  "m7-office-small-talk",
  "m8-casual-problem-solving",
  "m9-discussing-culture",
  "m10-casual-to-formal-switch",
  "m11-deep-opinion-exchange",
  "m12-natural-fluency-loop",
] as const;

function toQuizQuestion(
  lesson: CasualConversationLesson,
  question: CasualConversationLesson["questions"][number],
  index: number,
): QuizQuestion {
  const ids = ["a", "b", "c", "d"];
  return {
    id: `${lesson.id}-conversation-q${index + 1}`,
    conceptTags: [
      "conversation",
      lesson.stage,
      lesson.level,
      ...lesson.naturalPhrases.slice(0, 2).map((phrase) => phrase.ja),
    ],
    prompt: question.prompt,
    japanese: question.promptJa,
    choices: question.choices.map((choice, choiceIndex) => ({
      id: ids[choiceIndex] ?? String(choiceIndex),
      text: choice,
    })),
    correctChoiceId: ids[question.correctIndex] ?? String(question.correctIndex),
    explanation: question.explanationEn,
  };
}

function conversationCoachModule(
  lesson: CasualConversationLesson,
  previousId?: string,
): LearningModule {
  const firstTurn = lesson.dialogue[0];
  const quiz = lesson.questions.map((question, index) =>
    toQuizQuestion(lesson, question, index),
  );
  const firstQuestion = quiz[0];

  return {
    id: `conversation-${lesson.id}`,
    title: `Conversation Lab: ${lesson.title}`,
    stage: lesson.stage,
    skill: "conversation",
    estimatedMinutes: 24,
    description: lesson.intent,
    coachFocus: lesson.englishSpeakerFocus,
    unlockAfter: previousId ? [`conversation-${previousId}`] : ["n5-kana-sound-map"],
    tags: [
      "conversation",
      "friendly-speech",
      lesson.stage,
      lesson.level,
      ...lesson.naturalPhrases.slice(0, 3).map((phrase) => phrase.ja),
    ],
    checkpointHref: `/course/checkpoints/month-${lesson.month}#${`month-${lesson.month}`}-casual-conversation`,
    steps: [
      {
        id: `${lesson.id}-goal`,
        type: "intro",
        title: "The social move",
        body: lesson.intent,
        conceptTags: ["conversation", lesson.stage],
        bullets: [
          `Setting: ${lesson.setting}`,
          `English-speaker focus: ${lesson.englishSpeakerFocus}`,
          `Grammar bridge: ${lesson.grammarBridge}`,
        ],
      },
      {
        id: `${lesson.id}-dialogue`,
        type: "example",
        title: "Real dialogue pass",
        body: "Read the dialogue aloud once for meaning, then again for rhythm. Do not translate word-by-word while speaking.",
        examples: lesson.dialogue.map((turn) => ({
          japanese: `${turn.speaker}: ${turn.ja}`,
          reading: turn.reading,
          english: turn.en,
          note: turn.note,
        })),
      },
      {
        id: `${lesson.id}-phrases`,
        type: "pattern",
        title: "Phrases to steal",
        body:
          "These are reusable normal-speech pieces. Put them into your next real conversation instead of memorizing only the full dialogue.",
        pattern: lesson.naturalPhrases.map((phrase) => phrase.ja).join(" / "),
        examples: lesson.naturalPhrases.map((phrase) => ({
          japanese: phrase.ja,
          reading: phrase.reading,
          english: phrase.en,
          note: phrase.nuance,
        })),
      },
      {
        id: `${lesson.id}-register`,
        type: "contrast",
        title: "Register control",
        body: "The same idea changes depending on whether you are speaking to a friend, classmate, coworker, customer, or manager.",
        comparison: {
          leftLabel: "Friend mode",
          leftText: lesson.registerNotes[1] ?? "Plain casual speech is for people who already speak casually with you.",
          rightLabel: "Safe mode",
          rightText: lesson.registerNotes[0] ?? "Start polite when the relationship is new or unclear.",
        },
      },
      {
        id: `${lesson.id}-reveal`,
        type: "tapReveal",
        title: "Sentence anatomy",
        body: "Open each chunk and say why it works socially.",
        japanese: firstTurn?.ja,
        reading: firstTurn?.reading,
        english: firstTurn?.en,
        revealItems: lesson.naturalPhrases.slice(0, 3).map((phrase) => ({
          label: phrase.ja,
          content: phrase.nuance,
        })),
      },
      {
        id: `${lesson.id}-drill`,
        type: "microDrill",
        title: "Quick check",
        body: "Choose the answer that fits the social goal.",
        drill: firstQuestion,
      },
      {
        id: `${lesson.id}-checkpoint`,
        type: "checkpoint",
        title: "Real-world assignment",
        body:
          "Use this lesson as live speech practice. The win condition is not perfect grammar; it is keeping the conversation moving in Japanese.",
        bullets: lesson.roleplaySteps,
      },
    ],
    quiz,
  };
}

const conversationModules = conversationModuleIds.map((id, index) => {
  const lesson = CASUAL_CONVERSATION_TRACK.find((entry) => entry.id === id);
  if (!lesson) {
    throw new Error(`Missing conversation lesson: ${id}`);
  }
  return conversationCoachModule(lesson, conversationModuleIds[index - 1]);
});

export const learningModules: LearningModule[] = [
  n5KanaSoundMap,
  n5SentenceOrder,
  n5ParticlesCore,
  n5TeFormFoundation,
  slangCasualSurvival,
  kansaiBenFoundation,
  n4CasualThoughts,
  n4Connectors,
  n4PotentialGiving,
  bridgeConnectors,
  bridgeListening,
  n3Purpose,
  n3HazuWakeBeki,
  n3PassiveCausative,
  n2FormalFrame,
  n2ContrastObligation,
  bjtKeigoFoundation,
  bjtChartInterpretation,
  bjtBusinessResponse,
  ...conversationModules,
];

export function getModuleById(moduleId: string): LearningModule | undefined {
  return learningModules.find((module) => module.id === moduleId);
}

export function getFirstModule(): LearningModule {
  return learningModules[0];
}

export function isModuleUnlocked(
  module: LearningModule,
  completedModuleIds: string[],
): boolean {
  if (!module.unlockAfter || module.unlockAfter.length === 0) return true;
  const completed = new Set(completedModuleIds);
  return module.unlockAfter.every((requiredId) => completed.has(requiredId));
}

export function getNextUnlockedModule(completedModuleIds: string[]): LearningModule {
  const completed = new Set(completedModuleIds);

  const next = learningModules.find((module) => {
    if (completed.has(module.id)) return false;
    return isModuleUnlocked(module, completedModuleIds);
  });

  return next ?? learningModules[learningModules.length - 1];
}

export function getNextModule(moduleId: string): LearningModule | undefined {
  const currentIndex = learningModules.findIndex((module) => module.id === moduleId);
  if (currentIndex < 0) return undefined;
  return learningModules[currentIndex + 1];
}

export function getModulesByStage(stage: LearningStage): LearningModule[] {
  return learningModules.filter((module) => module.stage === stage);
}

export function getStageProgress(
  stage: LearningStage,
  completedModuleIds: string[],
): { completed: number; total: number } {
  const modules = getModulesByStage(stage);
  const completed = modules.filter((module) =>
    completedModuleIds.includes(module.id),
  ).length;

  return {
    completed,
    total: modules.length,
  };
}
