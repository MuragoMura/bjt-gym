import type { LearningStage, QuizQuestion } from "@/lib/learning/types";

export type ImplementationTask = {
  id: string;
  title: string;
  status: "done" | "ready" | "next";
  why: string;
  route: string;
};

export type EightHundredHourPhase = {
  id: string;
  stage: LearningStage;
  title: string;
  hourStart: number;
  hourEnd: number;
  focus: string;
  dailyNonNegotiables: string[];
  outputTargets: string[];
  moduleIds: string[];
};

export type DiagnosticQuestion = QuizQuestion & {
  stage: LearningStage;
  recommendedModuleId: string;
};

export type FreeResponsePrompt = {
  id: string;
  stage: LearningStage;
  title: string;
  prompt: string;
  expectedJapanese: string[];
  requiredFragments: string[];
  modelAnswer: string;
  explanation: string;
  moduleId: string;
};

export type AudioCoachPrompt = {
  id: string;
  stage: LearningStage;
  title: string;
  japanese: string;
  reading: string;
  english: string;
  focus: string;
  shadowingSteps: string[];
  moduleId: string;
};

export type KanjiFocusCard = {
  id: string;
  stage: LearningStage;
  kanji: string;
  reading: string;
  meaning: string;
  components: string[];
  americanMnemonic: string;
  commonConfusion: string;
  compounds: { word: string; reading: string; meaning: string }[];
  prompt: string;
  moduleId: string;
};

export type BjtScenario = {
  id: string;
  title: string;
  situation: string;
  contextJa: string;
  reading: string;
  choices: {
    id: string;
    response: string;
    tone: "best" | "acceptable" | "too-direct" | "wrong-register";
    feedback: string;
  }[];
  bestChoiceId: string;
  moduleId: string;
};

export type SlangGuardrail = {
  id: string;
  phrase: string;
  reading: string;
  meaning: string;
  safeContext: string;
  unsafeContext: string;
  standardReplacement: string;
  moduleId: string;
};

export type GrammarContrast = {
  id: string;
  stage: LearningStage;
  title: string;
  left: string;
  right: string;
  plainEnglish: string;
  englishSpeakerTrap: string;
  mentalModel: string;
  examples: {
    japanese: string;
    reading: string;
    english: string;
    note: string;
  }[];
  quickTest: string;
  answer: string;
  moduleId: string;
};

export type VocabularyProductionPack = {
  id: string;
  stage: LearningStage;
  title: string;
  goal: string;
  words: { japanese: string; reading: string; english: string; usageHint: string }[];
  sentenceFrames: string[];
  outputChallenge: string;
  moduleId: string;
};

export type SourceBackedMethod = {
  id: string;
  title: string;
  sourceLabel: string;
  sourceUrl: string;
  insight: string;
  appApplication: string;
  drills: string[];
};

export type JapaneseReferenceInsight = {
  id: string;
  stage: LearningStage;
  title: string;
  sourceType: "dictionary" | "elementary-guide" | "official-guidance";
  sourceLabel: string;
  sourceUrl: string;
  japaneseSourceIdea: string;
  englishSpeakerTranslation: string;
  textbookTrap: string;
  courseApplication: string;
  drills: string[];
  moduleId: string;
};

export type CanDoMission = {
  id: string;
  stage: LearningStage;
  title: string;
  situation: string;
  canDo: string;
  preparation: string[];
  phrases: { japanese: string; reading: string; english: string; note: string }[];
  mission: string;
  moduleId: string;
};

export type PronunciationClinicCard = {
  id: string;
  stage: LearningStage;
  title: string;
  problem: string;
  americanHabit: string;
  correction: string;
  practiceLine: string;
  reading: string;
  drillSteps: string[];
  moduleId: string;
};

export type ImmersionAssignment = {
  id: string;
  stage: LearningStage;
  title: string;
  sourceType: string;
  whyItWorks: string;
  tasks: string[];
  proofOfWork: string;
  moduleId: string;
};

export type ExamBlueprint = {
  id: string;
  stage: LearningStage;
  title: string;
  sourceLabel: string;
  sourceUrl: string;
  sections: string[];
  trainThis: string[];
  avoidThis: string[];
  moduleIds: string[];
};

export type ErrorPattern = {
  id: string;
  stage: LearningStage;
  title: string;
  symptom: string;
  whyAmericansDoIt: string;
  diagnosisQuestions: string[];
  repairRoutine: string[];
  exampleWrong: string;
  exampleRight: string;
  moduleId: string;
};

export type SentenceSurgeryExercise = {
  id: string;
  stage: LearningStage;
  title: string;
  flawedJapanese: string;
  reading: string;
  intendedMeaning: string;
  errorTags: string[];
  requiredFixes: string[];
  correctedJapanese: string;
  explanation: string;
  moduleId: string;
};

export type MasteryRubric = {
  id: string;
  stage: LearningStage;
  title: string;
  canAdvanceWhen: string[];
  warningSigns: string[];
  proofTasks: string[];
  moduleIds: string[];
};

export type StageMaterialPack = {
  id: string;
  stage: LearningStage;
  title: string;
  learnerPromise: string;
  grammarGoals: string[];
  vocabularyDomains: {
    title: string;
    words: { japanese: string; reading: string; english: string; useItFor: string }[];
  }[];
  kanjiFocus: {
    title: string;
    items: { kanji: string; reading: string; meaning: string; warning: string }[];
  };
  readingTasks: string[];
  listeningTasks: string[];
  outputMissions: string[];
  englishSpeakerWarnings: string[];
  weeklyProtocol: string[];
  moduleIds: string[];
};

export type CapstoneProject = {
  id: string;
  stage: LearningStage;
  title: string;
  scenario: string;
  deliverables: string[];
  rubric: { criterion: string; excellent: string; needsWork: string }[];
  moduleIds: string[];
};

export type ConversationRoleplay = {
  id: string;
  stage: LearningStage;
  title: string;
  setting: string;
  turns: { speaker: string; japanese: string; reading: string; english: string; coachingNote: string }[];
  learnerChoices: { id: string; response: string; reading: string; feedback: string; best?: boolean }[];
  moduleId: string;
};

export type DailyConversationInsight = {
  id: string;
  stage: LearningStage;
  title: string;
  everydaySituation: string;
  textbookVersion: string;
  realLifeVersion: string;
  americanTrap: string;
  safeDefault: string;
  phrases: { japanese: string; reading: string; english: string; nuance: string }[];
  miniDrill: string;
  moduleId: string;
};

export type WritingClinicPrompt = {
  id: string;
  stage: LearningStage;
  title: string;
  prompt: string;
  checklist: string[];
  modelAnswer: string;
  reading: string;
  commonFailure: string;
  moduleId: string;
};

export type RegisterMatrixItem = {
  id: string;
  meaning: string;
  friend: string;
  teacher: string;
  workplace: string;
  customer: string;
  warning: string;
  moduleId: string;
};

export type KanjiComponentPath = {
  id: string;
  component: string;
  meaning: string;
  memoryHook: string;
  examples: { kanji: string; reading: string; meaning: string; whyItMatters: string }[];
};

export type ReadingDissection = {
  id: string;
  stage: LearningStage;
  title: string;
  passage: string;
  reading: string;
  english: string;
  sentenceMap: { part: string; job: string; learnerTrap: string }[];
  tasks: string[];
  moduleId: string;
};

export type GradedVocabCard = {
  id: string;
  stage: LearningStage;
  japanese: string;
  reading: string;
  romaji?: string;
  english: string;
  partOfSpeech: string;
  category?: string;
  romajiPhase?: "full" | "fading" | "none";
  difficulty: 1 | 2 | 3 | 4 | 5;
  sampleJapanese: string;
  sampleReading: string;
  sampleRomaji?: string;
  sampleEnglish: string;
  usageTip: string;
  collocations?: string[];
  englishSpeakerHint?: string;
  mistakeTrap?: string;
  productionPrompt?: string;
};

export type GradedVocabDeck = {
  id: string;
  stage: LearningStage;
  title: string;
  scaffoldNote: string;
  cards: GradedVocabCard[];
};

export type StageSentenceLadder = {
  id: string;
  stage: LearningStage;
  title: string;
  focus: string;
  scaffoldNote: string;
  linkedModuleId: string;
  steps: {
    japanese: string;
    reading: string;
    romaji?: string;
    english: string;
    coachNote: string;
  }[];
};

export type EnglishSpeakerTrapClinic = {
  id: string;
  stage: LearningStage;
  title: string;
  falseEnglishInstinct: string;
  japaneseReality: string;
  repairMove: string;
  linkedModuleId: string;
  miniPairs: {
    wrong: string;
    better: string;
    why: string;
  }[];
};

export const implementationTasks: ImplementationTask[] = [
  {
    id: "guided-player",
    title: "Guided module player for every major course step",
    status: "done",
    why: "Turns static lessons into press-Next coaching modules with quizzes and weak-point capture.",
    route: "/course",
  },
  {
    id: "placement",
    title: "Placement diagnostic",
    status: "done",
    why: "Places a learner into N5, slang/Kansai, N4, Bridge, N3, N2, or BJT instead of assuming zero.",
    route: "/course/placement",
  },
  {
    id: "weak-review",
    title: "Weak-point review player",
    status: "done",
    why: "Uses saved weak concept tags to create targeted retests and clear weak tags after passing.",
    route: "/course/review",
  },
  {
    id: "planner",
    title: "800-hour daily planner",
    status: "done",
    why: "Converts the 800-hour strategy into phase-specific daily work and output targets.",
    route: "/course/planner",
  },
  {
    id: "free-response",
    title: "Free-response drills",
    status: "done",
    why: "Moves beyond multiple choice into typed production, translation, rewrite, and business response.",
    route: "/course/free-response",
  },
  {
    id: "audio-coach",
    title: "Audio and shadowing coach",
    status: "done",
    why: "Targets English-speaker pronunciation, mora timing, long vowels, small っ, and formal shadowing.",
    route: "/course/audio-coach",
  },
  {
    id: "kanji-engine",
    title: "Kanji learning engine",
    status: "done",
    why: "Teaches kanji through components, confusions, compounds, mnemonics, and production prompts.",
    route: "/course/kanji-engine",
  },
  {
    id: "bjt-scenarios",
    title: "BJT workplace scenario simulator",
    status: "done",
    why: "Practices apology, constraints, chart decisions, keigo, and customer-facing response tone.",
    route: "/course/bjt-scenarios",
  },
  {
    id: "slang-guardrails",
    title: "Slang and Kansai usage guardrails",
    status: "done",
    why: "Teaches casual/dialect recognition while protecting formal JLPT/BJT output quality.",
    route: "/course/slang-guardrails",
  },
  {
    id: "course-atlas",
    title: "Full 800-hour curriculum atlas",
    status: "done",
    why: "Shows every phase, module, tool, and output target as a clickable map instead of hiding the course plan in text.",
    route: "/course/atlas",
  },
  {
    id: "grammar-contrasts",
    title: "English-speaker grammar contrast bank",
    status: "done",
    why: "Teaches the pairs Americans confuse by comparing mental models, traps, examples, and quick tests.",
    route: "/course/grammar-contrasts",
  },
  {
    id: "vocab-production",
    title: "Vocabulary production packs",
    status: "done",
    why: "Turns vocab from passive lists into sentence frames, usage hints, and output challenges.",
    route: "/course/vocab-production",
  },
  {
    id: "mock-test",
    title: "Stage mock-test center",
    status: "done",
    why: "Creates stage-specific mixed quizzes from module data so learners can prove retention before moving on.",
    route: "/course/mock-test",
  },
  {
    id: "method-library",
    title: "Source-backed learning method library",
    status: "done",
    why: "Converts official resources and learning-science findings into concrete drills used by the course.",
    route: "/course/methods",
  },
  {
    id: "can-do-missions",
    title: "Can-do communication missions",
    status: "done",
    why: "Uses JF-style can-do outcomes so each study block ends in a real communicative action.",
    route: "/course/can-do-missions",
  },
  {
    id: "pronunciation-clinic",
    title: "English-speaker pronunciation clinic",
    status: "done",
    why: "Targets mora timing, small っ, long vowels, ん, pitch awareness, and business rhythm.",
    route: "/course/pronunciation-clinic",
  },
  {
    id: "immersion-ladder",
    title: "Immersion ladder",
    status: "done",
    why: "Turns native/public learner media into graded tasks with proof-of-work instead of passive watching.",
    route: "/course/immersion",
  },
  {
    id: "exam-blueprints",
    title: "JLPT and BJT exam blueprints",
    status: "done",
    why: "Connects official test formats to daily training behaviors without pretending there is a fixed hidden word list.",
    route: "/course/exam-blueprints",
  },
  {
    id: "error-taxonomy",
    title: "English-speaker error taxonomy",
    status: "done",
    why: "Diagnoses mistakes by cause, not just answer key, so learners know what habit to repair.",
    route: "/course/error-taxonomy",
  },
  {
    id: "sentence-surgery",
    title: "Sentence surgery correction lab",
    status: "done",
    why: "Asks learners to repair flawed Japanese and checks whether the important fixes are present.",
    route: "/course/sentence-surgery",
  },
  {
    id: "review-scheduler",
    title: "Meticulous review scheduler",
    status: "done",
    why: "Combines due retests, weak tags, next modules, and production tasks into a precise daily queue.",
    route: "/course/review-scheduler",
  },
  {
    id: "mastery-rubric",
    title: "Stage mastery rubrics",
    status: "done",
    why: "Defines proof tasks and warning signs before advancing from N5 through BJT.",
    route: "/course/mastery-rubric",
  },
  {
    id: "quality-control",
    title: "Course quality-control audit",
    status: "done",
    why: "Audits every module for robust lesson anatomy: drills, traps, contrasts, quizzes, tags, and material links.",
    route: "/course/quality-control",
  },
  {
    id: "level-materials",
    title: "All-level material expansion packs",
    status: "done",
    why: "Adds dense, stage-by-stage study material for N5, slang/Kansai, N4, Bridge, N3, N2, and BJT.",
    route: "/course/level-materials",
  },
  {
    id: "adaptive-coach",
    title: "Adaptive one-hour coach console",
    status: "done",
    why: "Combines next module, weak tags, due retests, output work, and immersion into one exact session.",
    route: "/course/adaptive-coach",
  },
  {
    id: "capstones",
    title: "Level capstone projects",
    status: "done",
    why: "Forces each stage to end with a realistic performance artifact instead of just page completion.",
    route: "/course/capstones",
  },
  {
    id: "roleplay",
    title: "Conversation roleplay lab",
    status: "done",
    why: "Adds choice-based dialogues for self-intro, teacher, workplace, and customer settings.",
    route: "/course/roleplay",
  },
  {
    id: "writing-clinic",
    title: "Writing clinic",
    status: "done",
    why: "Gives stage-specific writing prompts, checklists, model answers, and common-failure warnings.",
    route: "/course/writing-clinic",
  },
  {
    id: "register-matrix",
    title: "Register matrix",
    status: "done",
    why: "Shows how the same meaning changes between friend, teacher, workplace, and customer Japanese.",
    route: "/course/register-matrix",
  },
  {
    id: "kanji-ladder",
    title: "Kanji component ladder",
    status: "done",
    why: "Groups kanji by components and memory hooks so kanji growth feels structured instead of random.",
    route: "/course/kanji-ladder",
  },
  {
    id: "reading-dissection",
    title: "Reading dissection lab",
    status: "done",
    why: "Breaks passages into sentence jobs, traps, and tasks so reading is active and coach-guided.",
    route: "/course/reading-dissection",
  },
  {
    id: "graded-vocab",
    title: "Graded vocabulary decks",
    status: "done",
    why: "Adds level-specific easy vocabulary with sample sentences, hiragana, and romaji that fades out after N5.",
    route: "/course/graded-vocab",
  },
];

export const stageSentenceLadders: StageSentenceLadder[] = [
  {
    id: "ladder-n5-routine-particles",
    stage: "N5",
    title: "N5 ladder: one routine sentence becomes a real paragraph",
    focus: "Particles, kana-first reading, and verb-final instinct",
    scaffoldNote:
      "N5 keeps romaji visible as a pronunciation checksum. Read the hiragana line first, then use romaji only to catch vowel mistakes.",
    linkedModuleId: "n5-sentence-order",
    steps: [
      {
        japanese: "私は学生です。",
        reading: "わたし は がくせい です。",
        romaji: "watashi wa gakusei desu.",
        english: "I am a student.",
        coachNote: "は sets the frame: as for me. Do not hear it as the English word is.",
      },
      {
        japanese: "毎朝、コーヒーを飲みます。",
        reading: "まいあさ、こーひー を のみます。",
        romaji: "maiasa, koohii o nomimasu.",
        english: "Every morning, I drink coffee.",
        coachNote: "を marks coffee as the thing receiving the action drink.",
      },
      {
        japanese: "夜、家で日本語を勉強します。",
        reading: "よる、いえ で にほんご を べんきょうします。",
        romaji: "yoru, ie de nihongo o benkyou shimasu.",
        english: "At night, I study Japanese at home.",
        coachNote: "で marks where the action happens. The action still waits at the end.",
      },
      {
        japanese: "今日は図書館で本を読みました。",
        reading: "きょう は としょかん で ほん を よみました。",
        romaji: "kyou wa toshokan de hon o yomimashita.",
        english: "Today, I read a book at the library.",
        coachNote: "Past tense lives on the final verb, not on every earlier word.",
      },
    ],
  },
  {
    id: "ladder-slang-register-conversion",
    stage: "SLANG_KANSAI",
    title: "Slang/Kansai ladder: understand casual, answer safely",
    focus: "Recognition-first slang and dialect conversion",
    scaffoldNote:
      "This stage teaches recognition without encouraging unsafe output. The goal is to understand casual Japanese and convert it into standard polite Japanese.",
    linkedModuleId: "slang-casual-survival",
    steps: [
      {
        japanese: "これ、めっちゃいい。",
        reading: "これ、めっちゃ いい。",
        english: "This is super good.",
        coachNote: "Friend-safe. For teachers or work, convert めっちゃ to とても.",
      },
      {
        japanese: "これはとてもいいです。",
        reading: "これは とても いいです。",
        english: "This is very good.",
        coachNote: "Same meaning, safer register. This is the active-output version.",
      },
      {
        japanese: "ほんまに分からへん。",
        reading: "ほんまに わからへん。",
        english: "I really do not understand.",
        coachNote: "Kansai recognition: へん maps to standard ない.",
      },
      {
        japanese: "本当に分かりません。",
        reading: "ほんとうに わかりません。",
        english: "I really do not understand.",
        coachNote: "Standard polite rewrite. Use this with teachers, coworkers, and customers.",
      },
    ],
  },
  {
    id: "ladder-n4-reason-help",
    stage: "N4",
    title: "N4 ladder: explain a problem and ask for help",
    focus: "Reasons, potential form, and help direction",
    scaffoldNote:
      "N4 starts fading romaji. If a line feels hard, read the hiragana aloud twice before checking the English.",
    linkedModuleId: "n4-karanode-kedo",
    steps: [
      {
        japanese: "電車が遅れています。",
        reading: "でんしゃ が おくれています。",
        romaji: "densha ga okurete imasu.",
        english: "The train is running late.",
        coachNote: "が spotlights the thing with the state: the train is the late thing.",
      },
      {
        japanese: "電車が遅れているので、少し遅れます。",
        reading: "でんしゃ が おくれている ので、すこし おくれます。",
        romaji: "densha ga okurete iru node, sukoshi okuremasu.",
        english: "Because the train is late, I will be a little late.",
        coachNote: "ので is a softer reason than から for polite explanations.",
      },
      {
        japanese: "この資料を確認できますか。",
        reading: "この しりょう を かくにんできますか。",
        english: "Can you check this document?",
        coachNote: "できる marks ability/possibility. The object still takes を.",
      },
      {
        japanese: "確認してもらえると助かります。",
        reading: "かくにんして もらえる と たすかります。",
        english: "It would help if I could have you check it.",
        coachNote: "もらえる tracks receiving help. This is more natural than a blunt command.",
      },
    ],
  },
  {
    id: "ladder-bridge-paragraph-signals",
    stage: "BRIDGE",
    title: "Bridge ladder: stop translating and follow the argument",
    focus: "Connector logic, omitted subjects, and summary compression",
    scaffoldNote:
      "Bridge material trains paragraph survival: you do not need every word if you can track the sentence jobs.",
    linkedModuleId: "bridge-reading-connectors",
    steps: [
      {
        japanese: "日本語の勉強は楽しいです。",
        reading: "にほんご の べんきょう は たのしい です。",
        english: "Studying Japanese is fun.",
        coachNote: "This sets the main claim. は marks the topic of the paragraph.",
      },
      {
        japanese: "しかし、漢字を覚えるのは時間がかかります。",
        reading: "しかし、かんじ を おぼえる の は じかん が かかります。",
        english: "However, memorizing kanji takes time.",
        coachNote: "しかし turns the direction. Expect contrast, not more support.",
      },
      {
        japanese: "そのため、毎日少しずつ復習する必要があります。",
        reading: "そのため、まいにち すこしずつ ふくしゅうする ひつよう が あります。",
        english: "Therefore, it is necessary to review little by little every day.",
        coachNote: "そのため converts the problem into an action.",
      },
      {
        japanese: "つまり、短い復習を続けることが大切です。",
        reading: "つまり、みじかい ふくしゅう を つづける こと が たいせつ です。",
        english: "In other words, continuing short reviews is important.",
        coachNote: "つまり compresses the paragraph. This is where a test often hides the answer.",
      },
    ],
  },
  {
    id: "ladder-n3-purpose-expectation",
    stage: "N3",
    title: "N3 ladder: purpose, ability state, and expectation",
    focus: "ために vs ように, はず, and わけ",
    scaffoldNote:
      "N3 sentences get longer, but the same coach rule holds: find the goal, the state, the expectation, and the explanation.",
    linkedModuleId: "n3-tameni-youni",
    steps: [
      {
        japanese: "日本で働くために、日本語を勉強しています。",
        reading: "にほん で はたらく ために、にほんご を べんきょうしています。",
        english: "I am studying Japanese in order to work in Japan.",
        coachNote: "ために fits an intentional goal that the learner controls.",
      },
      {
        japanese: "会議で話せるように、毎日練習しています。",
        reading: "かいぎ で はなせる ように、まいにち れんしゅうしています。",
        english: "I practice every day so that I can speak in meetings.",
        coachNote: "ように fits an ability-state target: become able to speak.",
      },
      {
        japanese: "毎日練習しているので、少しずつ話せるはずです。",
        reading: "まいにち れんしゅうしている ので、すこしずつ はなせる はず です。",
        english: "Because I practice every day, I should gradually be able to speak.",
        coachNote: "はず is expectation based on evidence, not a command.",
      },
      {
        japanese: "練習量が足りないわけではありません。",
        reading: "れんしゅうりょう が たりない わけ では ありません。",
        english: "It is not that the amount of practice is insufficient.",
        coachNote: "わけ handles explanation logic. Do not translate it as one fixed English word.",
      },
    ],
  },
  {
    id: "ladder-n2-formal-argument",
    stage: "N2",
    title: "N2 ladder: formal argument without English bulk",
    focus: "Basis, linked change, concession, and implication",
    scaffoldNote:
      "N2 rewards compact formal logic. Train connector choice by the job it performs, not by memorized English gloss.",
    linkedModuleId: "n2-formal-grammar-frame",
    steps: [
      {
        japanese: "調査結果に基づいて、方針を変更します。",
        reading: "ちょうさけっか に もとづいて、ほうしん を へんこうします。",
        english: "Based on the survey results, we will change the policy.",
        coachNote: "に基づいて gives the basis for a decision.",
      },
      {
        japanese: "需要の増加に伴って、在庫管理が重要になりました。",
        reading: "じゅよう の ぞうか に ともなって、ざいこかんり が じゅうよう に なりました。",
        english: "As demand increased, inventory management became important.",
        coachNote: "に伴って links two changes moving together.",
      },
      {
        japanese: "費用は高いものの、効果は期待できます。",
        reading: "ひよう は たかい ものの、こうか は きたいできます。",
        english: "Although the cost is high, we can expect results.",
        coachNote: "ものの is concession: yes, A is true, but B still matters.",
      },
      {
        japanese: "このままでは、納期に遅れかねません。",
        reading: "このまま では、のうき に おくれかねません。",
        english: "At this rate, we may miss the delivery deadline.",
        coachNote: "かねません warns about a negative possibility. It is formal and risk-focused.",
      },
    ],
  },
  {
    id: "ladder-bjt-response-action",
    stage: "BJT_400",
    title: "BJT ladder: data, apology, and next action",
    focus: "Workplace response frames and business-safe keigo",
    scaffoldNote:
      "BJT content is not just Japanese knowledge. Every line should move the workplace situation toward a safe next action.",
    linkedModuleId: "bjt-business-response",
    steps: [
      {
        japanese: "売上は三か月連続で増加しています。",
        reading: "うりあげ は さんかげつ れんぞく で ぞうかしています。",
        english: "Sales have increased for three consecutive months.",
        coachNote: "Start with the trend. Use は to frame the metric.",
      },
      {
        japanese: "そのため、在庫を増やす必要があります。",
        reading: "そのため、ざいこ を ふやす ひつよう が あります。",
        english: "Therefore, we need to increase inventory.",
        coachNote: "BJT wants the action after the data.",
      },
      {
        japanese: "申し訳ございません。状況を確認いたします。",
        reading: "もうしわけございません。じょうきょう を かくにんいたします。",
        english: "I sincerely apologize. I will check the situation.",
        coachNote: "Apology plus action beats apology alone.",
      },
      {
        japanese: "確認のうえ、本日中にご連絡いたします。",
        reading: "かくにん の うえ、ほんじつちゅう に ごれんらくいたします。",
        english: "After checking, I will contact you by the end of today.",
        coachNote: "Deadline plus humble contact phrase makes the response customer-safe.",
      },
    ],
  },
];

export const englishSpeakerTrapClinics: EnglishSpeakerTrapClinic[] = [
  {
    id: "trap-n5-particles-are-labels",
    stage: "N5",
    title: "Particles are labels, not English prepositions",
    falseEnglishInstinct: "Search for the English word that equals は, が, を, に, or で.",
    japaneseReality: "Particles label sentence jobs. Their English translation changes by context.",
    repairMove: "Ask: topic, spotlight subject, object, destination/time, or action scene?",
    linkedModuleId: "n5-particles-core",
    miniPairs: [
      { wrong: "私は水は飲みます。", better: "私は水を飲みます。", why: "Water is not the topic here. It receives the action drink." },
      { wrong: "学校で行きます。", better: "学校に行きます。", why: "Going points to a destination, so use に." },
    ],
  },
  {
    id: "trap-slang-output-leak",
    stage: "SLANG_KANSAI",
    title: "Understanding slang does not make it safe output",
    falseEnglishInstinct: "If native speakers say it, I should use it too.",
    japaneseReality: "Register is part of meaning. Casual speech can be correct and still unsafe.",
    repairMove: "Convert every casual phrase into a teacher-safe or customer-safe version.",
    linkedModuleId: "slang-casual-survival",
    miniPairs: [
      { wrong: "先生、めっちゃやばいです。", better: "先生、とても分かりやすかったです。", why: "The first is friend-level. The second is polite and specific." },
      { wrong: "分からへんです。", better: "分かりません。", why: "Mixing dialect/casual recognition into polite output sounds unstable." },
    ],
  },
  {
    id: "trap-n4-masu-inside-quotes",
    stage: "N4",
    title: "Plain form goes inside many N4 structures",
    falseEnglishInstinct: "Polite sentence means every verb should be ます.",
    japaneseReality: "The outer sentence can be polite while the embedded clause uses plain form.",
    repairMove: "Before と思います, と言いました, and many noun-modifying clauses, check for plain form.",
    linkedModuleId: "n4-casual-thoughts",
    miniPairs: [
      { wrong: "日本語は難しいですと思います。", better: "日本語は難しいと思います。", why: "Use plain 難しい before と思います." },
      { wrong: "明日行きますと思います。", better: "明日行くと思います。", why: "The thought content uses plain 行く." },
    ],
  },
  {
    id: "trap-bridge-unknown-word-panic",
    stage: "BRIDGE",
    title: "One unknown word should not stop the paragraph",
    falseEnglishInstinct: "If I miss one word, I cannot understand the sentence.",
    japaneseReality: "Connectors and sentence endings often reveal the argument even with unknown vocabulary.",
    repairMove: "Mark claim, contrast, reason, result, and conclusion before opening a dictionary.",
    linkedModuleId: "bridge-reading-connectors",
    miniPairs: [
      { wrong: "Translate every word first.", better: "Find しかし, そのため, つまり first.", why: "Connector jobs show the paragraph skeleton." },
      { wrong: "Assume every sentence repeats 私.", better: "Track omitted subjects from context.", why: "Japanese often omits the subject when it is recoverable." },
    ],
  },
  {
    id: "trap-n3-purpose-overuse",
    stage: "N3",
    title: "ために is not the only purpose tool",
    falseEnglishInstinct: "Translate every 'so that' as ために.",
    japaneseReality: "ために fits intentional action goals; ように fits ability/state targets.",
    repairMove: "If the goal contains can, become able to, not happen, or a state, test ように first.",
    linkedModuleId: "n3-tameni-youni",
    miniPairs: [
      { wrong: "漢字が読めるために練習します。", better: "漢字が読めるように練習します。", why: "読める is an ability state, so ように fits." },
      { wrong: "日本で働けるために勉強します。", better: "日本で働けるように勉強します。", why: "働ける is potential/ability." },
    ],
  },
  {
    id: "trap-n2-connector-gloss",
    stage: "N2",
    title: "Formal connectors are jobs, not fancy synonyms",
    falseEnglishInstinct: "Pick the connector whose English gloss sounds closest.",
    japaneseReality: "N2 connectors encode relationship: basis, accompanying change, concession, scope, or risk.",
    repairMove: "Name the relationship before choosing the grammar pattern.",
    linkedModuleId: "n2-formal-grammar-frame",
    miniPairs: [
      { wrong: "需要の増加に基づいて、在庫も増えました。", better: "需要の増加に伴って、在庫も増えました。", why: "Two changes move together, so に伴って fits better than basis." },
      { wrong: "高いに伴って、必要です。", better: "高いものの、必要です。", why: "This is concession: high, but necessary." },
    ],
  },
  {
    id: "trap-bjt-keigo-direction",
    stage: "BJT_400",
    title: "Keigo follows actor direction",
    falseEnglishInstinct: "Polite words make any sentence more polite.",
    japaneseReality: "Respectful forms raise the other side. Humble forms lower your side toward the other side.",
    repairMove: "Before choosing keigo, ask: whose action is this?",
    linkedModuleId: "bjt-keigo-foundation",
    miniPairs: [
      { wrong: "私はいらっしゃいます。", better: "私が伺います。", why: "Do not raise your own action. Humble your visit/go action." },
      { wrong: "お客様が伺います。", better: "お客様がいらっしゃいます。", why: "Raise the customer's action with 尊敬語." },
    ],
  },
];

const supplementalGradedVocabDecks: GradedVocabDeck[] = [
  {
    id: "graded-vocab-n5-expansion",
    stage: "N5",
    title: "N5 survival vocabulary expansion",
    scaffoldNote:
      "Extra N5 words stay kana-first with romaji visible. The goal is not memorizing isolated words; it is hearing a short English idea and producing a tiny Japanese sentence.",
    cards: [
      {
        id: "n5-vocab-hito",
        stage: "N5",
        japanese: "人",
        reading: "ひと",
        romaji: "hito",
        english: "person",
        partOfSpeech: "noun",
        category: "people",
        romajiPhase: "full",
        difficulty: 1,
        sampleJapanese: "あの人は先生です。",
        sampleReading: "あの ひと は せんせい です。",
        sampleRomaji: "ano hito wa sensei desu.",
        sampleEnglish: "That person is a teacher.",
        usageTip: "人 is safer than guessing gender. Japanese often describes the role first.",
        collocations: ["この人", "あの人", "日本人"],
        englishSpeakerHint: "Think of は as setting up the person you are talking about.",
        productionPrompt: "Say: That person is American.",
      },
      {
        id: "n5-vocab-tomodachi",
        stage: "N5",
        japanese: "友だち",
        reading: "ともだち",
        romaji: "tomodachi",
        english: "friend",
        partOfSpeech: "noun",
        category: "people",
        romajiPhase: "full",
        difficulty: 1,
        sampleJapanese: "友だちと日本語を勉強します。",
        sampleReading: "ともだち と にほんご を べんきょうします。",
        sampleRomaji: "tomodachi to nihongo o benkyou shimasu.",
        sampleEnglish: "I study Japanese with a friend.",
        usageTip: "と means with when it follows a person.",
        collocations: ["友だちと", "友だちの家", "いい友だち"],
        englishSpeakerHint: "English puts with before the friend; Japanese puts と after the friend.",
        productionPrompt: "Say: I go to school with a friend.",
      },
      {
        id: "n5-vocab-sensei",
        stage: "N5",
        japanese: "先生",
        reading: "せんせい",
        romaji: "sensei",
        english: "teacher",
        partOfSpeech: "noun/title",
        category: "people",
        romajiPhase: "full",
        difficulty: 1,
        sampleJapanese: "先生に聞きます。",
        sampleReading: "せんせい に ききます。",
        sampleRomaji: "sensei ni kikimasu.",
        sampleEnglish: "I ask the teacher.",
        usageTip: "聞きます can mean listen or ask. The person you ask often takes に.",
        collocations: ["先生に聞く", "日本語の先生", "田中先生"],
        englishSpeakerHint: "Do not translate に as a fixed English word. Here it points to the person you direct the question toward.",
        productionPrompt: "Say: I ask my teacher.",
      },
      {
        id: "n5-vocab-okaasan",
        stage: "N5",
        japanese: "お母さん",
        reading: "おかあさん",
        romaji: "okaasan",
        english: "mother, mom",
        partOfSpeech: "noun",
        category: "family",
        romajiPhase: "full",
        difficulty: 1,
        sampleJapanese: "お母さんは家にいます。",
        sampleReading: "おかあさん は いえ に います。",
        sampleRomaji: "okaasan wa ie ni imasu.",
        sampleEnglish: "My mom is at home.",
        usageTip: "います is for people and animals. あります is for objects and events.",
        collocations: ["お母さん", "母", "家族"],
        mistakeTrap: "Do not use あります for your mom.",
        productionPrompt: "Say: My father is at home.",
      },
      {
        id: "n5-vocab-ima",
        stage: "N5",
        japanese: "今",
        reading: "いま",
        romaji: "ima",
        english: "now",
        partOfSpeech: "time word",
        category: "time",
        romajiPhase: "full",
        difficulty: 1,
        sampleJapanese: "今、勉強しています。",
        sampleReading: "いま、べんきょうして います。",
        sampleRomaji: "ima, benkyou shite imasu.",
        sampleEnglish: "I am studying now.",
        usageTip: "Time words like 今 often do not need a particle.",
        collocations: ["今から", "今は", "今、"],
        englishSpeakerHint: "Japanese does not need an English-style helping verb like am.",
        productionPrompt: "Say: I am eating now.",
      },
      {
        id: "n5-vocab-kyou",
        stage: "N5",
        japanese: "今日",
        reading: "きょう",
        romaji: "kyou",
        english: "today",
        partOfSpeech: "time word",
        category: "time",
        romajiPhase: "full",
        difficulty: 1,
        sampleJapanese: "今日は寒いです。",
        sampleReading: "きょう は さむい です。",
        sampleRomaji: "kyou wa samui desu.",
        sampleEnglish: "Today is cold.",
        usageTip: "今日 は means today is the topic frame.",
        collocations: ["今日は", "今日の朝", "今日から"],
        englishSpeakerHint: "Use は when today is what you want to comment on.",
        productionPrompt: "Say: Today is busy.",
      },
      {
        id: "n5-vocab-ashita",
        stage: "N5",
        japanese: "明日",
        reading: "あした",
        romaji: "ashita",
        english: "tomorrow",
        partOfSpeech: "time word",
        category: "time",
        romajiPhase: "full",
        difficulty: 1,
        sampleJapanese: "明日、学校に行きます。",
        sampleReading: "あした、がっこう に いきます。",
        sampleRomaji: "ashita, gakkou ni ikimasu.",
        sampleEnglish: "Tomorrow, I will go to school.",
        usageTip: "Use に for the destination with 行きます.",
        collocations: ["明日から", "明日の朝", "明日は"],
        productionPrompt: "Say: Tomorrow, I will go home.",
      },
      {
        id: "n5-vocab-kinou",
        stage: "N5",
        japanese: "昨日",
        reading: "きのう",
        romaji: "kinou",
        english: "yesterday",
        partOfSpeech: "time word",
        category: "time",
        romajiPhase: "full",
        difficulty: 1,
        sampleJapanese: "昨日、映画を見ました。",
        sampleReading: "きのう、えいが を みました。",
        sampleRomaji: "kinou, eiga o mimashita.",
        sampleEnglish: "Yesterday, I watched a movie.",
        usageTip: "Yesterday does not need に. Use past polite form 見ました.",
        collocations: ["昨日は", "昨日の夜", "昨日から"],
        productionPrompt: "Say: Yesterday, I read a book.",
      },
      {
        id: "n5-vocab-maiasa",
        stage: "N5",
        japanese: "毎朝",
        reading: "まいあさ",
        romaji: "maiasa",
        english: "every morning",
        partOfSpeech: "time word",
        category: "routine",
        romajiPhase: "full",
        difficulty: 2,
        sampleJapanese: "毎朝、コーヒーを飲みます。",
        sampleReading: "まいあさ、こーひー を のみます。",
        sampleRomaji: "maiasa, koohii o nomimasu.",
        sampleEnglish: "Every morning, I drink coffee.",
        usageTip: "毎朝 is a routine anchor. Put it early, then say the action.",
        collocations: ["毎朝飲む", "毎朝行く", "毎朝六時"],
        productionPrompt: "Say: Every morning, I study Japanese.",
      },
      {
        id: "n5-vocab-arimasu",
        stage: "N5",
        japanese: "あります",
        reading: "あります",
        romaji: "arimasu",
        english: "there is, have; exists for things",
        partOfSpeech: "verb",
        category: "core verbs",
        romajiPhase: "full",
        difficulty: 2,
        sampleJapanese: "机の上に本があります。",
        sampleReading: "つくえ の うえ に ほん が あります。",
        sampleRomaji: "tsukue no ue ni hon ga arimasu.",
        sampleEnglish: "There is a book on the desk.",
        usageTip: "あります is for objects, plants, ideas, and events.",
        collocations: ["本があります", "予定があります", "時間があります"],
        mistakeTrap: "Use います for people and animals.",
        productionPrompt: "Say: There is water on the table.",
      },
      {
        id: "n5-vocab-imasu",
        stage: "N5",
        japanese: "います",
        reading: "います",
        romaji: "imasu",
        english: "there is; exists for people/animals",
        partOfSpeech: "verb",
        category: "core verbs",
        romajiPhase: "full",
        difficulty: 2,
        sampleJapanese: "部屋に犬がいます。",
        sampleReading: "へや に いぬ が います。",
        sampleRomaji: "heya ni inu ga imasu.",
        sampleEnglish: "There is a dog in the room.",
        usageTip: "います uses が to spotlight the living thing that exists.",
        collocations: ["人がいます", "犬がいます", "友だちがいます"],
        englishSpeakerHint: "Japanese says the place, then spotlights what exists there.",
        productionPrompt: "Say: There is a teacher at school.",
      },
      {
        id: "n5-vocab-ikimasu",
        stage: "N5",
        japanese: "行きます",
        reading: "いきます",
        romaji: "ikimasu",
        english: "go",
        partOfSpeech: "verb",
        category: "movement",
        romajiPhase: "full",
        difficulty: 2,
        sampleJapanese: "駅に行きます。",
        sampleReading: "えき に いきます。",
        sampleRomaji: "eki ni ikimasu.",
        sampleEnglish: "I go to the station.",
        usageTip: "Destination usually takes に or へ; に feels like arrival target.",
        collocations: ["学校に行く", "日本へ行く", "友だちと行く"],
        productionPrompt: "Say: I go to Japan with a friend.",
      },
      {
        id: "n5-vocab-kimasu",
        stage: "N5",
        japanese: "来ます",
        reading: "きます",
        romaji: "kimasu",
        english: "come",
        partOfSpeech: "verb",
        category: "movement",
        romajiPhase: "full",
        difficulty: 2,
        sampleJapanese: "友だちが家に来ます。",
        sampleReading: "ともだち が いえ に きます。",
        sampleRomaji: "tomodachi ga ie ni kimasu.",
        sampleEnglish: "My friend comes to my house.",
        usageTip: "が can introduce who is coming.",
        collocations: ["家に来る", "明日来る", "先生が来る"],
        productionPrompt: "Say: The teacher will come tomorrow.",
      },
      {
        id: "n5-vocab-mimasu",
        stage: "N5",
        japanese: "見ます",
        reading: "みます",
        romaji: "mimasu",
        english: "see, watch, look",
        partOfSpeech: "verb",
        category: "core verbs",
        romajiPhase: "full",
        difficulty: 2,
        sampleJapanese: "週末に映画を見ます。",
        sampleReading: "しゅうまつ に えいが を みます。",
        sampleRomaji: "shuumatsu ni eiga o mimasu.",
        sampleEnglish: "I watch a movie on the weekend.",
        usageTip: "The thing watched takes を.",
        collocations: ["映画を見る", "テレビを見る", "写真を見る"],
        mistakeTrap: "Do not use に for the movie. The movie receives the action.",
        productionPrompt: "Say: I watch TV at home.",
      },
      {
        id: "n5-vocab-kikimasu",
        stage: "N5",
        japanese: "聞きます",
        reading: "ききます",
        romaji: "kikimasu",
        english: "listen, hear, ask",
        partOfSpeech: "verb",
        category: "core verbs",
        romajiPhase: "full",
        difficulty: 2,
        sampleJapanese: "音楽を聞きます。",
        sampleReading: "おんがく を ききます。",
        sampleRomaji: "ongaku o kikimasu.",
        sampleEnglish: "I listen to music.",
        usageTip: "聞きます changes meaning by object: music is listen; person can be ask.",
        collocations: ["音楽を聞く", "先生に聞く", "質問を聞く"],
        productionPrompt: "Say: I ask my friend.",
      },
      {
        id: "n5-vocab-kakimasu",
        stage: "N5",
        japanese: "書きます",
        reading: "かきます",
        romaji: "kakimasu",
        english: "write",
        partOfSpeech: "verb",
        category: "core verbs",
        romajiPhase: "full",
        difficulty: 2,
        sampleJapanese: "ノートに名前を書きます。",
        sampleReading: "のーと に なまえ を かきます。",
        sampleRomaji: "nooto ni namae o kakimasu.",
        sampleEnglish: "I write my name in the notebook.",
        usageTip: "The written thing takes を. The place/surface can take に.",
        collocations: ["名前を書く", "漢字を書く", "ノートに書く"],
        productionPrompt: "Say: I write kanji in a notebook.",
      },
      {
        id: "n5-vocab-kaimasu",
        stage: "N5",
        japanese: "買います",
        reading: "かいます",
        romaji: "kaimasu",
        english: "buy",
        partOfSpeech: "verb",
        category: "core verbs",
        romajiPhase: "full",
        difficulty: 2,
        sampleJapanese: "コンビニで水を買います。",
        sampleReading: "こんびに で みず を かいます。",
        sampleRomaji: "konbini de mizu o kaimasu.",
        sampleEnglish: "I buy water at the convenience store.",
        usageTip: "Use で for where the buying action happens.",
        collocations: ["水を買う", "駅で買う", "新しい本を買う"],
        productionPrompt: "Say: I buy a book at school.",
      },
      {
        id: "n5-vocab-hanashimasu",
        stage: "N5",
        japanese: "話します",
        reading: "はなします",
        romaji: "hanashimasu",
        english: "speak, talk",
        partOfSpeech: "verb",
        category: "communication",
        romajiPhase: "full",
        difficulty: 2,
        sampleJapanese: "友だちと日本語で話します。",
        sampleReading: "ともだち と にほんご で はなします。",
        sampleRomaji: "tomodachi to nihongo de hanashimasu.",
        sampleEnglish: "I speak in Japanese with my friend.",
        usageTip: "Language as method often takes で.",
        collocations: ["日本語で話す", "友だちと話す", "ゆっくり話す"],
        productionPrompt: "Say: I speak English at home.",
      },
      {
        id: "n5-vocab-oishii",
        stage: "N5",
        japanese: "おいしい",
        reading: "おいしい",
        romaji: "oishii",
        english: "delicious",
        partOfSpeech: "i-adjective",
        category: "adjectives",
        romajiPhase: "full",
        difficulty: 1,
        sampleJapanese: "このパンはおいしいです。",
        sampleReading: "この ぱん は おいしい です。",
        sampleRomaji: "kono pan wa oishii desu.",
        sampleEnglish: "This bread is delicious.",
        usageTip: "この points to something near you and must attach to a noun.",
        collocations: ["おいしい水", "おいしいご飯", "とてもおいしい"],
        productionPrompt: "Say: This sushi is delicious.",
      },
      {
        id: "n5-vocab-chiisai",
        stage: "N5",
        japanese: "小さい",
        reading: "ちいさい",
        romaji: "chiisai",
        english: "small",
        partOfSpeech: "i-adjective",
        category: "adjectives",
        romajiPhase: "full",
        difficulty: 1,
        sampleJapanese: "小さいかばんを買いました。",
        sampleReading: "ちいさい かばん を かいました。",
        sampleRomaji: "chiisai kaban o kaimashita.",
        sampleEnglish: "I bought a small bag.",
        usageTip: "い-adjectives can directly describe nouns.",
        collocations: ["小さい家", "小さい声", "小さい店"],
        productionPrompt: "Say: I bought a small book.",
      },
      {
        id: "n5-vocab-ookii",
        stage: "N5",
        japanese: "大きい",
        reading: "おおきい",
        romaji: "ookii",
        english: "big",
        partOfSpeech: "i-adjective",
        category: "adjectives",
        romajiPhase: "full",
        difficulty: 1,
        sampleJapanese: "駅の前に大きい店があります。",
        sampleReading: "えき の まえ に おおきい みせ が あります。",
        sampleRomaji: "eki no mae ni ookii mise ga arimasu.",
        sampleEnglish: "There is a big store in front of the station.",
        usageTip: "Use location の position words: 駅の前.",
        collocations: ["大きい店", "大きい声", "大きい問題"],
        productionPrompt: "Say: There is a big school.",
      },
      {
        id: "n5-vocab-yasui",
        stage: "N5",
        japanese: "安い",
        reading: "やすい",
        romaji: "yasui",
        english: "cheap, inexpensive",
        partOfSpeech: "i-adjective",
        category: "adjectives",
        romajiPhase: "full",
        difficulty: 2,
        sampleJapanese: "この店は安いです。",
        sampleReading: "この みせ は やすい です。",
        sampleRomaji: "kono mise wa yasui desu.",
        sampleEnglish: "This store is cheap.",
        usageTip: "安い is price-cheap, not morally cheap.",
        collocations: ["安い店", "安いかばん", "安くない"],
        mistakeTrap: "高い can mean expensive or tall, but 安い only means cheap.",
        productionPrompt: "Say: This bag is not cheap.",
      },
      {
        id: "n5-vocab-suki",
        stage: "N5",
        japanese: "好き",
        reading: "すき",
        romaji: "suki",
        english: "liked, favorite",
        partOfSpeech: "na-adjective",
        category: "feelings",
        romajiPhase: "full",
        difficulty: 2,
        sampleJapanese: "私は日本の音楽が好きです。",
        sampleReading: "わたし は にほん の おんがく が すき です。",
        sampleRomaji: "watashi wa nihon no ongaku ga suki desu.",
        sampleEnglish: "I like Japanese music.",
        usageTip: "好き uses が for the thing liked. This feels strange to English speakers but is normal Japanese.",
        collocations: ["音楽が好き", "すしが好き", "好きな本"],
        mistakeTrap: "Do not use を with 好き in the basic pattern.",
        productionPrompt: "Say: I like Japanese.",
      },
      {
        id: "n5-vocab-doko",
        stage: "N5",
        japanese: "どこ",
        reading: "どこ",
        romaji: "doko",
        english: "where",
        partOfSpeech: "question word",
        category: "questions",
        romajiPhase: "full",
        difficulty: 1,
        sampleJapanese: "駅はどこですか。",
        sampleReading: "えき は どこ です か。",
        sampleRomaji: "eki wa doko desu ka.",
        sampleEnglish: "Where is the station?",
        usageTip: "Question word stays where the answer would go.",
        collocations: ["どこですか", "どこに", "どこで"],
        productionPrompt: "Ask: Where is the school?",
      },
      {
        id: "n5-vocab-itsu",
        stage: "N5",
        japanese: "いつ",
        reading: "いつ",
        romaji: "itsu",
        english: "when",
        partOfSpeech: "question word",
        category: "questions",
        romajiPhase: "full",
        difficulty: 1,
        sampleJapanese: "テストはいつですか。",
        sampleReading: "てすと は いつ です か。",
        sampleRomaji: "tesuto wa itsu desu ka.",
        sampleEnglish: "When is the test?",
        usageTip: "いつ does not take に in normal direct questions.",
        collocations: ["いつですか", "いつ行きますか", "いつから"],
        productionPrompt: "Ask: When is the meeting?",
      },
      {
        id: "n5-vocab-nani",
        stage: "N5",
        japanese: "何",
        reading: "なに",
        romaji: "nani",
        english: "what",
        partOfSpeech: "question word",
        category: "questions",
        romajiPhase: "full",
        difficulty: 1,
        sampleJapanese: "朝ご飯に何を食べますか。",
        sampleReading: "あさごはん に なに を たべます か。",
        sampleRomaji: "asagohan ni nani o tabemasu ka.",
        sampleEnglish: "What do you eat for breakfast?",
        usageTip: "何を asks what thing receives the action.",
        collocations: ["何を", "何が", "何ですか"],
        productionPrompt: "Ask: What do you drink in the morning?",
      },
      {
        id: "n5-vocab-dare",
        stage: "N5",
        japanese: "誰",
        reading: "だれ",
        romaji: "dare",
        english: "who",
        partOfSpeech: "question word",
        category: "questions",
        romajiPhase: "full",
        difficulty: 1,
        sampleJapanese: "誰が来ますか。",
        sampleReading: "だれ が きます か。",
        sampleRomaji: "dare ga kimasu ka.",
        sampleEnglish: "Who is coming?",
        usageTip: "Use が because the question spotlights the unknown person.",
        collocations: ["誰が", "誰と", "誰の"],
        englishSpeakerHint: "Who questions are a natural place to feel が as spotlight.",
        productionPrompt: "Ask: Who will go?",
      },
    ],
  },
  {
    id: "graded-vocab-slang-kansai",
    stage: "SLANG_KANSAI",
    title: "Slang and Kansai-ben recognition deck",
    scaffoldNote:
      "This stage is recognition-first. You should understand casual/Kansai forms without overusing them. Romaji appears only on early items so kana remains the default.",
    cards: [
      {
        id: "slang-vocab-meccha",
        stage: "SLANG_KANSAI",
        japanese: "めっちゃ",
        reading: "めっちゃ",
        romaji: "meccha",
        english: "super, really",
        partOfSpeech: "casual adverb",
        category: "casual intensity",
        romajiPhase: "fading",
        difficulty: 2,
        sampleJapanese: "この店、めっちゃおいしい。",
        sampleReading: "この みせ、めっちゃ おいしい。",
        sampleRomaji: "kono mise, meccha oishii.",
        sampleEnglish: "This place is really delicious.",
        usageTip: "Safe to recognize everywhere, but use with friends before using at work.",
        collocations: ["めっちゃいい", "めっちゃ高い", "めっちゃ好き"],
        productionPrompt: "Make a casual sentence meaning: This app is really convenient.",
      },
      {
        id: "slang-vocab-honma",
        stage: "SLANG_KANSAI",
        japanese: "ほんま",
        reading: "ほんま",
        romaji: "honma",
        english: "really; truthfully",
        partOfSpeech: "Kansai casual expression",
        category: "Kansai basics",
        romajiPhase: "fading",
        difficulty: 2,
        sampleJapanese: "ほんまにありがとう。",
        sampleReading: "ほんまに ありがとう。",
        sampleRomaji: "honma ni arigatou.",
        sampleEnglish: "Thanks a lot, really.",
        usageTip: "Kansai equivalent of 本当に in many casual contexts.",
        collocations: ["ほんまに", "ほんまや", "ほんま？"],
        productionPrompt: "Rewrite 本当においしい as a casual Kansai-style line.",
      },
      {
        id: "slang-vocab-chau",
        stage: "SLANG_KANSAI",
        japanese: "ちゃう",
        reading: "ちゃう",
        romaji: "chau",
        english: "not, wrong, different",
        partOfSpeech: "Kansai casual verb",
        category: "Kansai basics",
        romajiPhase: "fading",
        difficulty: 2,
        sampleJapanese: "それはちゃうと思う。",
        sampleReading: "それ は ちゃう と おもう。",
        sampleEnglish: "I think that is not right.",
        usageTip: "Recognize it as 違う in Kansai/casual speech.",
        collocations: ["ちゃうちゃう", "それちゃう", "ちゃうと思う"],
        mistakeTrap: "Do not use this in formal business correction.",
        productionPrompt: "Make a casual line meaning: That is different.",
      },
      {
        id: "slang-vocab-akan",
        stage: "SLANG_KANSAI",
        japanese: "あかん",
        reading: "あかん",
        english: "no good; not allowed",
        partOfSpeech: "Kansai casual expression",
        category: "Kansai basics",
        romajiPhase: "none",
        difficulty: 2,
        sampleJapanese: "ここで写真を撮ったらあかん。",
        sampleReading: "ここ で しゃしん を とったら あかん。",
        sampleEnglish: "You cannot take photos here.",
        usageTip: "Recognize あかん as だめ in Kansai flavor.",
        collocations: ["あかんで", "それはあかん", "行ったらあかん"],
        productionPrompt: "Rewrite ここで食べてはいけません in casual Kansai recognition style.",
      },
      {
        id: "slang-vocab-seyana",
        stage: "SLANG_KANSAI",
        japanese: "せやな",
        reading: "せやな",
        english: "yeah, that's right",
        partOfSpeech: "Kansai casual response",
        category: "reaction",
        romajiPhase: "none",
        difficulty: 2,
        sampleJapanese: "せやな、明日にしよう。",
        sampleReading: "せやな、あした に しよう。",
        sampleEnglish: "Yeah, let's do it tomorrow.",
        usageTip: "A soft agreement marker. Do not force it if you are not in that social register.",
        collocations: ["せやな", "せやね", "せやけど"],
        productionPrompt: "Make a casual response agreeing to change the plan to tomorrow.",
      },
      {
        id: "slang-vocab-ookini",
        stage: "SLANG_KANSAI",
        japanese: "おおきに",
        reading: "おおきに",
        english: "thanks",
        partOfSpeech: "Kansai expression",
        category: "Kansai basics",
        romajiPhase: "none",
        difficulty: 2,
        sampleJapanese: "手伝ってくれて、おおきに。",
        sampleReading: "てつだってくれて、おおきに。",
        sampleEnglish: "Thanks for helping me.",
        usageTip: "Understand it as Kansai-flavored ありがとう.",
        collocations: ["おおきに", "毎度おおきに", "ほんまおおきに"],
        productionPrompt: "Make a casual thank-you sentence after receiving help.",
      },
      {
        id: "slang-vocab-yabai",
        stage: "SLANG_KANSAI",
        japanese: "やばい",
        reading: "やばい",
        english: "wild; bad; amazing depending on context",
        partOfSpeech: "casual adjective",
        category: "casual intensity",
        romajiPhase: "none",
        difficulty: 3,
        sampleJapanese: "このラーメン、やばい。",
        sampleReading: "この らーめん、やばい。",
        sampleEnglish: "This ramen is insanely good.",
        usageTip: "Context decides whether it is good or bad. Watch tone.",
        collocations: ["やばいくらい", "やばくない？", "時間がやばい"],
        mistakeTrap: "Avoid this in formal apology or customer support.",
        productionPrompt: "Make a casual sentence meaning: This movie is insanely good.",
      },
      {
        id: "slang-vocab-ryoukai",
        stage: "SLANG_KANSAI",
        japanese: "了解",
        reading: "りょうかい",
        english: "got it",
        partOfSpeech: "casual/workplace response",
        category: "responses",
        romajiPhase: "none",
        difficulty: 3,
        sampleJapanese: "了解。あとで確認する。",
        sampleReading: "りょうかい。あとで かくにんする。",
        sampleEnglish: "Got it. I will check later.",
        usageTip: "Fine with peers; use 承知しました upward or with customers.",
        collocations: ["了解です", "了解しました", "了解"],
        mistakeTrap: "Do not use bare 了解 to a customer or senior unless the culture is very casual.",
        productionPrompt: "Rewrite 了解 as a safer customer-facing phrase.",
      },
    ],
  },
  {
    id: "graded-vocab-n4-expansion",
    stage: "N4",
    title: "N4 daily control vocabulary expansion",
    scaffoldNote:
      "N4 readings remain available, but romaji appears only on the first support cards. The target is handling schedule, reasons, requests, and everyday explanations.",
    cards: [
      {
        id: "n4-vocab-hitsuyou",
        stage: "N4",
        japanese: "必要",
        reading: "ひつよう",
        romaji: "hitsuyou",
        english: "necessary",
        partOfSpeech: "na-adjective/noun",
        category: "needs",
        romajiPhase: "fading",
        difficulty: 2,
        sampleJapanese: "予約が必要です。",
        sampleReading: "よやく が ひつよう です。",
        sampleRomaji: "yoyaku ga hitsuyou desu.",
        sampleEnglish: "A reservation is necessary.",
        usageTip: "The needed thing often takes が.",
        collocations: ["必要です", "必要があります", "必要なもの"],
        productionPrompt: "Say: A passport is necessary.",
      },
      {
        id: "n4-vocab-daiji",
        stage: "N4",
        japanese: "大事",
        reading: "だいじ",
        romaji: "daiji",
        english: "important",
        partOfSpeech: "na-adjective",
        category: "judgment",
        romajiPhase: "fading",
        difficulty: 2,
        sampleJapanese: "毎日続けることが大事です。",
        sampleReading: "まいにち つづける こと が だいじ です。",
        sampleRomaji: "mainichi tsuzukeru koto ga daiji desu.",
        sampleEnglish: "Continuing every day is important.",
        usageTip: "Verb plain form + こと turns an action into a thing.",
        collocations: ["大事な話", "大事です", "大切"],
        productionPrompt: "Say: Reviewing is important.",
      },
      {
        id: "n4-vocab-muri",
        stage: "N4",
        japanese: "無理",
        reading: "むり",
        romaji: "muri",
        english: "impossible, unreasonable",
        partOfSpeech: "na-adjective/noun",
        category: "limits",
        romajiPhase: "fading",
        difficulty: 2,
        sampleJapanese: "今日は無理ですが、明日は大丈夫です。",
        sampleReading: "きょう は むり ですが、あした は だいじょうぶ です。",
        sampleRomaji: "kyou wa muri desu ga, ashita wa daijoubu desu.",
        sampleEnglish: "Today is not possible, but tomorrow is okay.",
        usageTip: "Useful for polite refusal when paired with an alternative.",
        collocations: ["無理です", "無理しないで", "無理な予定"],
        mistakeTrap: "Do not stop at 無理です in polite settings; give a softer next option.",
        productionPrompt: "Say: Today is not possible, but Friday is okay.",
      },
      {
        id: "n4-vocab-yoyaku",
        stage: "N4",
        japanese: "予約",
        reading: "よやく",
        romaji: "yoyaku",
        english: "reservation",
        partOfSpeech: "noun/suru verb",
        category: "travel",
        romajiPhase: "fading",
        difficulty: 2,
        sampleJapanese: "ホテルを予約しました。",
        sampleReading: "ほてる を よやくしました。",
        sampleEnglish: "I reserved a hotel.",
        usageTip: "The thing reserved takes を with 予約します.",
        collocations: ["ホテルを予約する", "予約があります", "予約を変更する"],
        productionPrompt: "Say: I will change the reservation.",
      },
      {
        id: "n4-vocab-renraku",
        stage: "N4",
        japanese: "連絡",
        reading: "れんらく",
        english: "contact, communication",
        partOfSpeech: "noun/suru verb",
        category: "communication",
        romajiPhase: "none",
        difficulty: 2,
        sampleJapanese: "あとで連絡します。",
        sampleReading: "あとで れんらくします。",
        sampleEnglish: "I will contact you later.",
        usageTip: "N4 daily life and BJT both rely on this word.",
        collocations: ["連絡する", "連絡があります", "ご連絡"],
        productionPrompt: "Say: Please contact me tomorrow.",
      },
      {
        id: "n4-vocab-soudan",
        stage: "N4",
        japanese: "相談",
        reading: "そうだん",
        english: "consultation, asking advice",
        partOfSpeech: "noun/suru verb",
        category: "communication",
        romajiPhase: "none",
        difficulty: 3,
        sampleJapanese: "先生に相談したほうがいいです。",
        sampleReading: "せんせい に そうだんした ほう が いい です。",
        sampleEnglish: "You should ask the teacher for advice.",
        usageTip: "Use に for the person you consult.",
        collocations: ["相談する", "友だちに相談する", "相談したい"],
        productionPrompt: "Say: I want to consult my teacher.",
      },
      {
        id: "n4-vocab-sanka",
        stage: "N4",
        japanese: "参加",
        reading: "さんか",
        english: "participation",
        partOfSpeech: "noun/suru verb",
        category: "events",
        romajiPhase: "none",
        difficulty: 3,
        sampleJapanese: "会議に参加します。",
        sampleReading: "かいぎ に さんかします。",
        sampleEnglish: "I will participate in the meeting.",
        usageTip: "The event you join takes に.",
        collocations: ["会議に参加", "イベントに参加", "参加者"],
        productionPrompt: "Say: I participated in the event yesterday.",
      },
      {
        id: "n4-vocab-junbi",
        stage: "N4",
        japanese: "準備",
        reading: "じゅんび",
        english: "preparation",
        partOfSpeech: "noun/suru verb",
        category: "workflows",
        romajiPhase: "none",
        difficulty: 3,
        sampleJapanese: "旅行の準備をしています。",
        sampleReading: "りょこう の じゅんび を しています。",
        sampleEnglish: "I am preparing for the trip.",
        usageTip: "準備をしています is a useful ongoing-action chunk.",
        collocations: ["準備する", "準備ができる", "旅行の準備"],
        productionPrompt: "Say: I am preparing for the test.",
      },
      {
        id: "n4-vocab-yakusoku",
        stage: "N4",
        japanese: "約束",
        reading: "やくそく",
        english: "promise, appointment",
        partOfSpeech: "noun/suru verb",
        category: "plans",
        romajiPhase: "none",
        difficulty: 3,
        sampleJapanese: "友だちと約束があります。",
        sampleReading: "ともだち と やくそく が あります。",
        sampleEnglish: "I have plans/an appointment with a friend.",
        usageTip: "約束 can be a promise or a scheduled plan with someone.",
        collocations: ["約束がある", "約束する", "約束を守る"],
        productionPrompt: "Say: I have plans with my teacher tomorrow.",
      },
      {
        id: "n4-vocab-keiken",
        stage: "N4",
        japanese: "経験",
        reading: "けいけん",
        english: "experience",
        partOfSpeech: "noun/suru verb",
        category: "life",
        romajiPhase: "none",
        difficulty: 3,
        sampleJapanese: "日本で働いた経験があります。",
        sampleReading: "にほん で はたらいた けいけん が あります。",
        sampleEnglish: "I have experience working in Japan.",
        usageTip: "Past plain verb + 経験があります is a strong N4 bridge pattern.",
        collocations: ["経験がある", "経験する", "仕事の経験"],
        productionPrompt: "Say: I have experience studying Japanese.",
      },
      {
        id: "n4-vocab-iken",
        stage: "N4",
        japanese: "意見",
        reading: "いけん",
        english: "opinion",
        partOfSpeech: "noun",
        category: "communication",
        romajiPhase: "none",
        difficulty: 3,
        sampleJapanese: "あなたの意見を聞きたいです。",
        sampleReading: "あなた の いけん を ききたい です。",
        sampleEnglish: "I want to hear your opinion.",
        usageTip: "意見を聞く is a useful chunk; 聞く means hear/listen/ask.",
        collocations: ["意見を言う", "意見を聞く", "私の意見"],
        productionPrompt: "Say: Please tell me your opinion.",
      },
      {
        id: "n4-vocab-saikin",
        stage: "N4",
        japanese: "最近",
        reading: "さいきん",
        english: "recently",
        partOfSpeech: "adverb/time word",
        category: "time",
        romajiPhase: "none",
        difficulty: 2,
        sampleJapanese: "最近、忙しくなりました。",
        sampleReading: "さいきん、いそがしく なりました。",
        sampleEnglish: "Recently, I became busy.",
        usageTip: "Adjective く + なります means becomes that way.",
        collocations: ["最近は", "最近よく", "最近忙しい"],
        productionPrompt: "Say: Recently, Japanese became interesting.",
      },
      {
        id: "n4-vocab-tatoeba",
        stage: "N4",
        japanese: "例えば",
        reading: "たとえば",
        english: "for example",
        partOfSpeech: "connector",
        category: "connectors",
        romajiPhase: "none",
        difficulty: 3,
        sampleJapanese: "例えば、毎日五つ新しい言葉を覚えます。",
        sampleReading: "たとえば、まいにち いつつ あたらしい ことば を おぼえます。",
        sampleEnglish: "For example, I memorize five new words every day.",
        usageTip: "Use 例えば to make your Japanese explanations feel organized.",
        collocations: ["例えば", "例えばですが", "例えば何ですか"],
        productionPrompt: "Give one example of a good study habit.",
      },
    ],
  },
  {
    id: "graded-vocab-bridge-expansion",
    stage: "BRIDGE",
    title: "Bridge connector and paragraph vocabulary",
    scaffoldNote:
      "These words make short Japanese stop feeling like disconnected sentence islands. No romaji; read the sentence map and produce cause, contrast, and sequence.",
    cards: [
      {
        id: "bridge-vocab-jitsuwa",
        stage: "BRIDGE",
        japanese: "実は",
        reading: "じつは",
        english: "actually, to tell the truth",
        partOfSpeech: "discourse marker",
        category: "discourse",
        romajiPhase: "none",
        difficulty: 3,
        sampleJapanese: "実は、明日の会議に参加できません。",
        sampleReading: "じつは、あした の かいぎ に さんかできません。",
        sampleEnglish: "Actually, I cannot attend tomorrow's meeting.",
        usageTip: "Use 実は before information that changes the listener's expectation.",
        collocations: ["実は", "実はまだ", "実は少し"],
        productionPrompt: "Start a soft refusal with 実は.",
      },
      {
        id: "bridge-vocab-tsumari",
        stage: "BRIDGE",
        japanese: "つまり",
        reading: "つまり",
        english: "in other words",
        partOfSpeech: "connector",
        category: "connectors",
        romajiPhase: "none",
        difficulty: 3,
        sampleJapanese: "電車が止まりました。つまり、今日は遅れます。",
        sampleReading: "でんしゃ が とまりました。つまり、きょう は おくれます。",
        sampleEnglish: "The train stopped. In other words, I will be late today.",
        usageTip: "つまり compresses cause into conclusion.",
        collocations: ["つまり", "つまり何ですか", "つまり〜ということです"],
        productionPrompt: "Explain a situation, then add a conclusion with つまり.",
      },
      {
        id: "bridge-vocab-ippoude",
        stage: "BRIDGE",
        japanese: "一方で",
        reading: "いっぽうで",
        english: "on the other hand",
        partOfSpeech: "connector",
        category: "contrast",
        romajiPhase: "none",
        difficulty: 4,
        sampleJapanese: "この方法は早いです。一方で、少し高いです。",
        sampleReading: "この ほうほう は はやい です。いっぽうで、すこし たかい です。",
        sampleEnglish: "This method is fast. On the other hand, it is a little expensive.",
        usageTip: "Use 一方で when both sides are true.",
        collocations: ["一方で", "その一方で", "便利な一方で"],
        productionPrompt: "Compare a cheap plan and a fast plan.",
      },
      {
        id: "bridge-vocab-baai",
        stage: "BRIDGE",
        japanese: "場合",
        reading: "ばあい",
        english: "case, situation",
        partOfSpeech: "noun",
        category: "conditions",
        romajiPhase: "none",
        difficulty: 3,
        sampleJapanese: "雨の場合は、中止になります。",
        sampleReading: "あめ の ばあい は、ちゅうし に なります。",
        sampleEnglish: "In case of rain, it will be canceled.",
        usageTip: "場合 packages a situation as a condition.",
        collocations: ["雨の場合", "その場合", "必要な場合"],
        productionPrompt: "Say: In case of trouble, please contact me.",
      },
      {
        id: "bridge-vocab-kanarazu",
        stage: "BRIDGE",
        japanese: "必ず",
        reading: "かならず",
        english: "without fail, always",
        partOfSpeech: "adverb",
        category: "certainty",
        romajiPhase: "none",
        difficulty: 3,
        sampleJapanese: "出発前に必ず確認してください。",
        sampleReading: "しゅっぱつ まえ に かならず かくにんして ください。",
        sampleEnglish: "Please make sure to check before departure.",
        usageTip: "必ず is stronger than よく or いつも; it signals requirement.",
        collocations: ["必ず確認する", "必ず行く", "必ず必要"],
        productionPrompt: "Make an instruction using 必ず.",
      },
      {
        id: "bridge-vocab-dandan",
        stage: "BRIDGE",
        japanese: "だんだん",
        reading: "だんだん",
        english: "gradually",
        partOfSpeech: "adverb",
        category: "change",
        romajiPhase: "none",
        difficulty: 3,
        sampleJapanese: "漢字がだんだん読めるようになりました。",
        sampleReading: "かんじ が だんだん よめる ように なりました。",
        sampleEnglish: "I gradually became able to read kanji.",
        usageTip: "Pair with ようになる for gradual ability change.",
        collocations: ["だんだん分かる", "だんだん増える", "だんだん慣れる"],
        productionPrompt: "Say: I gradually became able to understand Japanese.",
      },
      {
        id: "bridge-vocab-sakini",
        stage: "BRIDGE",
        japanese: "先に",
        reading: "さきに",
        english: "first, ahead, before",
        partOfSpeech: "adverb",
        category: "sequence",
        romajiPhase: "none",
        difficulty: 3,
        sampleJapanese: "先に資料を読んでください。",
        sampleReading: "さきに しりょう を よんで ください。",
        sampleEnglish: "Please read the materials first.",
        usageTip: "先に organizes action order.",
        collocations: ["先に行く", "先に確認する", "先に読む"],
        productionPrompt: "Give someone an instruction to check first.",
      },
      {
        id: "bridge-vocab-saigoni",
        stage: "BRIDGE",
        japanese: "最後に",
        reading: "さいごに",
        english: "finally, at the end",
        partOfSpeech: "connector",
        category: "sequence",
        romajiPhase: "none",
        difficulty: 3,
        sampleJapanese: "最後に、もう一度確認します。",
        sampleReading: "さいご に、もう いちど かくにんします。",
        sampleEnglish: "Finally, I will check one more time.",
        usageTip: "A simple way to make spoken explanations feel structured.",
        collocations: ["最後に", "最後の質問", "最後まで"],
        productionPrompt: "End a short explanation with 最後に.",
      },
    ],
  },
  {
    id: "graded-vocab-n3-expansion",
    stage: "N3",
    title: "N3 reasoning and society vocabulary",
    scaffoldNote:
      "N3 vocabulary should be learned as reasoning tools. Each card asks what the word does in a paragraph: cause, result, method, possibility, or generalization.",
    cards: [
      {
        id: "n3-vocab-jissai",
        stage: "N3",
        japanese: "実際",
        reading: "じっさい",
        english: "actually, in reality",
        partOfSpeech: "adverb/noun",
        category: "evidence",
        romajiPhase: "none",
        difficulty: 3,
        sampleJapanese: "説明は簡単でしたが、実際にやってみると難しかったです。",
        sampleReading: "せつめい は かんたん でした が、じっさい に やって みる と むずかしかった です。",
        sampleEnglish: "The explanation was simple, but actually trying it was difficult.",
        usageTip: "実際 often contrasts theory with real experience.",
        collocations: ["実際に", "実際は", "実際の問題"],
        productionPrompt: "Contrast an easy explanation with difficult reality.",
      },
      {
        id: "n3-vocab-kekka",
        stage: "N3",
        japanese: "結果",
        reading: "けっか",
        english: "result",
        partOfSpeech: "noun",
        category: "cause-result",
        romajiPhase: "none",
        difficulty: 3,
        sampleJapanese: "練習を続けた結果、会話が楽になりました。",
        sampleReading: "れんしゅう を つづけた けっか、かいわ が らく に なりました。",
        sampleEnglish: "As a result of continuing practice, conversation became easier.",
        usageTip: "Past plain verb + 結果 gives a clean cause-result sentence.",
        collocations: ["その結果", "試験の結果", "続けた結果"],
        productionPrompt: "Say what happened as a result of daily listening.",
      },
      {
        id: "n3-vocab-genin",
        stage: "N3",
        japanese: "原因",
        reading: "げんいん",
        english: "cause",
        partOfSpeech: "noun",
        category: "cause-result",
        romajiPhase: "none",
        difficulty: 3,
        sampleJapanese: "遅れた原因を調べています。",
        sampleReading: "おくれた げんいん を しらべて います。",
        sampleEnglish: "We are investigating the cause of the delay.",
        usageTip: "原因 is usually the source of a problem, not just a reason you give.",
        collocations: ["原因を調べる", "原因は", "主な原因"],
        productionPrompt: "Say: We are investigating the cause of the mistake.",
      },
      {
        id: "n3-vocab-houhou",
        stage: "N3",
        japanese: "方法",
        reading: "ほうほう",
        english: "method, way",
        partOfSpeech: "noun",
        category: "process",
        romajiPhase: "none",
        difficulty: 3,
        sampleJapanese: "もっと自然に話す方法を探しています。",
        sampleReading: "もっと しぜん に はなす ほうほう を さがして います。",
        sampleEnglish: "I am looking for a way to speak more naturally.",
        usageTip: "Verb plain form + 方法 means a way to do that action.",
        collocations: ["勉強方法", "方法を探す", "方法がある"],
        productionPrompt: "Say: I am looking for a way to remember kanji.",
      },
      {
        id: "n3-vocab-henka",
        stage: "N3",
        japanese: "変化",
        reading: "へんか",
        english: "change",
        partOfSpeech: "noun/suru verb",
        category: "change",
        romajiPhase: "none",
        difficulty: 3,
        sampleJapanese: "生活の変化に慣れるまで時間がかかりました。",
        sampleReading: "せいかつ の へんか に なれる まで じかん が かかりました。",
        sampleEnglish: "It took time until I got used to the change in lifestyle.",
        usageTip: "変化 is more abstract than 変更; it describes a state changing.",
        collocations: ["変化に慣れる", "大きな変化", "変化する"],
        productionPrompt: "Say it takes time to get used to a change.",
      },
      {
        id: "n3-vocab-kanousei",
        stage: "N3",
        japanese: "可能性",
        reading: "かのうせい",
        english: "possibility",
        partOfSpeech: "noun",
        category: "probability",
        romajiPhase: "none",
        difficulty: 4,
        sampleJapanese: "雨が降る可能性があります。",
        sampleReading: "あめ が ふる かのうせい が あります。",
        sampleEnglish: "There is a possibility that it will rain.",
        usageTip: "Plain sentence + 可能性があります is formal and useful.",
        collocations: ["可能性がある", "高い可能性", "低い可能性"],
        productionPrompt: "Say there is a possibility the meeting will change.",
      },
      {
        id: "n3-vocab-gutaiteki",
        stage: "N3",
        japanese: "具体的",
        reading: "ぐたいてき",
        english: "concrete, specific",
        partOfSpeech: "na-adjective",
        category: "description",
        romajiPhase: "none",
        difficulty: 4,
        sampleJapanese: "もっと具体的な例を出してください。",
        sampleReading: "もっと ぐたいてき な れい を だして ください。",
        sampleEnglish: "Please give a more specific example.",
        usageTip: "Concrete examples make N3 explanations clearer and more natural.",
        collocations: ["具体的な例", "具体的に言うと", "具体的な方法"],
        productionPrompt: "Ask for a more specific explanation.",
      },
      {
        id: "n3-vocab-ippanteki",
        stage: "N3",
        japanese: "一般的",
        reading: "いっぱんてき",
        english: "general, common",
        partOfSpeech: "na-adjective",
        category: "description",
        romajiPhase: "none",
        difficulty: 4,
        sampleJapanese: "これは一般的な使い方ではありません。",
        sampleReading: "これ は いっぱんてき な つかいかた では ありません。",
        sampleEnglish: "This is not a general/common way to use it.",
        usageTip: "Useful when separating textbook possibility from normal usage.",
        collocations: ["一般的な考え", "一般的には", "一般的ではない"],
        productionPrompt: "Say: This is not a common expression.",
      },
    ],
  },
  {
    id: "graded-vocab-n2-expansion",
    stage: "N2",
    title: "N2 formal compound expansion",
    scaffoldNote:
      "N2 words are report tools. Learn each as a chunk that can explain data, risk, policy, and written argument.",
    cards: [
      {
        id: "n2-vocab-juyou",
        stage: "N2",
        japanese: "需要",
        reading: "じゅよう",
        english: "demand",
        partOfSpeech: "noun",
        category: "economy",
        romajiPhase: "none",
        difficulty: 4,
        sampleJapanese: "夏は冷たい飲み物の需要が高まります。",
        sampleReading: "なつ は つめたい のみもの の じゅよう が たかまります。",
        sampleEnglish: "In summer, demand for cold drinks increases.",
        usageTip: "需求 is data language; it pairs naturally with 高まる and 増える.",
        collocations: ["需要が高まる", "需要が増える", "需要と供給"],
        productionPrompt: "Describe demand increasing in summer.",
      },
      {
        id: "n2-vocab-kyoukyuu",
        stage: "N2",
        japanese: "供給",
        reading: "きょうきゅう",
        english: "supply",
        partOfSpeech: "noun/suru verb",
        category: "economy",
        romajiPhase: "none",
        difficulty: 4,
        sampleJapanese: "需要に対して供給が不足しています。",
        sampleReading: "じゅよう に たいして きょうきゅう が ふそくして います。",
        sampleEnglish: "Supply is insufficient relative to demand.",
        usageTip: "に対して lets you compare one side against another.",
        collocations: ["供給不足", "供給する", "需要と供給"],
        productionPrompt: "Say supply is insufficient compared with demand.",
      },
      {
        id: "n2-vocab-jisshi",
        stage: "N2",
        japanese: "実施",
        reading: "じっし",
        english: "implementation, carrying out",
        partOfSpeech: "noun/suru verb",
        category: "policy",
        romajiPhase: "none",
        difficulty: 4,
        sampleJapanese: "来月から新しい制度を実施します。",
        sampleReading: "らいげつ から あたらしい せいど を じっしします。",
        sampleEnglish: "Starting next month, we will implement a new system.",
        usageTip: "実施 is formal; use it for plans, surveys, policies, and measures.",
        collocations: ["調査を実施する", "制度を実施する", "実施日"],
        productionPrompt: "Say the company will implement a new rule next month.",
      },
      {
        id: "n2-vocab-kentou",
        stage: "N2",
        japanese: "検討",
        reading: "けんとう",
        english: "consideration, examination",
        partOfSpeech: "noun/suru verb",
        category: "business reasoning",
        romajiPhase: "none",
        difficulty: 4,
        sampleJapanese: "コスト削減の方法を検討しています。",
        sampleReading: "こすと さくげん の ほうほう を けんとうして います。",
        sampleEnglish: "We are considering ways to reduce costs.",
        usageTip: "検討 sounds more professional than 考えています for business options.",
        collocations: ["検討する", "再検討する", "検討中"],
        productionPrompt: "Say you are considering a new study method.",
      },
      {
        id: "n2-vocab-kaizen",
        stage: "N2",
        japanese: "改善",
        reading: "かいぜん",
        english: "improvement",
        partOfSpeech: "noun/suru verb",
        category: "solutions",
        romajiPhase: "none",
        difficulty: 4,
        sampleJapanese: "サービスの質を改善する必要があります。",
        sampleReading: "さーびす の しつ を かいぜんする ひつよう が あります。",
        sampleEnglish: "It is necessary to improve service quality.",
        usageTip: "Use 改善 when the current state is not good enough and should be made better.",
        collocations: ["改善する", "改善策", "品質改善"],
        productionPrompt: "Say it is necessary to improve the process.",
      },
      {
        id: "n2-vocab-iji",
        stage: "N2",
        japanese: "維持",
        reading: "いじ",
        english: "maintenance, keeping",
        partOfSpeech: "noun/suru verb",
        category: "stability",
        romajiPhase: "none",
        difficulty: 4,
        sampleJapanese: "品質を維持するために、確認を続けます。",
        sampleReading: "ひんしつ を いじする ため に、かくにん を つづけます。",
        sampleEnglish: "To maintain quality, we will continue checking.",
        usageTip: "維持 is about keeping a standard from dropping.",
        collocations: ["品質を維持する", "関係を維持する", "維持費"],
        productionPrompt: "Say you continue review to maintain accuracy.",
      },
      {
        id: "n2-vocab-sakugen",
        stage: "N2",
        japanese: "削減",
        reading: "さくげん",
        english: "reduction, cutback",
        partOfSpeech: "noun/suru verb",
        category: "metrics",
        romajiPhase: "none",
        difficulty: 4,
        sampleJapanese: "無駄な時間を削減したいです。",
        sampleReading: "むだ な じかん を さくげんしたい です。",
        sampleEnglish: "I want to reduce wasted time.",
        usageTip: "削減 is formal and often used with cost, time, waste, or emissions.",
        collocations: ["コスト削減", "時間を削減する", "削減目標"],
        productionPrompt: "Say the team wants to reduce costs.",
      },
      {
        id: "n2-vocab-fusoku",
        stage: "N2",
        japanese: "不足",
        reading: "ふそく",
        english: "shortage, insufficiency",
        partOfSpeech: "noun/suru verb",
        category: "risk",
        romajiPhase: "none",
        difficulty: 4,
        sampleJapanese: "人手不足が大きな課題になっています。",
        sampleReading: "ひとで ぶそく が おおきな かだい に なって います。",
        sampleEnglish: "Labor shortage has become a major issue.",
        usageTip: "不足 often turns a missing resource into a formal problem statement.",
        collocations: ["人手不足", "説明不足", "不足している"],
        productionPrompt: "Say explanation shortage became a problem.",
      },
    ],
  },
  {
    id: "graded-vocab-bjt-expansion",
    stage: "BJT_400",
    title: "BJT business action vocabulary expansion",
    scaffoldNote:
      "BJT words are response moves. Learn the word, the polite frame, and the business action it signals: own, check, share, revise, apologize, or request.",
    cards: [
      {
        id: "bjt-vocab-tantou",
        stage: "BJT_400",
        japanese: "担当",
        reading: "たんとう",
        english: "person in charge; responsibility",
        partOfSpeech: "noun/suru verb",
        category: "roles",
        romajiPhase: "none",
        difficulty: 4,
        sampleJapanese: "担当者に確認いたします。",
        sampleReading: "たんとうしゃ に かくにんいたします。",
        sampleEnglish: "I will confirm with the person in charge.",
        usageTip: "担当者 lets you route a problem without sounding like you are avoiding it.",
        collocations: ["担当者", "担当する", "営業担当"],
        productionPrompt: "Tell a customer you will confirm with the person in charge.",
      },
      {
        id: "bjt-vocab-nouki",
        stage: "BJT_400",
        japanese: "納期",
        reading: "のうき",
        english: "delivery deadline",
        partOfSpeech: "noun",
        category: "deadlines",
        romajiPhase: "none",
        difficulty: 4,
        sampleJapanese: "納期に間に合うよう、早急に対応いたします。",
        sampleReading: "のうき に まにあう よう、そうきゅう に たいおういたします。",
        sampleEnglish: "We will respond promptly so that we can meet the delivery deadline.",
        usageTip: "よう marks the target outcome: so that the deadline is met.",
        collocations: ["納期に間に合う", "納期を守る", "納期変更"],
        productionPrompt: "Promise prompt action to meet the delivery deadline.",
      },
      {
        id: "bjt-vocab-mitsumori",
        stage: "BJT_400",
        japanese: "見積もり",
        reading: "みつもり",
        english: "estimate, quote",
        partOfSpeech: "noun",
        category: "documents",
        romajiPhase: "none",
        difficulty: 4,
        sampleJapanese: "本日中に見積もりをお送りいたします。",
        sampleReading: "ほんじつちゅう に みつもり を おおくりいたします。",
        sampleEnglish: "I will send the estimate today.",
        usageTip: "BJT responses need a document plus a deadline.",
        collocations: ["見積もりを送る", "見積書", "再見積もり"],
        productionPrompt: "Tell a client you will send the quote by Friday.",
      },
      {
        id: "bjt-vocab-seikyuusho",
        stage: "BJT_400",
        japanese: "請求書",
        reading: "せいきゅうしょ",
        english: "invoice",
        partOfSpeech: "noun",
        category: "documents",
        romajiPhase: "none",
        difficulty: 4,
        sampleJapanese: "請求書を再送いたします。",
        sampleReading: "せいきゅうしょ を さいそういたします。",
        sampleEnglish: "I will resend the invoice.",
        usageTip: "再送いたします is a clean business action for document trouble.",
        collocations: ["請求書を送る", "請求書を確認する", "請求金額"],
        productionPrompt: "Say you will resend the invoice after checking.",
      },
      {
        id: "bjt-vocab-kyouyuu",
        stage: "BJT_400",
        japanese: "共有",
        reading: "きょうゆう",
        english: "sharing",
        partOfSpeech: "noun/suru verb",
        category: "teamwork",
        romajiPhase: "none",
        difficulty: 4,
        sampleJapanese: "確認した内容をチームに共有します。",
        sampleReading: "かくにんした ないよう を ちーむ に きょうゆうします。",
        sampleEnglish: "I will share the confirmed details with the team.",
        usageTip: "共有 turns information into a team action.",
        collocations: ["情報共有", "チームに共有する", "共有事項"],
        productionPrompt: "Say you will share the details with the team.",
      },
      {
        id: "bjt-vocab-shouchi",
        stage: "BJT_400",
        japanese: "承知いたしました",
        reading: "しょうちいたしました",
        english: "Understood",
        partOfSpeech: "polite fixed phrase",
        category: "responses",
        romajiPhase: "none",
        difficulty: 4,
        sampleJapanese: "承知いたしました。すぐに確認いたします。",
        sampleReading: "しょうちいたしました。すぐ に かくにんいたします。",
        sampleEnglish: "Understood. I will check right away.",
        usageTip: "Safer upward/customer response than 了解.",
        collocations: ["承知いたしました", "承知しました", "承知しております"],
        mistakeTrap: "Bare 了解 can sound too casual in customer-facing settings.",
        productionPrompt: "Respond politely to a customer request.",
      },
      {
        id: "bjt-vocab-otesuu",
        stage: "BJT_400",
        japanese: "お手数ですが",
        reading: "おてすうですが",
        english: "Sorry for the trouble, but...",
        partOfSpeech: "request softener",
        category: "requests",
        romajiPhase: "none",
        difficulty: 4,
        sampleJapanese: "お手数ですが、こちらにご記入ください。",
        sampleReading: "おてすう ですが、こちら に ごきにゅう ください。",
        sampleEnglish: "Sorry for the trouble, but please fill this out here.",
        usageTip: "Use before asking someone to do extra work.",
        collocations: ["お手数ですが", "お手数をおかけします", "お手数ですがご確認ください"],
        productionPrompt: "Make a polite request for confirmation.",
      },
      {
        id: "bjt-vocab-osoreirimasu",
        stage: "BJT_400",
        japanese: "恐れ入ります",
        reading: "おそれいります",
        english: "I am sorry; thank you; excuse me",
        partOfSpeech: "formal cushion phrase",
        category: "requests",
        romajiPhase: "none",
        difficulty: 5,
        sampleJapanese: "恐れ入りますが、少々お待ちください。",
        sampleReading: "おそれいります が、しょうしょう おまちください。",
        sampleEnglish: "I am sorry, but please wait a moment.",
        usageTip: "A high-register cushion before inconvenience.",
        collocations: ["恐れ入りますが", "恐れ入ります", "誠に恐れ入ります"],
        productionPrompt: "Ask a customer to wait a moment formally.",
      },
      {
        id: "bjt-vocab-aratamete",
        stage: "BJT_400",
        japanese: "改めて",
        reading: "あらためて",
        english: "again, separately, at another time",
        partOfSpeech: "adverb",
        category: "follow-up",
        romajiPhase: "none",
        difficulty: 4,
        sampleJapanese: "詳細を確認し、改めてご連絡いたします。",
        sampleReading: "しょうさい を かくにんし、あらためて ごれんらくいたします。",
        sampleEnglish: "I will check the details and contact you again separately.",
        usageTip: "改めて is a polished follow-up promise.",
        collocations: ["改めて連絡する", "改めて確認する", "改めて説明する"],
        productionPrompt: "Promise to check details and follow up.",
      },
      {
        id: "bjt-vocab-gokakunin",
        stage: "BJT_400",
        japanese: "ご確認ください",
        reading: "ごかくにんください",
        english: "please confirm/check",
        partOfSpeech: "polite request",
        category: "requests",
        romajiPhase: "none",
        difficulty: 4,
        sampleJapanese: "添付資料をご確認ください。",
        sampleReading: "てんぷ しりょう を ごかくにんください。",
        sampleEnglish: "Please check the attached materials.",
        usageTip: "ご + suru noun + ください creates many business request chunks.",
        collocations: ["ご確認ください", "ご記入ください", "ご対応ください"],
        productionPrompt: "Ask a client to check the attached estimate.",
      },
    ],
  },
];

export const eightHundredHourPlan: EightHundredHourPhase[] = [
  {
    id: "hours-0-120",
    stage: "N5",
    title: "Hours 0-120: sound, kana, particles, and sentence instincts",
    hourStart: 0,
    hourEnd: 120,
    focus:
      "Build the mental model English speakers need: Japanese labels word jobs with particles, not word order.",
    dailyNonNegotiables: [
      "10 minutes kana or sound recall until kana is automatic.",
      "20 minutes guided module work.",
      "20 minutes sentence building with は, が, を, の, に, で.",
      "10 minutes shadowing short N5 sentences out loud.",
    ],
    outputTargets: [
      "Write 50 self-introduction and daily-life sentences.",
      "Recognize core N5 particles without translating them as English words.",
      "Read beginner examples with furigana and no romaji dependency.",
    ],
    moduleIds: ["n5-kana-sound-map", "n5-sentence-order", "n5-particles-core"],
  },
  {
    id: "hours-120-190",
    stage: "SLANG_KANSAI",
    title: "Hours 120-190: casual recognition, slang safety, and Kansai bridge",
    hourStart: 120,
    hourEnd: 190,
    focus:
      "Learn to recognize casual Japanese without letting it leak into JLPT or business output.",
    dailyNonNegotiables: [
      "15 minutes casual-to-polite rewrite practice.",
      "15 minutes Kansai-to-standard recognition.",
      "20 minutes listening or shadowing short casual lines.",
      "10 minutes register decisions: friend, teacher, workplace, customer.",
    ],
    outputTargets: [
      "Understand やばい, めっちゃ, じゃん, へん, や, ちゃう, and あかん in context.",
      "Rewrite casual lines into safe standard Japanese.",
      "Know when not to use slang or dialect.",
    ],
    moduleIds: ["slang-casual-survival", "kansai-ben-foundation"],
  },
  {
    id: "hours-190-310",
    stage: "N4",
    title: "Hours 190-310: control forms, reasons, opinions, and conditionals",
    hourStart: 190,
    hourEnd: 310,
    focus:
      "Move from sentence fragments to controlled thoughts: plain form, と思う, から, ので, けど, potential, and giving/receiving.",
    dailyNonNegotiables: [
      "25 minutes guided N4 module work.",
      "15 minutes free-response production.",
      "15 minutes reading connector spotting.",
      "10 minutes mistake review from weak tags.",
    ],
    outputTargets: [
      "Explain opinions with plain form plus と思います.",
      "Choose から, ので, けど, が, と, ば, and なら by relationship, not English translation.",
      "Write polite and casual versions of the same idea.",
    ],
    moduleIds: ["n4-casual-thoughts", "n4-connectors-reasons", "n4-potential-giving"],
  },
  {
    id: "hours-310-390",
    stage: "BRIDGE",
    title: "Hours 310-390: bridge from lesson Japanese to real passages",
    hourStart: 310,
    hourEnd: 390,
    focus:
      "Train reading and listening flow: topic chains, omitted subjects, contrast markers, and paragraph-level logic.",
    dailyNonNegotiables: [
      "20 minutes passage reading with connector labels.",
      "20 minutes sentence compression: remove English filler and keep Japanese structure.",
      "15 minutes shadowing one paragraph.",
      "10 minutes weak-point retest.",
    ],
    outputTargets: [
      "Follow who/what the sentence is about even when 私 or それ disappears.",
      "Mark however, therefore, for example, and in other words in Japanese passages.",
      "Summarize a short passage in two Japanese sentences.",
    ],
    moduleIds: ["bridge-reading-connectors", "bridge-output-compression"],
  },
  {
    id: "hours-390-540",
    stage: "N3",
    title: "Hours 390-540: real Japanese grammar and long-sentence endurance",
    hourStart: 390,
    hourEnd: 540,
    focus:
      "Learn grammar as meaning pressure: purpose, appearance, obligation, reasoning, passive, causative, and sentence endings.",
    dailyNonNegotiables: [
      "30 minutes N3 guided module work.",
      "20 minutes reading with grammar annotation.",
      "15 minutes free-response grammar contrast.",
      "10 minutes audio shadowing or sentence replay.",
    ],
    outputTargets: [
      "Contrast ために and ように without guessing from English 'for'.",
      "Understand はず, わけ, べき, ところ, まま, らしい, and ようだ in context.",
      "Read N3-length sentences without restarting from the beginning.",
    ],
    moduleIds: ["n3-tameni-youni", "n3-reasoning-grammar", "n3-passive-causative"],
  },
  {
    id: "hours-540-680",
    stage: "N2",
    title: "Hours 540-680: formal written grammar and advanced reading",
    hourStart: 540,
    hourEnd: 680,
    focus:
      "Train the written connectors that make N2 and business Japanese feel dense: basis, scope, contrast, consequence, and obligation.",
    dailyNonNegotiables: [
      "30 minutes N2 formal grammar.",
      "20 minutes article or report reading.",
      "15 minutes rewrite casual statements into formal written Japanese.",
      "10 minutes kanji compound review.",
    ],
    outputTargets: [
      "Use に基づいて, に対して, に応じて, に伴って, にわたって, ものの, and とはいえ.",
      "Read formal paragraphs by identifying the author's claim and contrast.",
      "Produce compact report-style sentences without overusing 私.",
    ],
    moduleIds: ["n2-formal-grammar-frame", "n2-contrast-obligation", "n2-reading-synthesis"],
  },
  {
    id: "hours-680-800",
    stage: "BJT_400",
    title: "Hours 680-800: BJT 400+, keigo, charts, and workplace response",
    hourStart: 680,
    hourEnd: 800,
    focus:
      "Convert Japanese knowledge into workplace decisions: customer tone, apology frames, chart interpretation, keigo, and next-action clarity.",
    dailyNonNegotiables: [
      "25 minutes BJT scenario work.",
      "20 minutes keigo transformation.",
      "20 minutes chart or email response practice.",
      "10 minutes shadowing formal workplace phrases.",
    ],
    outputTargets: [
      "Answer customer issues with apology, ownership, action, and deadline.",
      "Interpret charts as business decisions, not just data descriptions.",
      "Use 尊敬語, 謙譲語, and 丁寧語 with register control.",
    ],
    moduleIds: ["bjt-keigo-foundation", "bjt-chart-interpretation", "bjt-business-response"],
  },
];

export const placementQuestions: DiagnosticQuestion[] = [
  {
    id: "pl-n5-1",
    stage: "N5",
    recommendedModuleId: "n5-particles-core",
    conceptTags: ["は", "を"],
    prompt: "Choose the best particle: 私は水 ___ 飲みます。",
    choices: [
      { id: "a", text: "を" },
      { id: "b", text: "の" },
      { id: "c", text: "で" },
      { id: "d", text: "へ" },
    ],
    correctChoiceId: "a",
    explanation: "水 receives the action drink, so を marks the object.",
  },
  {
    id: "pl-slang-1",
    stage: "SLANG_KANSAI",
    recommendedModuleId: "slang-casual-survival",
    conceptTags: ["casual", "tone"],
    prompt: "What is safest to say to a teacher?",
    choices: [
      { id: "a", text: "この説明はとても分かりやすいです。" },
      { id: "b", text: "この説明めっちゃやばい。" },
      { id: "c", text: "先生、何してるの？" },
      { id: "d", text: "マジでウケる。" },
    ],
    correctChoiceId: "a",
    explanation: "The polite, precise sentence is safest in teacher/formal contexts.",
  },
  {
    id: "pl-kansai-1",
    stage: "SLANG_KANSAI",
    recommendedModuleId: "kansai-ben-foundation",
    conceptTags: ["Kansai-ben", "へん"],
    prompt: "分からへん maps to standard Japanese...",
    choices: [
      { id: "a", text: "分からない" },
      { id: "b", text: "分かります" },
      { id: "c", text: "分かりました" },
      { id: "d", text: "分かってください" },
    ],
    correctChoiceId: "a",
    explanation: "Kansai へん often maps to standard ない.",
  },
  {
    id: "pl-n4-1",
    stage: "N4",
    recommendedModuleId: "n4-casual-thoughts",
    conceptTags: ["と思う", "plain-form"],
    prompt: "Choose the natural sentence: I think it will rain tomorrow.",
    choices: [
      { id: "a", text: "明日は雨が降ると思います。" },
      { id: "b", text: "明日は雨が降りますと思います。" },
      { id: "c", text: "明日は雨を降ると思います。" },
      { id: "d", text: "明日は雨の思います。" },
    ],
    correctChoiceId: "a",
    explanation: "Use plain form before と 思います.",
  },
  {
    id: "pl-bridge-1",
    stage: "BRIDGE",
    recommendedModuleId: "bridge-reading-connectors",
    conceptTags: ["しかし", "reading"],
    prompt: "In a passage, しかし usually signals...",
    choices: [
      { id: "a", text: "a contrast or turn" },
      { id: "b", text: "a direct object" },
      { id: "c", text: "a possession link" },
      { id: "d", text: "a long vowel" },
    ],
    correctChoiceId: "a",
    explanation: "しかし marks a turn in the author's logic.",
  },
  {
    id: "pl-n3-1",
    stage: "N3",
    recommendedModuleId: "n3-tameni-youni",
    conceptTags: ["ように", "ability"],
    prompt: "Choose: I practice so that I can read kanji.",
    choices: [
      { id: "a", text: "漢字が読めるように練習します。" },
      { id: "b", text: "漢字が読めるために練習します。" },
      { id: "c", text: "漢字を読めるを練習します。" },
      { id: "d", text: "漢字の読めるで練習します。" },
    ],
    correctChoiceId: "a",
    explanation: "Ability states like 読める pair naturally with ように.",
  },
  {
    id: "pl-n2-1",
    stage: "N2",
    recommendedModuleId: "n2-formal-grammar-frame",
    conceptTags: ["に基づいて"],
    prompt: "Which means based on data?",
    choices: [
      { id: "a", text: "データに基づいて" },
      { id: "b", text: "データに対して" },
      { id: "c", text: "データにわたって" },
      { id: "d", text: "データものの" },
    ],
    correctChoiceId: "a",
    explanation: "に基づいて marks the basis/evidence.",
  },
  {
    id: "pl-bjt-1",
    stage: "BJT_400",
    recommendedModuleId: "bjt-business-response",
    conceptTags: ["business-response", "apology"],
    prompt: "Best customer-facing delay response?",
    choices: [
      { id: "a", text: "申し訳ございません。確認のうえ、明日ご連絡いたします。" },
      { id: "b", text: "無理です。" },
      { id: "c", text: "知りません。" },
      { id: "d", text: "できない。" },
    ],
    correctChoiceId: "a",
    explanation: "It gives a cushion, next action, and business-safe tone.",
  },
];

export const freeResponsePrompts: FreeResponsePrompt[] = [
  {
    id: "fr-n5-object",
    stage: "N5",
    title: "Build an object sentence",
    prompt: "Write: I drink coffee.",
    expectedJapanese: ["私はコーヒーを飲みます", "コーヒーを飲みます"],
    requiredFragments: ["コーヒー", "を", "飲みます"],
    modelAnswer: "私はコーヒーを飲みます。",
    explanation: "コーヒー is the thing receiving the action, so it takes を.",
    moduleId: "n5-particles-core",
  },
  {
    id: "fr-slang-rewrite",
    stage: "SLANG_KANSAI",
    title: "Rewrite slang safely",
    prompt: "Rewrite for a teacher: この説明めっちゃやばい。",
    expectedJapanese: ["この説明はとても分かりやすいです", "この説明はとても良いです"],
    requiredFragments: ["この説明", "とても", "です"],
    modelAnswer: "この説明はとても分かりやすいです。",
    explanation: "Replace slang intensifiers with polite, precise adjectives.",
    moduleId: "slang-casual-survival",
  },
  {
    id: "fr-n4-thought",
    stage: "N4",
    title: "Opinion with と思います",
    prompt: "Write: I think Japanese is interesting.",
    expectedJapanese: ["日本語は面白いと思います"],
    requiredFragments: ["日本語", "面白い", "と思います"],
    modelAnswer: "日本語は面白いと思います。",
    explanation: "The thought stays plain before と 思います.",
    moduleId: "n4-casual-thoughts",
  },
  {
    id: "fr-n3-purpose",
    stage: "N3",
    title: "Ability purpose",
    prompt: "Write: I practice so that I can read kanji.",
    expectedJapanese: ["漢字が読めるように練習します"],
    requiredFragments: ["漢字", "読める", "ように", "練習"],
    modelAnswer: "漢字が読めるように練習します。",
    explanation: "読める is an ability state, so ように is natural.",
    moduleId: "n3-tameni-youni",
  },
  {
    id: "fr-bjt-delay",
    stage: "BJT_400",
    title: "Business delay response",
    prompt: "Write a polite response: I am sorry. After checking, I will contact you tomorrow.",
    expectedJapanese: ["申し訳ございません。確認のうえ、明日ご連絡いたします"],
    requiredFragments: ["申し訳ございません", "確認", "明日", "ご連絡いたします"],
    modelAnswer: "申し訳ございません。確認のうえ、明日ご連絡いたします。",
    explanation: "Business response frame: apology, action, timing.",
    moduleId: "bjt-business-response",
  },
];

export const audioCoachPrompts: AudioCoachPrompt[] = [
  {
    id: "audio-mora",
    stage: "N5",
    title: "Mora timing: no English stress",
    japanese: "私は毎朝日本語を勉強します。",
    reading: "わたし は まいあさ にほんご を べんきょうします。",
    english: "I study Japanese every morning.",
    focus: "Keep each mora even. Do not punch the stressed syllable like English.",
    shadowingSteps: ["Listen once.", "Clap each mora.", "Say it at 70% speed.", "Say it once at natural speed."],
    moduleId: "n5-sentence-order",
  },
  {
    id: "audio-small-tsu",
    stage: "N5",
    title: "Small っ: hold the stop",
    japanese: "きってを買いました。",
    reading: "きって を かいました。",
    english: "I bought a stamp.",
    focus: "Small っ is a held stop before the next consonant, not an extra vowel.",
    shadowingSteps: ["Say き - pause - て.", "Hold the mouth closed before て.", "Repeat five times without adding 'uh'."],
    moduleId: "n5-kana-sound-map",
  },
  {
    id: "audio-business",
    stage: "BJT_400",
    title: "Formal rhythm: apology and next action",
    japanese: "申し訳ございません。確認のうえ、明日ご連絡いたします。",
    reading: "もうしわけございません。かくにん の うえ、あした ごれんらくいたします。",
    english: "I am sorry. After checking, I will contact you tomorrow.",
    focus: "Keep the apology clear, then lower and steady the voice on the action promise.",
    shadowingSteps: ["Shadow the apology alone.", "Shadow the next action alone.", "Combine them without rushing."],
    moduleId: "bjt-business-response",
  },
];

export const kanjiFocusCards: KanjiFocusCard[] = [
  {
    id: "kanji-time",
    stage: "N5",
    kanji: "時",
    reading: "じ / とき",
    meaning: "time, hour",
    components: ["日 sun/day", "寺 temple"],
    americanMnemonic: "A temple bell marks the time of day.",
    commonConfusion: "Do not confuse 時 with 持. 時 is time; 持 is hold.",
    compounds: [
      { word: "時間", reading: "じかん", meaning: "time, hours" },
      { word: "一時", reading: "いちじ", meaning: "one o'clock" },
    ],
    prompt: "Use 時 in a time sentence.",
    moduleId: "n5-sentence-order",
  },
  {
    id: "kanji-work",
    stage: "N4",
    kanji: "働",
    reading: "はたらく / どう",
    meaning: "work",
    components: ["亻 person", "動 move"],
    americanMnemonic: "A person moving with purpose is working.",
    commonConfusion: "働く is work/labor; 動く is move.",
    compounds: [
      { word: "働く", reading: "はたらく", meaning: "to work" },
      { word: "労働", reading: "ろうどう", meaning: "labor" },
    ],
    prompt: "Use 働く with ために or ように.",
    moduleId: "n3-tameni-youni",
  },
  {
    id: "kanji-confirm",
    stage: "BJT_400",
    kanji: "確",
    reading: "かく / たしか",
    meaning: "certain, confirm",
    components: ["石 stone", "隺 bird-like phonetic"],
    americanMnemonic: "Confirmation should be solid as stone.",
    commonConfusion: "確認 is confirm/check; 確か can mean certain/sure.",
    compounds: [
      { word: "確認", reading: "かくにん", meaning: "confirmation" },
      { word: "正確", reading: "せいかく", meaning: "accurate" },
    ],
    prompt: "Use 確認 in a business response.",
    moduleId: "bjt-business-response",
  },
];

export const bjtScenarios: BjtScenario[] = [
  {
    id: "bjt-late-delivery",
    title: "Late delivery: customer update",
    situation: "A customer asks why the documents have not arrived.",
    contextJa: "お客様から資料の到着が遅れている理由を聞かれました。",
    reading: "おきゃくさま から しりょう の とうちゃく が おくれている りゆう を きかれました。",
    bestChoiceId: "a",
    moduleId: "bjt-business-response",
    choices: [
      {
        id: "a",
        response: "申し訳ございません。配送状況を確認のうえ、本日中にご連絡いたします。",
        tone: "best",
        feedback: "Best. Apology, concrete check, and deadline for follow-up.",
      },
      {
        id: "b",
        response: "配送会社の問題です。",
        tone: "too-direct",
        feedback: "Too direct. It shifts blame and gives no next action.",
      },
      {
        id: "c",
        response: "分かりません。",
        tone: "wrong-register",
        feedback: "Too bare for customer-facing business Japanese.",
      },
    ],
  },
  {
    id: "bjt-chart-sales",
    title: "Chart meeting: inventory action",
    situation: "A chart shows sales rising for three months and inventory running low.",
    contextJa: "売上が三か月連続で増加し、在庫が少なくなっています。",
    reading: "うりあげ が さんかげつ れんぞく で ぞうかし、ざいこ が すくなく なっています。",
    bestChoiceId: "a",
    moduleId: "bjt-chart-interpretation",
    choices: [
      {
        id: "a",
        response: "売上が増加しているため、在庫を増やすべきです。",
        tone: "best",
        feedback: "Best. Trend plus business action.",
      },
      {
        id: "b",
        response: "売上が増えました。",
        tone: "acceptable",
        feedback: "Factually correct but incomplete. BJT wants the action.",
      },
      {
        id: "c",
        response: "在庫は関係ありません。",
        tone: "too-direct",
        feedback: "Wrong implication. Inventory is the business constraint.",
      },
    ],
  },
];

export const slangGuardrails: SlangGuardrail[] = [
  {
    id: "guard-yabai",
    phrase: "やばい",
    reading: "やばい",
    meaning: "crazy, intense, awesome, bad, risky depending on context",
    safeContext: "Close friends, casual media, reacting to something surprising.",
    unsafeContext: "Customer support, teachers, formal reports, apology emails.",
    standardReplacement: "すごいです / 大変です / 問題があります depending on meaning.",
    moduleId: "slang-casual-survival",
  },
  {
    id: "guard-meccha",
    phrase: "めっちゃ",
    reading: "めっちゃ",
    meaning: "super, really, very",
    safeContext: "Friends, casual reviews, Kansai-flavored casual speech.",
    unsafeContext: "BJT response, customer emails, professor meetings.",
    standardReplacement: "とても / 非常に.",
    moduleId: "slang-casual-survival",
  },
  {
    id: "guard-akan",
    phrase: "あかん",
    reading: "あかん",
    meaning: "not good, no, not allowed, cannot",
    safeContext: "Kansai casual speech, comedy, friendly correction.",
    unsafeContext: "Formal refusal or customer explanation.",
    standardReplacement: "だめです / できません / 問題があります.",
    moduleId: "kansai-ben-foundation",
  },
];

export const grammarContrasts: GrammarContrast[] = [
  {
    id: "wa-ga-camera-frame",
    stage: "N5",
    title: "は vs が: frame vs spotlight",
    left: "は",
    right: "が",
    plainEnglish:
      "は sets what we are talking about. が points to the thing doing, existing, or being identified.",
    englishSpeakerTrap:
      "English speakers try to map both to subject or is. That hides the real difference: conversation frame vs identification.",
    mentalModel: "は is the frame around the scene. が is the camera zooming in on the subject.",
    examples: [
      {
        japanese: "私は行きます。",
        reading: "わたし は いきます。",
        english: "I will go.",
        note: "Neutral frame: as for me, I will go.",
      },
      {
        japanese: "私が行きます。",
        reading: "わたし が いきます。",
        english: "I am the one who will go.",
        note: "Spotlight answer to who will go.",
      },
    ],
    quickTest: "Someone asks 誰が来ますか。 Which particle answers the unknown person?",
    answer: "が, because the unknown person is being identified.",
    moduleId: "n5-particles-core",
  },
  {
    id: "ni-de-location",
    stage: "N5",
    title: "に vs で: existence/destination vs action scene",
    left: "に",
    right: "で",
    plainEnglish:
      "に anchors existence, destination, and time. で marks the scene or tool where an action happens.",
    englishSpeakerTrap:
      "Both can feel like at/in, so Americans often choose based on English prepositions instead of the Japanese role.",
    mentalModel: "に pins something to a point. で opens the action stage.",
    examples: [
      {
        japanese: "学校にいます。",
        reading: "がっこう に います。",
        english: "I am at school.",
        note: "Existence is anchored at school.",
      },
      {
        japanese: "学校で勉強します。",
        reading: "がっこう で べんきょうします。",
        english: "I study at school.",
        note: "The studying action happens on the school stage.",
      },
    ],
    quickTest: "Which fits: 図書館___本を読みます。",
    answer: "で, because reading is the action happening there.",
    moduleId: "n5-sentence-order",
  },
  {
    id: "kara-node-cause",
    stage: "N4",
    title: "から vs ので: personal reason vs softened cause",
    left: "から",
    right: "ので",
    plainEnglish:
      "から gives a direct reason. ので presents the situation as a cause and sounds softer or more explanatory.",
    englishSpeakerTrap:
      "Both translate as because, but tone changes. から can sound blunt when refusing or explaining a problem.",
    mentalModel: "から says here is my reason. ので says given this situation, the result is...",
    examples: [
      {
        japanese: "忙しいから、行けません。",
        reading: "いそがしい から、いけません。",
        english: "I cannot go because I am busy.",
        note: "Direct and personal.",
      },
      {
        japanese: "会議がありますので、行けません。",
        reading: "かいぎ が あります ので、いけません。",
        english: "Because I have a meeting, I cannot go.",
        note: "Softer and more business-safe.",
      },
    ],
    quickTest: "For a customer delay explanation, which is safer?",
    answer: "ので, because it softens the causal explanation.",
    moduleId: "n4-karanode-kedo",
  },
  {
    id: "tameni-youni-purpose",
    stage: "N3",
    title: "ために vs ように: controlled goal vs state becoming possible",
    left: "ために",
    right: "ように",
    plainEnglish:
      "ために is for an intentional goal you control. ように is so that a state, ability, or condition becomes true.",
    englishSpeakerTrap:
      "English for covers both, so learners overuse ために with potential verbs.",
    mentalModel: "ために is a target you aim at. ように is a condition you want to become true.",
    examples: [
      {
        japanese: "日本で働くために勉強しています。",
        reading: "にほん で はたらく ために べんきょうしています。",
        english: "I study in order to work in Japan.",
        note: "Intentional goal.",
      },
      {
        japanese: "漢字が読めるように練習しています。",
        reading: "かんじ が よめる ように れんしゅうしています。",
        english: "I practice so that I can read kanji.",
        note: "Ability state becoming possible.",
      },
    ],
    quickTest: "Which pairs with 読める?",
    answer: "ように, because 読める is an ability state.",
    moduleId: "n3-tameni-youni",
  },
  {
    id: "hazu-wake-reasoning",
    stage: "N3",
    title: "はず vs わけ: expectation vs reasoning structure",
    left: "はず",
    right: "わけ",
    plainEnglish:
      "はず means something should be true based on evidence. わけ points to the reason, logic, or explanation behind a situation.",
    englishSpeakerTrap:
      "Textbooks translate both awkwardly, so learners miss that はず predicts and わけ explains.",
    mentalModel: "はず is expected outcome. わけ is why the outcome makes sense.",
    examples: [
      {
        japanese: "田中さんはもう着いたはずです。",
        reading: "たなかさん は もう ついた はずです。",
        english: "Tanaka should have arrived already.",
        note: "Expectation from evidence.",
      },
      {
        japanese: "電車が遅れたわけです。",
        reading: "でんしゃ が おくれた わけです。",
        english: "That explains why the train was late.",
        note: "Reasoning or explanation.",
      },
    ],
    quickTest: "If you saw the schedule and expect arrival, which one fits?",
    answer: "はず, because you are stating an expected truth.",
    moduleId: "n3-hazu-wake-beki",
  },
  {
    id: "monono-tohaie",
    stage: "N2",
    title: "ものの vs とはいえ: although fact vs even so",
    left: "ものの",
    right: "とはいえ",
    plainEnglish:
      "ものの attaches to a fact that contrasts with the result. とはいえ admits a point and then pushes back.",
    englishSpeakerTrap:
      "Both feel like although, but とはいえ is more like yes, that is true, however...",
    mentalModel: "ものの is an internal contradiction. とはいえ is a concession before your real point.",
    examples: [
      {
        japanese: "準備したものの、結果はよくありませんでした。",
        reading: "じゅんびした ものの、けっか は よくありませんでした。",
        english: "Although we prepared, the result was not good.",
        note: "Fact and result do not line up.",
      },
      {
        japanese: "安いとはいえ、品質には問題があります。",
        reading: "やすい とはいえ、ひんしつ には もんだい があります。",
        english: "Even though it is cheap, there is a quality problem.",
        note: "Admit cheapness, then state the business concern.",
      },
    ],
    quickTest: "Which sounds like yes, but still...?",
    answer: "とはいえ.",
    moduleId: "n2-contrast-obligation",
  },
  {
    id: "sonkeigo-kenjougo-direction",
    stage: "BJT_400",
    title: "尊敬語 vs 謙譲語: raise them vs lower yourself",
    left: "尊敬語",
    right: "謙譲語",
    plainEnglish:
      "尊敬語 raises the other person or their action. 謙譲語 lowers your side when your action goes toward them.",
    englishSpeakerTrap:
      "English politeness adds please and soft words. Japanese business politeness changes the social direction of the verb.",
    mentalModel: "Respect language lifts the customer. Humble language lowers your company side.",
    examples: [
      {
        japanese: "社長がご覧になります。",
        reading: "しゃちょう が ごらんになります。",
        english: "The president will see it.",
        note: "Raise the president's action.",
      },
      {
        japanese: "私が拝見いたします。",
        reading: "わたし が はいけんいたします。",
        english: "I will look at it.",
        note: "Lower your own action.",
      },
    ],
    quickTest: "A customer looks at a document. Which side gets raised?",
    answer: "Use 尊敬語 for the customer's action.",
    moduleId: "bjt-keigo-foundation",
  },
];

export const vocabularyProductionPacks: VocabularyProductionPack[] = [
  {
    id: "vocab-n5-daily-actions",
    stage: "N5",
    title: "N5 daily actions",
    goal: "Stop memorizing verbs alone. Put every verb into a particle frame.",
    words: [
      { japanese: "飲みます", reading: "のみます", english: "drink", usageHint: "Use を for what is drunk." },
      { japanese: "読みます", reading: "よみます", english: "read", usageHint: "Use を for the book/article." },
      { japanese: "行きます", reading: "いきます", english: "go", usageHint: "Use に or へ for destination." },
      { japanese: "勉強します", reading: "べんきょうします", english: "study", usageHint: "Use を for what you study or で for where." },
    ],
    sentenceFrames: ["私は___を飲みます。", "___で日本語を勉強します。", "___に行きます。"],
    outputChallenge: "Write five true sentences about your morning using は, を, に, and で.",
    moduleId: "n5-particles-core",
  },
  {
    id: "vocab-n4-opinion-reasons",
    stage: "N4",
    title: "N4 opinions and reasons",
    goal: "Turn vocabulary into opinions, reasons, and polite explanations.",
    words: [
      { japanese: "便利", reading: "べんり", english: "convenient", usageHint: "な-adjective: 便利だと思います." },
      { japanese: "必要", reading: "ひつよう", english: "necessary", usageHint: "必要なので softens explanations." },
      { japanese: "遅れます", reading: "おくれます", english: "be late", usageHint: "Useful for schedule problems." },
      { japanese: "手伝います", reading: "てつだいます", english: "help", usageHint: "Social direction matters with giving/receiving." },
    ],
    sentenceFrames: ["___は便利だと思います。", "___ので、___。", "___を手伝ってもらいました。"],
    outputChallenge: "Write three polite explanations using ので and one opinion using と思います.",
    moduleId: "n4-karanode-kedo",
  },
  {
    id: "vocab-n3-logic",
    stage: "N3",
    title: "N3 reasoning vocabulary",
    goal: "Use words that hold longer thoughts together.",
    words: [
      { japanese: "理由", reading: "りゆう", english: "reason", usageHint: "Pairs with わけ and から/ので explanations." },
      { japanese: "目的", reading: "もくてき", english: "purpose", usageHint: "Helps decide ために vs ように." },
      { japanese: "状況", reading: "じょうきょう", english: "situation", usageHint: "Useful for summarizing passages." },
      { japanese: "影響", reading: "えいきょう", english: "influence", usageHint: "Use に影響する for effects." },
    ],
    sentenceFrames: ["___ために、___。", "___ように、___。", "この状況では、___はずです。"],
    outputChallenge: "Summarize a problem with reason, purpose, and expected result.",
    moduleId: "n3-tameni-youni",
  },
  {
    id: "vocab-n2-formal",
    stage: "N2",
    title: "N2 formal connectors",
    goal: "Build report-style sentences from basis, scope, response, and contrast.",
    words: [
      { japanese: "基づいて", reading: "もとづいて", english: "based on", usageHint: "Use for evidence basis." },
      { japanese: "応じて", reading: "おうじて", english: "according to", usageHint: "Use when response changes by condition." },
      { japanese: "伴って", reading: "ともなって", english: "along with", usageHint: "Use for linked change." },
      { japanese: "一方で", reading: "いっぽうで", english: "on the other hand", usageHint: "Clean written contrast." },
    ],
    sentenceFrames: ["データに基づいて、___。", "状況に応じて、___。", "売上の増加に伴って、___。"],
    outputChallenge: "Write a three-sentence report: data basis, change, recommendation.",
    moduleId: "n2-formal-grammar-frame",
  },
  {
    id: "vocab-bjt-customer",
    stage: "BJT_400",
    title: "BJT customer response set",
    goal: "Build automatic business-safe responses for problems, delays, and proposals.",
    words: [
      { japanese: "確認", reading: "かくにん", english: "confirmation/check", usageHint: "Use 確認のうえ before a follow-up promise." },
      { japanese: "対応", reading: "たいおう", english: "response/handling", usageHint: "Customer support core noun." },
      { japanese: "恐れ入ります", reading: "おそれいります", english: "thank you/sorry to trouble you", usageHint: "Polite cushion before requests." },
      { japanese: "ご連絡いたします", reading: "ごれんらくいたします", english: "I will contact you", usageHint: "Humble business promise." },
    ],
    sentenceFrames: ["申し訳ございません。___。", "確認のうえ、___ご連絡いたします。", "恐れ入りますが、___。"],
    outputChallenge: "Write one response for a delay, one request for information, and one proposal.",
    moduleId: "bjt-business-response",
  },
];

export const sourceBackedMethods: SourceBackedMethod[] = [
  {
    id: "jf-can-do",
    title: "Can-do outcomes before grammar piles",
    sourceLabel: "JF Standard / Can-do",
    sourceUrl: "https://www.jfstandard.jpf.go.jp/summaryen/ja/render.do",
    insight:
      "The best course structure is not just grammar order. It should define what the learner can actually do in a situation.",
    appApplication:
      "Every phase now has output targets, can-do missions, and production drills so progress is measured by usable actions.",
    drills: [
      "Write one sentence you can actually use today.",
      "Say the same idea to a friend, teacher, coworker, and customer.",
      "Finish each module with a real-world task, not only recognition.",
    ],
  },
  {
    id: "irodori-situations",
    title: "Situation-first beginner Japanese",
    sourceLabel: "Japan Foundation Irodori",
    sourceUrl: "https://www.irodori.jpf.go.jp/en/",
    insight:
      "Beginner Japanese sticks faster when grammar is attached to daily-life and work situations.",
    appApplication:
      "The planner and can-do missions attach N5/N4 grammar to self-introduction, appointments, requests, delays, and workplace handling.",
    drills: [
      "Choose one situation before choosing grammar.",
      "Build three sentences that solve that situation.",
      "Replay the situation with one missing detail and adjust the sentence.",
    ],
  },
  {
    id: "marugoto-culture",
    title: "Language plus culture context",
    sourceLabel: "Marugoto / Japan Foundation",
    sourceUrl: "https://marugoto.jpf.go.jp/en/about/marugoto/",
    insight:
      "Culture and context prevent learners from producing grammatically correct but socially strange Japanese.",
    appApplication:
      "Slang, Kansai, keigo, and business modules now include guardrails for where language is safe, risky, or inappropriate.",
    drills: [
      "Label the setting before answering: friend, teacher, coworker, customer.",
      "Rewrite casual phrases into standard polite Japanese.",
      "Explain why a response is socially safe or unsafe.",
    ],
  },
  {
    id: "jlpt-sections",
    title: "Train the tested skill, not a fake fixed list",
    sourceLabel: "Official JLPT sample questions",
    sourceUrl: "https://www.jlpt.jp/e/samples/sampleindex.html",
    insight:
      "Official JLPT samples emphasize vocabulary, grammar, reading, and listening task types rather than a public fixed syllabus.",
    appApplication:
      "Mock tests mix module questions by stage, and the exam blueprint tells learners what behavior to practice for each section.",
    drills: [
      "Do mixed grammar after blocked grammar.",
      "Read for connector logic, not word-by-word translation.",
      "Listen once for task, once for constraint, once for answer.",
    ],
  },
  {
    id: "bjt-practical",
    title: "Business Japanese is parallel processing",
    sourceLabel: "BJT official features",
    sourceUrl: "https://www.kanken.or.jp/bjt/english/about/feature.html",
    insight:
      "BJT measures practical business communication: using information, responding, expressing opinions, and making decisions.",
    appApplication:
      "BJT scenarios require apology, constraint, chart trend, proposed action, and register control rather than isolated keigo facts.",
    drills: [
      "Identify the business problem before translating.",
      "Answer with apology, ownership, action, deadline.",
      "Turn chart movement into a recommendation.",
    ],
  },
  {
    id: "shadowing-research",
    title: "Shadowing for listening and pronunciation",
    sourceLabel: "J-STAGE shadowing research",
    sourceUrl: "https://www.jstage.jst.go.jp/article/jlem/24/2/24_44/_article/-char/en",
    insight:
      "Shadowing can improve Japanese intonation, accent, and listening when practiced deliberately.",
    appApplication:
      "Audio coach uses listen, clap, slow shadow, natural shadow, and context replay instead of passive audio loops.",
    drills: [
      "Shadow at 70 percent speed before natural speed.",
      "Repeat only one clause until timing is stable.",
      "Record once and check mora length before checking pitch.",
    ],
  },
  {
    id: "interleaving",
    title: "Interleave confusing grammar",
    sourceLabel: "L2 grammar interleaving research",
    sourceUrl: "https://www.sciencedirect.com/science/article/abs/pii/S2211368119301329",
    insight:
      "Interleaving grammar contrasts helps learners choose forms under pressure better than studying one item in isolation.",
    appApplication:
      "The grammar contrast bank teaches pairs such as は/が, に/で, ために/ように, and 尊敬語/謙譲語 side by side.",
    drills: [
      "Study one pair together, then mix examples.",
      "Force a choice and explain why the other option fails.",
      "Retest the pair 24 hours later.",
    ],
  },
  {
    id: "retrieval-spacing",
    title: "Retrieval beats rereading",
    sourceLabel: "L2 vocabulary retrieval/spaced practice review",
    sourceUrl:
      "https://www.cambridge.org/core/journals/studies-in-second-language-acquisition/article/review-of-laboratory-studies-of-adult-second-language-vocabulary-training/18F0A5D1FFC829CE05931B2EEE83124A/share/9612bae4e131a6e3d9d0b0aacac044f5587eb6e0",
    insight:
      "Vocabulary sticks better when learners retrieve it over time, not when they only reread lists.",
    appApplication:
      "The course stores weak tags, schedules retests, and turns vocabulary into typed production packs.",
    drills: [
      "Recall before reviewing the answer.",
      "Use every new word in a sentence frame.",
      "Return to missed words after one day and one week.",
    ],
  },
  {
    id: "ojad-prosody",
    title: "Pitch awareness after rhythm basics",
    sourceLabel: "OJAD prosody framework",
    sourceUrl: "https://www.gavo.t.u-tokyo.ac.jp/ojad/eng/pages/home",
    insight:
      "Pitch accent is useful, but English speakers first need mora timing and phrase rhythm so pitch practice has a stable base.",
    appApplication:
      "Pronunciation clinic teaches mora, long vowels, small っ, ん, then pitch awareness and phrase-level business rhythm.",
    drills: [
      "Count mora before saying the line.",
      "Mark long vowels and small っ.",
      "Only then check pitch contour for important words.",
    ],
  },
  {
    id: "easy-news",
    title: "Graded native reading with proof-of-work",
    sourceLabel: "NHK News Web Easy-style reading",
    sourceUrl: "https://www3.nhk.or.jp/news/easy/",
    insight:
      "Simplified native news can bridge textbook Japanese and real-world Japanese when the task is constrained.",
    appApplication:
      "Immersion assignments ask for headline prediction, connector spotting, five-word extraction, and short Japanese summaries.",
    drills: [
      "Predict the topic from the headline.",
      "Underline connectors and dates.",
      "Write a two-sentence summary in simple Japanese.",
    ],
  },
];

export const japaneseReferenceInsights: JapaneseReferenceInsight[] = [
  {
    id: "mext-vocabulary-quality",
    stage: "N5",
    title: "Vocabulary is not learned until it can be used",
    sourceType: "official-guidance",
    sourceLabel: "MEXT elementary Japanese curriculum commentary",
    sourceUrl: "https://www.mext.go.jp/content/20220606-mxt_kyoiku02-100002607_002.pdf",
    japaneseSourceIdea:
      "Japanese elementary guidance treats vocabulary growth as both quantity and quality: learners build word count, relationships between words, word formation, changes in form, and usable feel in speech and writing.",
    englishSpeakerTranslation:
      "Do not learn 日本語 words as English labels. Each word needs a job, a natural partner word, a sentence frame, and one situation where you would actually say it.",
    textbookTrap:
      "American learners often count a word as known after recognizing the English meaning once. That creates passive vocabulary that disappears during speaking.",
    courseApplication:
      "N5/N4 vocabulary cards should always include hiragana, slow romaji support where appropriate, a sample sentence, and a production prompt that forces use.",
    drills: [
      "For every new noun, add one particle frame: 水を飲みます, 学校に行きます, 友だちと話します.",
      "For every adjective, create one plain observation and one polite sentence.",
      "Review by covering English first, then producing Japanese from the situation.",
    ],
    moduleId: "n5-kana-sound-map",
  },
  {
    id: "mext-sentence-jobs",
    stage: "N5",
    title: "Read Japanese by sentence jobs, not English order",
    sourceType: "official-guidance",
    sourceLabel: "MEXT: subject, predicate, modifier, word order",
    sourceUrl: "https://www.mext.go.jp/content/20220606-mxt_kyoiku02-100002607_002.pdf",
    japaneseSourceIdea:
      "Elementary 国語 explicitly trains the relationship between subject and predicate, modifier and modified word, word order, and sentence-to-sentence connection.",
    englishSpeakerTranslation:
      "Your first question should not be 'what is the English word order?' Ask: where is the predicate, what is attached to it, and what particle labels each noun?",
    textbookTrap:
      "English speakers chase the first noun as the subject. In Japanese, the final predicate usually controls the whole sentence.",
    courseApplication:
      "The course player should keep teaching predicate-first parsing, particle labels, and modifier chunks from N5 through N2 reading.",
    drills: [
      "Circle the final predicate before translating.",
      "Underline the noun plus particle chunks before deciding subject/object/location.",
      "Move one modifier and check whether the Japanese still points to the same predicate.",
    ],
    moduleId: "n5-sentence-order",
  },
  {
    id: "elementary-card-syntax",
    stage: "BRIDGE",
    title: "Use sentence cards like Japanese elementary classrooms",
    sourceType: "elementary-guide",
    sourceLabel: "Chiba elementary 国語 guidance",
    sourceUrl:
      "https://www.pref.chiba.lg.jp/kyouiku/shidou/gakuryoku/bunseki-katuyou/bunseki-katuyou-jugyoukaizen/documents/r6kokus.pdf",
    japaneseSourceIdea:
      "Elementary remediation materials have students combine cards for subject, predicate, and modifiers, then check whether the meaning connects.",
    englishSpeakerTranslation:
      "Build sentences with movable chunks. Japanese grammar gets easier when 私は, 本を, 図書館で, 読みました feel like labeled tiles rather than translated words.",
    textbookTrap:
      "Reading explanations creates false fluency. You need to move chunks, rebuild, and notice when a sentence stops making sense.",
    courseApplication:
      "Sentence-builder steps should appear after grammar explanations, especially when the learner confuses は/が/を/に/で.",
    drills: [
      "Build: きのう / 私は / 図書館で / 本を / 読みました.",
      "Swap 図書館で with 学校で and explain what changed.",
      "Remove 私は and decide whether the sentence still works from context.",
    ],
    moduleId: "bridge-reading-connectors",
  },
  {
    id: "dictionary-particle-roles",
    stage: "N5",
    title: "Particles are relationship labels",
    sourceType: "dictionary",
    sourceLabel: "Kotobank / Digital Daijisen: 格助詞",
    sourceUrl: "https://kotobank.jp/word/%E6%A0%BC%E5%8A%A9%E8%A9%9E-460376",
    japaneseSourceIdea:
      "Japanese dictionaries describe case particles as attaching to noun-like words and showing how that word relates to another word in the sentence.",
    englishSpeakerTranslation:
      "Particles are not tiny English words. They are labels after nouns: topic label, spotlight label, object label, destination label, location label.",
    textbookTrap:
      "Trying to translate を as a word makes it feel optional. It is not a word to translate; it is the action-target label.",
    courseApplication:
      "Every early sentence should display noun + particle as a single chunk so learners stop separating the label from the noun.",
    drills: [
      "Mark 私は as topic, 水を as object, 学校に as destination.",
      "Ask what action the verb creates, then find the noun receiving that action.",
      "Rewrite one English SVO sentence as Japanese chunks ending in the verb.",
    ],
    moduleId: "n5-particles-core",
  },
  {
    id: "dictionary-ha-topic-contrast",
    stage: "N5",
    title: "は sets the conversation frame",
    sourceType: "dictionary",
    sourceLabel: "Kotobank / 日本国語大辞典: は",
    sourceUrl: "https://kotobank.jp/word/%25E3%2581%25AF-597777",
    japaneseSourceIdea:
      "Dictionary treatment of は includes presenting the topic of a statement and presenting something contrastively.",
    englishSpeakerTranslation:
      "Think of は as putting a label on the conversation frame: 'as for this...' Sometimes it quietly contrasts with other possible topics.",
    textbookTrap:
      "は is not the Japanese word for 'is.' It can appear in sentences with verbs, adjectives, negatives, and contrasts.",
    courseApplication:
      "N5 examples should ask what frame は creates before asking for an English translation.",
    drills: [
      "Compare 私は行きます and 私が行きます as frame vs spotlight.",
      "Make one contrast sentence: コーヒーは飲みます。でも、お酒は飲みません.",
      "Find the unstated contrast after は in three short sentences.",
    ],
    moduleId: "n5-particles-core",
  },
  {
    id: "dictionary-no-relationship",
    stage: "N5",
    title: "の connects nouns more broadly than possession",
    sourceType: "dictionary",
    sourceLabel: "Kotobank / 日本国語大辞典: の",
    sourceUrl: "https://kotobank.jp/word/%E3%81%AE-596099",
    japaneseSourceIdea:
      "Dictionary entries treat の as a noun-linking particle that can show possession, affiliation, attribute, apposition, and other relationships.",
    englishSpeakerTranslation:
      "Do not lock の to apostrophe-s. It is closer to 'noun A connected to noun B,' and the exact relationship comes from context.",
    textbookTrap:
      "Translating every の as 'of' creates stiff English and hides the Japanese logic.",
    courseApplication:
      "N5/N4 noun phrases should be trained as relationship puzzles: owner, place, material, category, organization, apposition.",
    drills: [
      "Label 私の本, 日本の車, 木の机, 医者の田中さん by relationship type.",
      "Turn three English noun phrases into の phrases without translating word-for-word.",
      "Read a の chain from the final noun backward.",
    ],
    moduleId: "n5-particles-core",
  },
  {
    id: "joyo-kanji-gradualism",
    stage: "N4",
    title: "Kanji should be phased like native literacy",
    sourceType: "official-guidance",
    sourceLabel: "Agency for Cultural Affairs: Joyo kanji and grade allocation",
    sourceUrl: "https://www.bunka.go.jp/seisaku/kokugo_nihongo/kokugo_shisaku/joyokanjihyo_sakuin/",
    japaneseSourceIdea:
      "Official kanji resources connect characters to readings, examples, forms, and elementary grade allocation rather than treating kanji as isolated English meanings.",
    englishSpeakerTranslation:
      "Learn kanji as word families and readings in useful order. A single kanji is not a vocabulary word; it is a spelling component that appears inside words.",
    textbookTrap:
      "Memorizing one English keyword per kanji feels productive but does not teach when to read 生 as せい, しょう, い, or なま.",
    courseApplication:
      "N5 keeps furigana and romaji support, N4 fades romaji, and later stages require reading words in sentence context before isolated kanji recall.",
    drills: [
      "Learn one kanji through three words, not one keyword.",
      "Say the full word aloud before naming the kanji meaning.",
      "Group readings by word family: 学生, 学校, 学ぶ.",
    ],
    moduleId: "n4-casual-thoughts",
  },
  {
    id: "joyo-form-tolerance",
    stage: "BRIDGE",
    title: "Do not panic when kanji forms look slightly different",
    sourceType: "official-guidance",
    sourceLabel: "Agency for Cultural Affairs: character form guidance",
    sourceUrl: "https://www.bunka.go.jp/seisaku/kokugo_nihongo/kokugo_shisaku/joyokanjihyo_sakuin/",
    japaneseSourceIdea:
      "The official character-form guidance distinguishes printed forms, handwritten forms, example fonts, and acceptable variation.",
    englishSpeakerTranslation:
      "A font difference is not always a new kanji. Train recognition across textbook, phone, sign, handwritten, and business-document shapes.",
    textbookTrap:
      "Beginners often assume every visual difference means a new character and waste energy relearning the same kanji.",
    courseApplication:
      "Reading practice should occasionally show the same word in clean UI text, textbook-like type, and handwritten-style notes.",
    drills: [
      "Identify the same kanji in two fonts before looking up a new word.",
      "Write the core components first, then compare stroke details.",
      "Read the word around the kanji to confirm identity by context.",
    ],
    moduleId: "bridge-reading-connectors",
  },
  {
    id: "aichi-long-sentence-revision",
    stage: "N3",
    title: "Split long sentences before translating them",
    sourceType: "elementary-guide",
    sourceLabel: "Aichi elementary 国語 lesson ideas",
    sourceUrl: "https://www.pref.aichi.jp/uploaded/attachment/408710.pdf",
    japaneseSourceIdea:
      "Elementary writing guidance has students separate long sentences into meaningful units and check subject-predicate and modifier relationships.",
    englishSpeakerTranslation:
      "When a Japanese sentence gets long, do not translate left to right. Divide it into idea blocks, locate the predicate in each block, then reconnect the logic.",
    textbookTrap:
      "English speakers often keep stacking partial translations until the sentence collapses. Japanese reading needs block parsing.",
    courseApplication:
      "N3/N2 reading drills should include sentence surgery: split, label, reconnect, then summarize.",
    drills: [
      "Mark every connector: けれど, ので, ために, ものの, 一方で.",
      "Split one long sentence into two clean English ideas before translating.",
      "Write a one-line Japanese summary after parsing the blocks.",
    ],
    moduleId: "n3-hazu-wake-beki",
  },
  {
    id: "keigo-five-functions",
    stage: "BJT_400",
    title: "Keigo is a direction system, not decoration",
    sourceType: "official-guidance",
    sourceLabel: "Agency for Cultural Affairs: Keigo no Shishin",
    sourceUrl: "https://www.bunka.go.jp/seisaku/bunkashingikai/sokai/sokai_6/42/pdf/shiryo_2.pdf",
    japaneseSourceIdea:
      "The Agency for Cultural Affairs guidance explains keigo through five functional types: respectful, humble I, humble II/courteous, polite, and beautifying language.",
    englishSpeakerTranslation:
      "Before choosing a keigo form, decide whose action it is, who should be raised, whether your side should be lowered, and whether you only need polite sentence endings.",
    textbookTrap:
      "Many learners memorize お/ご plus verb patterns but forget the direction of respect, which creates customer-service mistakes.",
    courseApplication:
      "BJT drills should force a decision tree before production: customer action, my company action, neutral report, or polished noun.",
    drills: [
      "Classify each verb: customer does it, I do it for customer, I report it politely.",
      "Convert 見ます into ご覧になります, 拝見します, and 見ます depending on direction.",
      "Write one apology that uses 丁寧語 only, then one that needs 謙譲語.",
    ],
    moduleId: "bjt-keigo-foundation",
  },
];

export const canDoMissions: CanDoMission[] = [
  {
    id: "cando-n5-self-intro",
    stage: "N5",
    title: "Introduce yourself without sounding like a worksheet",
    situation: "You meet a Japanese coworker for the first time.",
    canDo: "Give your name, country, study goal, and one interest in simple polite Japanese.",
    preparation: ["Choose one topic marked by は.", "Use です/ます.", "Keep sentences short."],
    phrases: [
      { japanese: "アメリカから来ました。", reading: "あめりか から きました。", english: "I came from America.", note: "から marks origin." },
      { japanese: "日本語を勉強しています。", reading: "にほんご を べんきょうしています。", english: "I am studying Japanese.", note: "を marks what you study." },
      { japanese: "よろしくお願いします。", reading: "よろしく おねがいします。", english: "Nice to meet you.", note: "Safe closing phrase." },
    ],
    mission: "Write and say a four-sentence self-introduction. Do not use romaji.",
    moduleId: "n5-sentence-order",
  },
  {
    id: "cando-slang-register",
    stage: "SLANG_KANSAI",
    title: "Recognize casual speech and answer safely",
    situation: "A friend says something casual, but you need to answer a teacher politely.",
    canDo: "Understand the casual meaning and convert it to standard polite Japanese.",
    preparation: ["Identify slang intensity.", "Decide whether the setting allows slang.", "Rewrite with とても or 非常に."],
    phrases: [
      { japanese: "めっちゃいい。", reading: "めっちゃ いい。", english: "It is super good.", note: "Friend-level casual." },
      { japanese: "とてもいいです。", reading: "とても いいです。", english: "It is very good.", note: "Safer standard form." },
      { japanese: "あかん。", reading: "あかん。", english: "No good / cannot.", note: "Kansai casual; recognize before using." },
    ],
    mission: "Rewrite three casual lines into teacher-safe Japanese.",
    moduleId: "slang-casual-survival",
  },
  {
    id: "cando-n4-explain-delay",
    stage: "N4",
    title: "Explain a delay politely",
    situation: "You are late to an online meeting.",
    canDo: "Give a reason, apologize, and say what you will do next.",
    preparation: ["Use ので for softer cause.", "Add すみません.", "End with next action."],
    phrases: [
      { japanese: "電車が遅れたので、少し遅れます。", reading: "でんしゃ が おくれた ので、すこし おくれます。", english: "The train is delayed, so I will be a little late.", note: "ので softens the reason." },
      { japanese: "すみません。すぐ入ります。", reading: "すみません。すぐ はいります。", english: "Sorry. I will join right away.", note: "Short and useful." },
    ],
    mission: "Write one polite delay message with reason and next action.",
    moduleId: "n4-karanode-kedo",
  },
  {
    id: "cando-n3-goal",
    stage: "N3",
    title: "Explain a study goal clearly",
    situation: "A tutor asks why you are studying Japanese.",
    canDo: "Choose ために or ように correctly and explain the goal.",
    preparation: ["Use ために for intentional goals.", "Use ように for abilities/states.", "Add one concrete action."],
    phrases: [
      { japanese: "日本で働くために勉強しています。", reading: "にほん で はたらく ために べんきょうしています。", english: "I study to work in Japan.", note: "Intentional goal." },
      { japanese: "会議で話せるように練習しています。", reading: "かいぎ で はなせる ように れんしゅうしています。", english: "I practice so I can speak in meetings.", note: "Ability state." },
    ],
    mission: "Write two goal sentences: one with ために, one with ように.",
    moduleId: "n3-tameni-youni",
  },
  {
    id: "cando-n2-report",
    stage: "N2",
    title: "Write a compact report observation",
    situation: "You need to summarize a trend in a work report.",
    canDo: "State basis, change, and implication in formal Japanese.",
    preparation: ["Start with data basis.", "Use に伴って for linked change.", "End with recommendation."],
    phrases: [
      { japanese: "データに基づいて判断します。", reading: "でーた に もとづいて はんだんします。", english: "We will decide based on the data.", note: "Evidence basis." },
      { japanese: "売上の増加に伴って、在庫も必要になります。", reading: "うりあげ の ぞうか に ともなって、ざいこ も ひつよう に なります。", english: "As sales increase, inventory also becomes necessary.", note: "Linked business change." },
    ],
    mission: "Write a three-sentence report: basis, trend, action.",
    moduleId: "n2-formal-grammar-frame",
  },
  {
    id: "cando-bjt-customer",
    stage: "BJT_400",
    title: "Handle a customer problem",
    situation: "A customer asks about a delay.",
    canDo: "Respond with apology, check action, deadline, and humble contact phrase.",
    preparation: ["Do not blame another company first.", "Use 申し訳ございません.", "Promise a concrete next step."],
    phrases: [
      { japanese: "申し訳ございません。", reading: "もうしわけございません。", english: "I sincerely apologize.", note: "Customer-safe apology." },
      { japanese: "確認のうえ、本日中にご連絡いたします。", reading: "かくにん の うえ、ほんじつちゅう に ごれんらくいたします。", english: "After checking, I will contact you today.", note: "Action plus deadline." },
    ],
    mission: "Write a customer response that includes apology, action, and deadline.",
    moduleId: "bjt-business-response",
  },
];

export const pronunciationClinicCards: PronunciationClinicCard[] = [
  {
    id: "pron-mora",
    stage: "N5",
    title: "Mora timing",
    problem: "Japanese timing is counted in mora, not English syllables.",
    americanHabit: "Stretching stressed syllables and shrinking unstressed ones.",
    correction: "Give each mora a steady beat before trying to sound fast.",
    practiceLine: "私は毎朝日本語を勉強します。",
    reading: "わたし は まいあさ にほんご を べんきょうします。",
    drillSteps: ["Clap every mora.", "Say it at half speed.", "Keep volume even.", "Only then increase speed."],
    moduleId: "n5-kana-sound-map",
  },
  {
    id: "pron-long-vowels",
    stage: "N5",
    title: "Long vowels",
    problem: "Long vowels change word identity and must take time.",
    americanHabit: "Treating おばさん and おばあさん as basically the same length.",
    correction: "Hold the long vowel for one extra mora.",
    practiceLine: "おばあさんはコーヒーを飲みます。",
    reading: "おばあさん は こーひー を のみます。",
    drillSteps: ["Mark long vowels.", "Tap one beat per mora.", "Hold おばあ and コーヒー long enough.", "Record once."],
    moduleId: "n5-kana-sound-map",
  },
  {
    id: "pron-small-tsu",
    stage: "N5",
    title: "Small っ",
    problem: "Small っ is a silent held stop with its own timing.",
    americanHabit: "Adding a little vowel, like kit-te becoming ki-tu-te.",
    correction: "Close the mouth and hold silence before the next consonant.",
    practiceLine: "切手を買いました。",
    reading: "きって を かいました。",
    drillSteps: ["Say き.", "Hold silence.", "Release into て.", "Repeat without inserting a vowel."],
    moduleId: "n5-kana-sound-map",
  },
  {
    id: "pron-n",
    stage: "N4",
    title: "ん timing",
    problem: "ん counts as time and changes shape before different sounds.",
    americanHabit: "Rushing ん as if it is just an English final n.",
    correction: "Give ん one beat and let the mouth prepare for the next sound.",
    practiceLine: "日本語の文を練習します。",
    reading: "にほんご の ぶん を れんしゅうします。",
    drillSteps: ["Tap に-ほ-ん-go.", "Hold ん before ご.", "Tap ぶ-ん.", "Keep ん audible but not overdone."],
    moduleId: "n4-casual-thoughts",
  },
  {
    id: "pron-business-rhythm",
    stage: "BJT_400",
    title: "Business phrase rhythm",
    problem: "Formal Japanese sounds unnatural when rushed or over-stressed.",
    americanHabit: "Punching apology words with English emotional stress.",
    correction: "Make the apology clear, then keep the next action steady and calm.",
    practiceLine: "申し訳ございません。確認のうえ、明日ご連絡いたします。",
    reading: "もうしわけございません。かくにん の うえ、あした ごれんらくいたします。",
    drillSteps: ["Shadow apology alone.", "Shadow next action alone.", "Combine with a pause.", "End low and steady."],
    moduleId: "bjt-business-response",
  },
];

export const immersionAssignments: ImmersionAssignment[] = [
  {
    id: "immersion-n5-room",
    stage: "N5",
    title: "Label your room in Japanese",
    sourceType: "Real life environment",
    whyItWorks: "Physical labels make vocabulary visible and force particle sentences from your real world.",
    tasks: ["Label 10 objects.", "Say Xはここです for each.", "Make five を sentences with things you use."],
    proofOfWork: "Write five true sentences about your room.",
    moduleId: "n5-particles-core",
  },
  {
    id: "immersion-slang-media",
    stage: "SLANG_KANSAI",
    title: "Casual line spotting",
    sourceType: "Drama, YouTube, anime, or casual interview clip",
    whyItWorks: "Casual Japanese is easier to recognize when you label it instead of copying it blindly.",
    tasks: ["Find three casual endings.", "Rewrite them in polite standard Japanese.", "Mark whether you would say them to a teacher."],
    proofOfWork: "Create a three-row casual to polite table.",
    moduleId: "slang-casual-survival",
  },
  {
    id: "immersion-news-easy",
    stage: "BRIDGE",
    title: "Easy news connector scan",
    sourceType: "Simplified Japanese news",
    whyItWorks: "News-style text bridges textbook sentences and real reading while still being manageable.",
    tasks: ["Predict from the headline.", "Find dates, places, and people.", "Circle connectors.", "Summarize in two simple sentences."],
    proofOfWork: "Write a two-sentence Japanese summary plus five new words.",
    moduleId: "bridge-reading-connectors",
  },
  {
    id: "immersion-n3-listening",
    stage: "N3",
    title: "One-minute gist listening",
    sourceType: "Short native clip or learner podcast",
    whyItWorks: "N3 listening requires gist and constraints, not perfect word capture.",
    tasks: ["Listen once for topic.", "Listen again for problem.", "Listen a third time for decision.", "Write what you know, not every word."],
    proofOfWork: "Write topic, problem, decision, and two phrases you heard.",
    moduleId: "bridge-listening-gist",
  },
  {
    id: "immersion-bjt-meeting",
    stage: "BJT_400",
    title: "Business meeting response extraction",
    sourceType: "Business video, meeting script, or formal interview",
    whyItWorks: "BJT rewards response patterns: acknowledging, clarifying, proposing, and committing.",
    tasks: ["Find one apology.", "Find one proposal.", "Find one deadline phrase.", "Rewrite as a customer response."],
    proofOfWork: "Write a four-line response using apology, confirmation, action, deadline.",
    moduleId: "bjt-business-response",
  },
];

export const examBlueprints: ExamBlueprint[] = [
  {
    id: "exam-n5-n4",
    stage: "N5",
    title: "JLPT N5/N4 foundation blueprint",
    sourceLabel: "Official JLPT sample questions",
    sourceUrl: "https://www.jlpt.jp/e/samples/sampleindex.html",
    sections: ["Vocabulary", "Grammar and reading", "Listening"],
    trainThis: [
      "Kana speed and basic kanji recognition.",
      "Particle choice from sentence role.",
      "Short listening for who, where, when, and action.",
    ],
    avoidThis: [
      "Memorizing English translations of particles.",
      "Reading every sentence as English word order.",
      "Ignoring furigana until kanji feels scary.",
    ],
    moduleIds: ["n5-kana-sound-map", "n5-sentence-order", "n5-particles-core"],
  },
  {
    id: "exam-n3",
    stage: "N3",
    title: "JLPT N3 bridge blueprint",
    sourceLabel: "Official JLPT level summary",
    sourceUrl: "https://www.jlpt.jp/e/about/levelsummary.html",
    sections: ["Vocabulary", "Grammar and reading", "Listening"],
    trainThis: [
      "Longer sentence parsing with omitted subjects.",
      "Grammar contrasts under mixed conditions.",
      "Listening for constraint and speaker intent.",
    ],
    avoidThis: [
      "Only doing isolated grammar cards.",
      "Waiting until every word is known before reading.",
      "Treating listening as transcript memorization.",
    ],
    moduleIds: ["bridge-reading-connectors", "bridge-listening-gist", "n3-tameni-youni"],
  },
  {
    id: "exam-n2",
    stage: "N2",
    title: "JLPT N2 formal reading blueprint",
    sourceLabel: "Official JLPT sample questions",
    sourceUrl: "https://www.jlpt.jp/e/samples/sampleindex.html",
    sections: ["Language knowledge", "Reading", "Listening"],
    trainThis: [
      "Formal connectors and written grammar.",
      "Author claim, contrast, and conclusion.",
      "Fast elimination of distractors from logic.",
    ],
    avoidThis: [
      "Expecting every N2 grammar item to have a clean English equivalent.",
      "Studying kanji without compounds.",
      "Reading without identifying the author's direction.",
    ],
    moduleIds: ["n2-formal-grammar-frame", "n2-contrast-obligation"],
  },
  {
    id: "exam-bjt",
    stage: "BJT_400",
    title: "BJT 400+ workplace blueprint",
    sourceLabel: "Official BJT sample questions and features",
    sourceUrl: "https://www.kanken.or.jp/bjt/english/sample/sample01.html",
    sections: ["Listening", "Listening and reading", "Reading"],
    trainThis: [
      "Parallel processing of chart, speech, relationship, and task.",
      "Business-safe response frames.",
      "Keigo direction and customer-facing next actions.",
    ],
    avoidThis: [
      "Studying keigo as a verb table only.",
      "Answering charts with descriptions but no action.",
      "Using direct refusals when a cushion and alternative are required.",
    ],
    moduleIds: ["bjt-keigo-foundation", "bjt-chart-interpretation", "bjt-business-response"],
  },
];

export const errorPatterns: ErrorPattern[] = [
  {
    id: "error-word-order-transfer",
    stage: "N5",
    title: "English word-order transfer",
    symptom: "The learner builds Japanese by translating English subject, verb, object order directly.",
    whyAmericansDoIt:
      "English puts grammar into position. Japanese puts grammar into particles and sentence endings, so position is more flexible than Americans expect.",
    diagnosisQuestions: [
      "Did you decide the particle before deciding the English word order?",
      "Can you identify the action and the thing receiving the action?",
      "Can you remove 私 and still understand the sentence?",
    ],
    repairRoutine: [
      "Mark topic first.",
      "Mark object/action target second.",
      "Put the action at the end.",
      "Read the particles aloud before translating.",
    ],
    exampleWrong: "私は飲みますコーヒー。",
    exampleRight: "私はコーヒーを飲みます。",
    moduleId: "n5-sentence-order",
  },
  {
    id: "error-wa-ga",
    stage: "N5",
    title: "Treating は and が as interchangeable subjects",
    symptom: "The learner chooses は or が by feel, or treats both as Japanese versions of English is.",
    whyAmericansDoIt:
      "English does not grammatically separate conversation frame from subject spotlight, so both particles look like extra labels.",
    diagnosisQuestions: [
      "Is the sentence setting the topic or identifying the one?",
      "Was the question who/what?",
      "Is the noun already known in the conversation?",
    ],
    repairRoutine: [
      "Use は to set the frame.",
      "Use が to answer who/what or spotlight a subject.",
      "Create two English paraphrases: as for X vs X is the one.",
    ],
    exampleWrong: "誰は来ますか。",
    exampleRight: "誰が来ますか。",
    moduleId: "n5-particles-core",
  },
  {
    id: "error-ni-de",
    stage: "N5",
    title: "Using に and で from English at/in",
    symptom: "The learner swaps に and で because both can translate as at or in.",
    whyAmericansDoIt:
      "English prepositions merge place, destination, time, and action scene. Japanese separates those jobs.",
    diagnosisQuestions: [
      "Is something existing there?",
      "Is something moving there?",
      "Is an action happening there?",
    ],
    repairRoutine: [
      "Use に for existence, destination, or time point.",
      "Use で for action scene or means.",
      "Say pin for に and stage for で.",
    ],
    exampleWrong: "図書館に本を読みます。",
    exampleRight: "図書館で本を読みます。",
    moduleId: "n5-sentence-order",
  },
  {
    id: "error-casual-leak",
    stage: "SLANG_KANSAI",
    title: "Casual language leaking into formal output",
    symptom: "The learner uses めっちゃ, やばい, あかん, or casual endings with teachers, coworkers, or customers.",
    whyAmericansDoIt:
      "Memorable casual words are easy to copy from media, but English learners often underestimate register cost in Japanese.",
    diagnosisQuestions: [
      "Who is higher status here?",
      "Is this a public, teacher, workplace, or customer setting?",
      "Could a neutral standard phrase say the same thing?",
    ],
    repairRoutine: [
      "Recognize the casual meaning.",
      "Replace the intensity word with とても or 非常に.",
      "Use です/ます or business-safe phrasing.",
    ],
    exampleWrong: "この説明めっちゃやばいです。",
    exampleRight: "この説明はとても分かりやすいです。",
    moduleId: "slang-casual-survival",
  },
  {
    id: "error-plain-before-think",
    stage: "N4",
    title: "Using polite form before と思います",
    symptom: "The learner says 降りますと思います instead of 降ると思います.",
    whyAmericansDoIt:
      "Americans learn polite endings early and over-apply ます before embedded thoughts.",
    diagnosisQuestions: [
      "Is the verb inside the thought quote?",
      "Would a Japanese dictionary form fit before と?",
      "Is と思います the only polite ending needed?",
    ],
    repairRoutine: [
      "Put the thought in plain form.",
      "Attach と.",
      "Make 思います polite at the end.",
    ],
    exampleWrong: "明日は雨が降りますと思います。",
    exampleRight: "明日は雨が降ると思います。",
    moduleId: "n4-casual-thoughts",
  },
  {
    id: "error-cause-tone",
    stage: "N4",
    title: "Blunt cause explanations",
    symptom: "The learner uses direct から explanations in situations that need a softer cause.",
    whyAmericansDoIt:
      "English because can be direct without sounding childish, but Japanese business and teacher contexts often need softer framing.",
    diagnosisQuestions: [
      "Is this a refusal or apology?",
      "Could the reason sound like an excuse?",
      "Would ので sound more considerate?",
    ],
    repairRoutine: [
      "Use ので for softened cause.",
      "Add apology or cushion.",
      "End with next action.",
    ],
    exampleWrong: "忙しいから、できません。",
    exampleRight: "別の予定がありますので、対応が難しいです。",
    moduleId: "n4-karanode-kedo",
  },
  {
    id: "error-purpose-ability",
    stage: "N3",
    title: "Using ために with ability states",
    symptom: "The learner says 読めるために when ように is needed.",
    whyAmericansDoIt:
      "English in order to and so that overlap, but Japanese separates controlled action goals from desired states.",
    diagnosisQuestions: [
      "Is the goal a controllable action?",
      "Is the goal an ability or state becoming true?",
      "Does the verb have potential form?",
    ],
    repairRoutine: [
      "Use ために for intentional action goals.",
      "Use ように for ability, state, or condition.",
      "Check potential verbs first.",
    ],
    exampleWrong: "漢字が読めるために練習します。",
    exampleRight: "漢字が読めるように練習します。",
    moduleId: "n3-tameni-youni",
  },
  {
    id: "error-keigo-direction",
    stage: "BJT_400",
    title: "Keigo direction error",
    symptom: "The learner humbles the customer or raises their own side.",
    whyAmericansDoIt:
      "English politeness does not encode social direction into the verb, so learners memorize forms without tracking who moves up or down.",
    diagnosisQuestions: [
      "Whose action is it?",
      "Does the action belong to the customer/boss or to your side?",
      "Are you raising them or lowering yourself?",
    ],
    repairRoutine: [
      "Label actor first.",
      "Use 尊敬語 for their action.",
      "Use 謙譲語 for your action toward them.",
    ],
    exampleWrong: "お客様が拝見します。",
    exampleRight: "お客様がご覧になります。",
    moduleId: "bjt-keigo-foundation",
  },
  {
    id: "error-no-next-action",
    stage: "BJT_400",
    title: "Business answer with no next action",
    symptom: "The learner apologizes or explains but does not say what happens next.",
    whyAmericansDoIt:
      "School Japanese rewards correct sentences. BJT rewards useful workplace communication.",
    diagnosisQuestions: [
      "Did you apologize when needed?",
      "Did you say what you will check or do?",
      "Did you give a timing promise?",
    ],
    repairRoutine: [
      "Apology.",
      "Confirmation/action.",
      "Deadline.",
      "Humble contact phrase.",
    ],
    exampleWrong: "申し訳ございません。分かりません。",
    exampleRight: "申し訳ございません。確認のうえ、本日中にご連絡いたします。",
    moduleId: "bjt-business-response",
  },
];

export const sentenceSurgeryExercises: SentenceSurgeryExercise[] = [
  {
    id: "surgery-n5-word-order",
    stage: "N5",
    title: "Repair English word order",
    flawedJapanese: "私は飲みますコーヒー。",
    reading: "わたし は のみます こーひー。",
    intendedMeaning: "I drink coffee.",
    errorTags: ["word-order", "を", "verb-final"],
    requiredFixes: ["コーヒーを", "飲みます"],
    correctedJapanese: "私はコーヒーを飲みます。",
    explanation: "The object comes before the verb and takes を. The action stays at the end.",
    moduleId: "n5-sentence-order",
  },
  {
    id: "surgery-n5-location",
    stage: "N5",
    title: "Repair location particle",
    flawedJapanese: "図書館に本を読みます。",
    reading: "としょかん に ほん を よみます。",
    intendedMeaning: "I read a book at the library.",
    errorTags: ["に-vs-で", "action-scene"],
    requiredFixes: ["図書館で", "本を", "読みます"],
    correctedJapanese: "図書館で本を読みます。",
    explanation: "Reading is the action happening at the library, so で marks the action scene.",
    moduleId: "n5-sentence-order",
  },
  {
    id: "surgery-slang-formal",
    stage: "SLANG_KANSAI",
    title: "Repair register leak",
    flawedJapanese: "先生、この説明めっちゃやばいです。",
    reading: "せんせい、この せつめい めっちゃ やばいです。",
    intendedMeaning: "Teacher, this explanation is very easy to understand.",
    errorTags: ["register", "slang", "teacher-safe"],
    requiredFixes: ["先生", "この説明は", "とても", "分かりやすいです"],
    correctedJapanese: "先生、この説明はとても分かりやすいです。",
    explanation: "Keep the positive meaning, but replace slang with precise polite Japanese.",
    moduleId: "slang-casual-survival",
  },
  {
    id: "surgery-n4-thought",
    stage: "N4",
    title: "Repair embedded polite form",
    flawedJapanese: "明日は雨が降りますと思います。",
    reading: "あした は あめ が ふります と おもいます。",
    intendedMeaning: "I think it will rain tomorrow.",
    errorTags: ["plain-form", "と思う"],
    requiredFixes: ["雨が降る", "と思います"],
    correctedJapanese: "明日は雨が降ると思います。",
    explanation: "Use plain form before と. 思います carries the polite ending.",
    moduleId: "n4-casual-thoughts",
  },
  {
    id: "surgery-n3-purpose",
    stage: "N3",
    title: "Repair purpose with ability",
    flawedJapanese: "漢字が読めるために練習しています。",
    reading: "かんじ が よめる ために れんしゅうしています。",
    intendedMeaning: "I practice so that I can read kanji.",
    errorTags: ["ために-vs-ように", "potential"],
    requiredFixes: ["漢字が読めるように", "練習しています"],
    correctedJapanese: "漢字が読めるように練習しています。",
    explanation: "読める is an ability state. Use ように when the goal is a state becoming true.",
    moduleId: "n3-tameni-youni",
  },
  {
    id: "surgery-bjt-customer",
    stage: "BJT_400",
    title: "Repair customer response",
    flawedJapanese: "分かりません。配送会社の問題です。",
    reading: "わかりません。はいそうがいしゃ の もんだいです。",
    intendedMeaning: "I am sorry. I will check the delivery status and contact you today.",
    errorTags: ["business-response", "apology", "next-action"],
    requiredFixes: ["申し訳ございません", "確認", "本日中", "ご連絡いたします"],
    correctedJapanese: "申し訳ございません。配送状況を確認のうえ、本日中にご連絡いたします。",
    explanation: "BJT-safe response needs apology, action, and timing. Do not lead by blaming another party.",
    moduleId: "bjt-business-response",
  },
];

export const masteryRubrics: MasteryRubric[] = [
  {
    id: "rubric-n5",
    stage: "N5",
    title: "N5 foundation mastery",
    canAdvanceWhen: [
      "Kana recognition is automatic enough that romaji is unnecessary.",
      "You can build basic は/が/を/の/に/で sentences without guessing.",
      "You can write a short self-introduction and daily routine.",
    ],
    warningSigns: [
      "You translate は as is.",
      "You place verbs in English order.",
      "You avoid reading because kanji feels unapproachable even with furigana.",
    ],
    proofTasks: [
      "Write 20 true daily-life sentences.",
      "Pass N5 module mock test at 80 percent.",
      "Shadow five short lines with clear mora timing.",
    ],
    moduleIds: ["n5-kana-sound-map", "n5-sentence-order", "n5-particles-core"],
  },
  {
    id: "rubric-slang",
    stage: "SLANG_KANSAI",
    title: "Slang and Kansai recognition mastery",
    canAdvanceWhen: [
      "You can recognize common casual phrases without copying them into formal output.",
      "You can convert めっちゃ, やばい, あかん, and へん into standard Japanese.",
      "You can label whether a phrase is friend-safe, teacher-safe, or customer-safe.",
    ],
    warningSigns: [
      "You use slang because it sounds native without checking context.",
      "You think dialect should be used just because you understand it.",
      "You cannot rewrite casual speech into polite standard Japanese.",
    ],
    proofTasks: [
      "Rewrite 10 casual lines into polite Japanese.",
      "Identify five Kansai forms and their standard equivalents.",
      "Pass the slang/Kansai mock test at 80 percent.",
    ],
    moduleIds: ["slang-casual-survival", "kansai-ben-foundation"],
  },
  {
    id: "rubric-n4",
    stage: "N4",
    title: "N4 control mastery",
    canAdvanceWhen: [
      "You can use plain form inside thoughts and explanations.",
      "You can choose から/ので and けど/が by tone.",
      "You can express ability, receiving help, plans, and reasons.",
    ],
    warningSigns: [
      "You attach ます before と思います.",
      "Every reason uses から even in formal contexts.",
      "You can recognize grammar but cannot produce it.",
    ],
    proofTasks: [
      "Write three opinions, three reasons, and three polite delay messages.",
      "Complete one free-response N4 pack.",
      "Pass N4 mock test at 80 percent.",
    ],
    moduleIds: ["n4-casual-thoughts", "n4-karanode-kedo", "n4-potential-giving-receiving"],
  },
  {
    id: "rubric-n3",
    stage: "N3",
    title: "N3 real-Japanese mastery",
    canAdvanceWhen: [
      "You can read paragraph logic through connectors and omitted subjects.",
      "You can explain purpose, expectation, reason, passive, and causative contrasts.",
      "You can summarize short texts without translating every word.",
    ],
    warningSigns: [
      "You restart long sentences from the beginning repeatedly.",
      "You use ために for potential states.",
      "You understand grammar cards but fail mixed questions.",
    ],
    proofTasks: [
      "Summarize three short passages in Japanese.",
      "Correct five sentence-surgery items.",
      "Pass N3 mock test at 80 percent.",
    ],
    moduleIds: ["bridge-reading-connectors", "n3-tameni-youni", "n3-hazu-wake-beki"],
  },
  {
    id: "rubric-n2",
    stage: "N2",
    title: "N2 formal reading mastery",
    canAdvanceWhen: [
      "You can identify basis, contrast, scope, consequence, and obligation in formal text.",
      "You can turn data into compact report-style Japanese.",
      "You can read for author direction instead of sentence translation only.",
    ],
    warningSigns: [
      "You memorize N2 grammar translations but cannot choose between similar forms.",
      "You know kanji but not compounds.",
      "You miss contrast markers that reverse the author's point.",
    ],
    proofTasks: [
      "Write three report observations with N2 connectors.",
      "Pass N2 grammar contrast checks.",
      "Read one formal passage and state claim, contrast, conclusion.",
    ],
    moduleIds: ["n2-formal-grammar-frame", "n2-contrast-obligation"],
  },
  {
    id: "rubric-bjt",
    stage: "BJT_400",
    title: "BJT 400+ workplace mastery",
    canAdvanceWhen: [
      "You can respond to a customer issue with apology, action, and timing.",
      "You can interpret a chart as a business recommendation.",
      "You can choose 尊敬語 or 謙譲語 by actor direction.",
    ],
    warningSigns: [
      "You study keigo as vocabulary without social direction.",
      "You describe charts but do not propose action.",
      "You apologize without saying what happens next.",
    ],
    proofTasks: [
      "Complete five BJT scenario simulations.",
      "Write three customer-safe responses.",
      "Pass BJT mock test at 80 percent.",
    ],
    moduleIds: ["bjt-keigo-foundation", "bjt-chart-interpretation", "bjt-business-response"],
  },
];

export const stageMaterialPacks: StageMaterialPack[] = [
  {
    id: "materials-n5",
    stage: "N5",
    title: "N5 material pack: sentence instincts and survival output",
    learnerPromise:
      "By the end of this level, Japanese sentences should stop feeling backwards. You should see particles as role labels, hear mora timing, and produce simple true sentences without romaji.",
    grammarGoals: [
      "Kana sound map, long vowels, small っ, ん, and no-romaji reading.",
      "Topic-comment order: topic, time/place/detail, object, action.",
      "Particles は, が, を, の, に, で, へ, と, も, か.",
      "です/ます, present/past, negative, question endings.",
      "これ/それ/あれ, ここ/そこ/あそこ, counters, time expressions.",
      "い-adjectives and な-adjectives in present, past, and negative.",
      "て-form for requests, linking actions, permission, and prohibition.",
      "ある/いる, 好き, 欲しい, たい, basic comparison and frequency.",
    ],
    vocabularyDomains: [
      {
        title: "Daily self and routine",
        words: [
          { japanese: "毎朝", reading: "まいあさ", english: "every morning", useItFor: "routine sentences with time adverbs" },
          { japanese: "勉強します", reading: "べんきょうします", english: "study", useItFor: "を object frames" },
          { japanese: "会社", reading: "かいしゃ", english: "company", useItFor: "destination and location practice" },
          { japanese: "家", reading: "いえ", english: "home", useItFor: "existence and movement sentences" },
        ],
      },
      {
        title: "Objects that force particles",
        words: [
          { japanese: "水", reading: "みず", english: "water", useItFor: "を with drinking" },
          { japanese: "本", reading: "ほん", english: "book", useItFor: "読む and の possession" },
          { japanese: "映画", reading: "えいが", english: "movie", useItFor: "見る object practice" },
          { japanese: "切手", reading: "きって", english: "stamp", useItFor: "small っ pronunciation and 買う" },
        ],
      },
    ],
    kanjiFocus: {
      title: "First useful kanji",
      items: [
        { kanji: "日", reading: "にち / ひ", meaning: "day, sun", warning: "In 日本 it reads に." },
        { kanji: "本", reading: "ほん", meaning: "book, origin", warning: "Book and Japan both use 本." },
        { kanji: "人", reading: "ひと / じん / にん", meaning: "person", warning: "Reading changes by compound." },
        { kanji: "時", reading: "じ / とき", meaning: "time", warning: "Do not confuse with 持 hold." },
      ],
    },
    readingTasks: [
      "Read five two-line self-introductions and label は, を, に, で.",
      "Read a short schedule and answer when/where/action questions.",
      "Read one beginner paragraph with furigana and rewrite it as bullet facts.",
    ],
    listeningTasks: [
      "Shadow kana and mora drills before vocabulary audio.",
      "Listen for sentence endings: です, ます, ません, ました.",
      "Do one task-listening drill: identify person, place, object, action.",
    ],
    outputMissions: [
      "Write a four-sentence self-introduction.",
      "Write ten true routine sentences using at least five particles.",
      "Record yourself reading five N5 lines with clear mora timing.",
      "Build three sentence pairs that contrast は and が.",
    ],
    englishSpeakerWarnings: [
      "Do not translate は as is. It is the conversation frame.",
      "Do not put the verb in the English middle position.",
      "Do not skip particles because English would not say them.",
      "Do not use romaji as a crutch after kana is introduced.",
    ],
    weeklyProtocol: [
      "Day 1: kana and sound drill plus particles.",
      "Day 2: sentence order and object frames.",
      "Day 3: adjectives and simple descriptions.",
      "Day 4: verbs, tense, negative, and questions.",
      "Day 5: て-form and requests.",
      "Day 6: reading and listening mixed review.",
      "Day 7: mock test plus sentence-surgery fixes.",
    ],
    moduleIds: ["n5-kana-sound-map", "n5-sentence-order", "n5-particles-core", "n5-te-form-foundation"],
  },
  {
    id: "materials-slang-kansai",
    stage: "SLANG_KANSAI",
    title: "Slang and Kansai material pack: recognition with register discipline",
    learnerPromise:
      "You will understand common casual and Kansai-flavored speech without letting it contaminate polite JLPT or business output.",
    grammarGoals: [
      "Casual endings: だ, じゃない, てる, ちゃう, じゃん.",
      "Slang intensity: めっちゃ, やばい, マジ, すごく vs とても vs 非常に.",
      "Kansai basics: や, へん, ちゃう, あかん, ほんま.",
      "Register conversion: casual to polite, dialect to standard.",
      "Recognition-first rule: understand more casual Japanese than you actively use.",
    ],
    vocabularyDomains: [
      {
        title: "Casual recognition",
        words: [
          { japanese: "やばい", reading: "やばい", english: "wild, intense, great, bad", useItFor: "recognize context-dependent slang" },
          { japanese: "めっちゃ", reading: "めっちゃ", english: "super, really", useItFor: "casual intensity" },
          { japanese: "マジ", reading: "まじ", english: "seriously", useItFor: "casual reaction" },
          { japanese: "じゃん", reading: "じゃん", english: "isn't it, you know", useItFor: "casual confirmation" },
        ],
      },
      {
        title: "Kansai recognition",
        words: [
          { japanese: "ほんま", reading: "ほんま", english: "really", useItFor: "Kansai equivalent of 本当" },
          { japanese: "あかん", reading: "あかん", english: "not good, no", useItFor: "recognize refusal or prohibition" },
          { japanese: "分からへん", reading: "わからへん", english: "do not understand", useItFor: "へん negative mapping" },
          { japanese: "ちゃう", reading: "ちゃう", english: "different, wrong", useItFor: "違う mapping" },
        ],
      },
    ],
    kanjiFocus: {
      title: "Keep kanji light here",
      items: [
        { kanji: "本", reading: "ほん", meaning: "origin, true", warning: "ほんま is usually kana in casual writing." },
        { kanji: "違", reading: "ちが", meaning: "different", warning: "ちゃう maps to 違う, but do not write ちゃう in formal output." },
        { kanji: "分", reading: "わ", meaning: "understand, part", warning: "分からへん is dialect recognition, not JLPT output." },
      ],
    },
    readingTasks: [
      "Collect five casual lines and rewrite them in polite standard Japanese.",
      "Read a short casual dialogue and label friend-safe vs teacher-safe.",
      "Map five Kansai forms to standard Japanese equivalents.",
    ],
    listeningTasks: [
      "Listen for shortened ている to てる.",
      "Identify slang intensity without copying it.",
      "Shadow Kansai lines for recognition, then answer in standard Japanese.",
    ],
    outputMissions: [
      "Make a two-column slang to standard replacement table.",
      "Rewrite three friend-level compliments into teacher-safe Japanese.",
      "Write a warning note explaining when not to use やばい, めっちゃ, and あかん.",
    ],
    englishSpeakerWarnings: [
      "Native-like does not mean casual. Register matters more than sounding cool.",
      "Do not use dialect to impress people unless the context clearly invites it.",
      "Do not mix Kansai endings into JLPT or BJT answers.",
    ],
    weeklyProtocol: [
      "Day 1: slang recognition and safe replacements.",
      "Day 2: casual endings and polite rewrites.",
      "Day 3: Kansai negative and copula patterns.",
      "Day 4: friend vs teacher vs customer sorting.",
      "Day 5: media line extraction.",
      "Day 6: listening review.",
      "Day 7: mock test and sentence surgery.",
    ],
    moduleIds: ["slang-casual-survival", "kansai-ben-foundation"],
  },
  {
    id: "materials-n4",
    stage: "N4",
    title: "N4 material pack: control, reasons, opinions, and social direction",
    learnerPromise:
      "You will move from isolated sentences into controlled explanations: what you think, why something happened, what you can do, and who benefits.",
    grammarGoals: [
      "Plain form before と思う, と言う, and embedded clauses.",
      "から vs ので, けど vs が, たり, ことがある, つもり.",
      "Potential form and ability statements.",
      "Giving and receiving: あげる, くれる, もらう, てくれる, てもらう.",
      "そう appearance vs そう hearsay.",
      "Conditionals: と, ば, なら, たら as decision tools.",
      "ようになる and てしまう for change and completion/regret.",
    ],
    vocabularyDomains: [
      {
        title: "Reasons and schedules",
        words: [
          { japanese: "予定", reading: "よてい", english: "plan, schedule", useItFor: "explaining constraints" },
          { japanese: "遅れます", reading: "おくれます", english: "be late", useItFor: "delay messages" },
          { japanese: "必要", reading: "ひつよう", english: "necessary", useItFor: "reason and requirement statements" },
          { japanese: "都合", reading: "つごう", english: "circumstances, availability", useItFor: "polite scheduling" },
        ],
      },
      {
        title: "Ability and help",
        words: [
          { japanese: "手伝います", reading: "てつだいます", english: "help", useItFor: "social direction" },
          { japanese: "使えます", reading: "つかえます", english: "can use", useItFor: "potential form" },
          { japanese: "教えます", reading: "おしえます", english: "teach, tell", useItFor: "giving/receiving help" },
          { japanese: "借ります", reading: "かります", english: "borrow", useItFor: "requests and permission" },
        ],
      },
    ],
    kanjiFocus: {
      title: "Control and daily-life kanji",
      items: [
        { kanji: "使", reading: "つか", meaning: "use", warning: "Potential is 使える." },
        { kanji: "教", reading: "おし", meaning: "teach", warning: "Often appears in help/request contexts." },
        { kanji: "遅", reading: "おく / おそ", meaning: "late, slow", warning: "遅れる is be late; 遅い is slow/late." },
        { kanji: "必", reading: "ひつ", meaning: "certain, necessary", warning: "必要 is な-adjective behavior." },
      ],
    },
    readingTasks: [
      "Read a short message and identify reason, request, and next action.",
      "Underline every plain form before と思う or と言う.",
      "Read a two-person dialogue and label who gives or receives help.",
    ],
    listeningTasks: [
      "Listen for から/ので and predict whether the speaker will refuse, explain, or request.",
      "Identify whether the speaker can do something or receives help.",
      "Repeat one dialogue in polite and casual versions.",
    ],
    outputMissions: [
      "Write three opinions using と思います.",
      "Write three delay explanations with ので.",
      "Write four sentences using てくれる and てもらう.",
      "Explain one thing you became able to do using ようになる.",
    ],
    englishSpeakerWarnings: [
      "Do not put ます before と思います.",
      "Do not use から for every reason in polite messages.",
      "Do not treat あげる/くれる/もらう as simple give/get. Track social direction.",
    ],
    weeklyProtocol: [
      "Day 1: plain form and thoughts.",
      "Day 2: reasons and soft explanations.",
      "Day 3: potential form.",
      "Day 4: giving/receiving direction.",
      "Day 5: conditionals.",
      "Day 6: reading/listening mixed drills.",
      "Day 7: typed production and mock test.",
    ],
    moduleIds: ["n4-casual-thoughts", "n4-karanode-kedo", "n4-potential-giving-receiving"],
  },
  {
    id: "materials-bridge",
    stage: "BRIDGE",
    title: "Bridge material pack: textbook Japanese to real comprehension",
    learnerPromise:
      "You will stop waiting for perfect word knowledge and start reading/listening for structure, topic flow, constraints, and decisions.",
    grammarGoals: [
      "Connector logic: しかし, そのため, 例えば, つまり, 一方で.",
      "Omitted subject tracking.",
      "Paragraph topic chains and contrast turns.",
      "Listening for task, constraint, speaker relation, and decision.",
      "Compression: say the same meaning with fewer Japanese words.",
    ],
    vocabularyDomains: [
      {
        title: "Reading logic",
        words: [
          { japanese: "しかし", reading: "しかし", english: "however", useItFor: "contrast turn" },
          { japanese: "そのため", reading: "そのため", english: "therefore", useItFor: "result from prior sentence" },
          { japanese: "例えば", reading: "たとえば", english: "for example", useItFor: "example signal" },
          { japanese: "つまり", reading: "つまり", english: "in other words", useItFor: "summary/reframe" },
        ],
      },
      {
        title: "Listening decisions",
        words: [
          { japanese: "締切", reading: "しめきり", english: "deadline", useItFor: "constraint spotting" },
          { japanese: "変更", reading: "へんこう", english: "change", useItFor: "schedule shifts" },
          { japanese: "確認", reading: "かくにん", english: "check, confirm", useItFor: "next action" },
          { japanese: "連絡", reading: "れんらく", english: "contact", useItFor: "follow-up tasks" },
        ],
      },
    ],
    kanjiFocus: {
      title: "Connector and task kanji",
      items: [
        { kanji: "例", reading: "れい", meaning: "example", warning: "例えば starts an example, not the main claim." },
        { kanji: "変", reading: "へん", meaning: "change", warning: "変更 is noun/suru verb." },
        { kanji: "確", reading: "かく", meaning: "certain", warning: "確認 is check/confirm and later becomes BJT core." },
        { kanji: "絡", reading: "らく", meaning: "entangle/contact", warning: "連絡 is contact, not just connection." },
      ],
    },
    readingTasks: [
      "Read one paragraph and write claim, contrast, example, conclusion.",
      "Mark omitted subjects and infer who is doing each action.",
      "Summarize the passage in two simple Japanese sentences.",
    ],
    listeningTasks: [
      "Listen once for topic, once for problem, once for decision.",
      "Write only the constraint words first, then fill details.",
      "Replay and shadow one useful phrase.",
    ],
    outputMissions: [
      "Compress five English-like Japanese sentences into natural shorter versions.",
      "Write a two-sentence summary with しかし or そのため.",
      "Create a listening log: topic, constraint, decision, unknown words.",
    ],
    englishSpeakerWarnings: [
      "Do not stop reading because one word is unknown.",
      "Do not assume the subject repeats in every sentence.",
      "Do not translate connectors lazily. They control the argument.",
    ],
    weeklyProtocol: [
      "Day 1: connector map.",
      "Day 2: omitted subject tracking.",
      "Day 3: short passage summary.",
      "Day 4: listening gist.",
      "Day 5: compression drills.",
      "Day 6: mixed passage/listening review.",
      "Day 7: bridge mock test.",
    ],
    moduleIds: ["bridge-reading-connectors", "bridge-listening-gist"],
  },
  {
    id: "materials-n3",
    stage: "N3",
    title: "N3 material pack: real Japanese reasoning and sentence endurance",
    learnerPromise:
      "You will understand why speakers choose forms like ために, ように, はず, わけ, べき, passive, and causative instead of memorizing English glosses.",
    grammarGoals: [
      "ために vs ように for purpose and ability states.",
      "はず, わけ, べき for expectation, explanation, and obligation.",
      "ところ, ばかり, まま, ほど, くらい, ようだ, みたい, らしい.",
      "Passive, causative, and causative-passive as affectedness and control.",
      "によって, について, に関して, ても/でも for formal linkage.",
      "Reading longer sentences without restarting.",
    ],
    vocabularyDomains: [
      {
        title: "Reasoning words",
        words: [
          { japanese: "理由", reading: "りゆう", english: "reason", useItFor: "explaining わけ and cause" },
          { japanese: "目的", reading: "もくてき", english: "purpose", useItFor: "ために/ように decisions" },
          { japanese: "状況", reading: "じょうきょう", english: "situation", useItFor: "summaries and reports" },
          { japanese: "影響", reading: "えいきょう", english: "influence", useItFor: "cause/effect passages" },
        ],
      },
      {
        title: "Long-sentence verbs",
        words: [
          { japanese: "増えます", reading: "ふえます", english: "increase", useItFor: "trend sentences" },
          { japanese: "減ります", reading: "へります", english: "decrease", useItFor: "contrast and chart prep" },
          { japanese: "比べます", reading: "くらべます", english: "compare", useItFor: "ほど/くらい and reports" },
          { japanese: "選びます", reading: "えらびます", english: "choose", useItFor: "decision listening" },
        ],
      },
    ],
    kanjiFocus: {
      title: "N3 reasoning kanji",
      items: [
        { kanji: "由", reading: "ゆう", meaning: "reason", warning: "理由 is reason; 自由 is freedom." },
        { kanji: "的", reading: "てき", meaning: "target-like", warning: "目的 is purpose; 的 also makes adjective-like words." },
        { kanji: "況", reading: "きょう", meaning: "condition", warning: "状況 is situation, not just status." },
        { kanji: "響", reading: "きょう", meaning: "echo, influence", warning: "影響する takes に for the thing affected." },
      ],
    },
    readingTasks: [
      "Break long sentences at particles and clause endings.",
      "Find the main verb before translating details.",
      "Make a grammar contrast note for every N3 pattern in the passage.",
    ],
    listeningTasks: [
      "Listen for speaker stance: certainty, obligation, explanation.",
      "Track passive/causative actor and affected person.",
      "Shadow one long sentence in chunks.",
    ],
    outputMissions: [
      "Write one goal sentence with ために and one with ように.",
      "Explain an expected result with はず.",
      "Write a short paragraph using passive or causative correctly.",
      "Summarize a problem and recommendation in three sentences.",
    ],
    englishSpeakerWarnings: [
      "Do not force every form into one English translation.",
      "Do not ignore who is affected by passive or causative.",
      "Do not treat はず as hope. It is evidence-based expectation.",
    ],
    weeklyProtocol: [
      "Day 1: purpose contrasts.",
      "Day 2: reasoning grammar.",
      "Day 3: passive/causative.",
      "Day 4: long sentence reading.",
      "Day 5: listening and stance.",
      "Day 6: output paragraph.",
      "Day 7: N3 mock and weak review.",
    ],
    moduleIds: ["n3-tameni-youni", "n3-hazu-wake-beki", "n3-passive-causative"],
  },
  {
    id: "materials-n2",
    stage: "N2",
    title: "N2 material pack: formal grammar, written logic, and dense reading",
    learnerPromise:
      "You will read formal Japanese by seeing basis, scope, contrast, concession, and obligation, then produce compact report-style output.",
    grammarGoals: [
      "に対して, に基づいて, に応じて, に伴って, にわたって.",
      "以上, 上は, ものの, とはいえ, かねない, ざるを得ない.",
      "わけではない, ないことはない, に限らず, によると.",
      "Formal noun phrases and compact written clauses.",
      "Argument reading: claim, support, concession, conclusion.",
    ],
    vocabularyDomains: [
      {
        title: "Formal connectors",
        words: [
          { japanese: "基づいて", reading: "もとづいて", english: "based on", useItFor: "evidence basis" },
          { japanese: "応じて", reading: "おうじて", english: "according to", useItFor: "conditional response" },
          { japanese: "伴って", reading: "ともなって", english: "along with", useItFor: "linked change" },
          { japanese: "一方で", reading: "いっぽうで", english: "on the other hand", useItFor: "written contrast" },
        ],
      },
      {
        title: "Report and society words",
        words: [
          { japanese: "傾向", reading: "けいこう", english: "trend", useItFor: "article and chart summaries" },
          { japanese: "課題", reading: "かだい", english: "issue, task", useItFor: "problem statements" },
          { japanese: "対策", reading: "たいさく", english: "countermeasure", useItFor: "recommendations" },
          { japanese: "導入", reading: "どうにゅう", english: "introduction, implementation", useItFor: "business/formal reports" },
        ],
      },
    ],
    kanjiFocus: {
      title: "N2 formal kanji",
      items: [
        { kanji: "基", reading: "もと / き", meaning: "basis", warning: "基づいて is evidence basis, not general because." },
        { kanji: "応", reading: "おう", meaning: "respond", warning: "応じて changes by condition." },
        { kanji: "伴", reading: "ともな", meaning: "accompany", warning: "に伴って marks linked change." },
        { kanji: "策", reading: "さく", meaning: "plan", warning: "対策 is countermeasure, not just plan." },
      ],
    },
    readingTasks: [
      "Read a formal paragraph and label basis, claim, concession, conclusion.",
      "Extract three noun phrases and expand them into simple sentences.",
      "Write a one-sentence summary of the author's position.",
    ],
    listeningTasks: [
      "Listen for formal cause/result and speaker recommendation.",
      "Practice eliminating options that match words but not logic.",
      "Shadow formal connectors in chunks.",
    ],
    outputMissions: [
      "Write three report-style sentences using に基づいて, に応じて, and に伴って.",
      "Write one concession sentence with ものの or とはいえ.",
      "Summarize a chart trend and recommend a countermeasure.",
    ],
    englishSpeakerWarnings: [
      "Do not memorize one English gloss per grammar point.",
      "Do not read N2 by vocabulary matching. Track argument movement.",
      "Do not write long English-style sentences. Use compact Japanese chunks.",
    ],
    weeklyProtocol: [
      "Day 1: formal connector family.",
      "Day 2: contrast and concession.",
      "Day 3: obligation/risk grammar.",
      "Day 4: formal reading.",
      "Day 5: report output.",
      "Day 6: mixed mock and error taxonomy.",
      "Day 7: weak review and retest.",
    ],
    moduleIds: ["n2-formal-grammar-frame", "n2-contrast-obligation"],
  },
  {
    id: "materials-bjt",
    stage: "BJT_400",
    title: "BJT 400+ material pack: workplace response, keigo, charts, and decisions",
    learnerPromise:
      "You will convert Japanese knowledge into workplace performance: understand a situation, choose the relationship, interpret data, and respond with action.",
    grammarGoals: [
      "尊敬語, 謙譲語, 丁寧語 by actor direction.",
      "Business response frame: apology, confirmation, action, deadline.",
      "Chart language: 増加, 減少, 横ばい, 比較, 割合, 傾向.",
      "Meeting language: 提案, 検討, 共有, 調整, 承知.",
      "Customer-safe refusals and alternatives.",
      "Listening-reading integration: visual data plus spoken constraints.",
    ],
    vocabularyDomains: [
      {
        title: "Customer handling",
        words: [
          { japanese: "申し訳ございません", reading: "もうしわけございません", english: "I sincerely apologize", useItFor: "customer-safe apology" },
          { japanese: "確認のうえ", reading: "かくにん の うえ", english: "after checking", useItFor: "next-action bridge" },
          { japanese: "対応いたします", reading: "たいおういたします", english: "we will handle/respond", useItFor: "ownership" },
          { japanese: "ご連絡いたします", reading: "ごれんらくいたします", english: "I will contact you", useItFor: "humble follow-up" },
        ],
      },
      {
        title: "Charts and meetings",
        words: [
          { japanese: "売上", reading: "うりあげ", english: "sales", useItFor: "chart interpretation" },
          { japanese: "在庫", reading: "ざいこ", english: "inventory", useItFor: "business constraint" },
          { japanese: "増加", reading: "ぞうか", english: "increase", useItFor: "trend statements" },
          { japanese: "提案", reading: "ていあん", english: "proposal", useItFor: "recommendations" },
        ],
      },
    ],
    kanjiFocus: {
      title: "BJT workplace kanji",
      items: [
        { kanji: "確", reading: "かく", meaning: "certain", warning: "確認 is the action bridge before a promise." },
        { kanji: "絡", reading: "らく", meaning: "contact", warning: "ご連絡いたします is humble and customer-safe." },
        { kanji: "庫", reading: "こ", meaning: "storage", warning: "在庫 is inventory, a frequent chart constraint." },
        { kanji: "案", reading: "あん", meaning: "proposal", warning: "提案 is action-oriented, not just an idea." },
      ],
    },
    readingTasks: [
      "Read one customer issue and write the safest response frame.",
      "Read a chart description and identify trend, cause, and action.",
      "Read a business email and mark cushion, request, deadline, close.",
    ],
    listeningTasks: [
      "Listen for relationship: customer, boss, coworker, vendor.",
      "Listen for constraint before choosing an answer.",
      "Practice listening-reading tasks with chart plus spoken condition.",
    ],
    outputMissions: [
      "Write five customer responses with apology, action, and timing.",
      "Transform five plain verbs into respectful/humble forms by actor.",
      "Interpret three charts as business recommendations.",
      "Record a formal response with steady business rhythm.",
    ],
    englishSpeakerWarnings: [
      "Do not use direct no when a cushion and alternative are expected.",
      "Do not raise your own side with 尊敬語.",
      "Do not describe chart data without saying the business implication.",
      "Do not apologize without a next action.",
    ],
    weeklyProtocol: [
      "Day 1: keigo actor direction.",
      "Day 2: customer response frames.",
      "Day 3: chart trend language.",
      "Day 4: meeting and proposal phrases.",
      "Day 5: listening-reading integration.",
      "Day 6: BJT scenario simulations.",
      "Day 7: mock test and response rewrite.",
    ],
    moduleIds: ["bjt-keigo-foundation", "bjt-chart-interpretation", "bjt-business-response"],
  },
];

export const capstoneProjects: CapstoneProject[] = [
  {
    id: "capstone-n5-self-intro-day",
    stage: "N5",
    title: "N5: one-day life profile",
    scenario: "You are introducing yourself and your daily routine to a Japanese tutor.",
    deliverables: [
      "A six-sentence self-introduction.",
      "A five-sentence daily routine.",
      "One recorded reading with kana/mora timing.",
      "A particle audit marking every は, が, を, に, and で.",
    ],
    rubric: [
      { criterion: "Particles", excellent: "Particles match topic, object, destination/time, and action scene.", needsWork: "Particles are chosen by English preposition feel." },
      { criterion: "Verb ending", excellent: "Sentences end naturally with です/ます forms.", needsWork: "Verbs appear in English order or mixed forms." },
      { criterion: "Sound", excellent: "Long vowels and small っ are timed clearly.", needsWork: "Pronunciation depends on English stress." },
    ],
    moduleIds: ["n5-kana-sound-map", "n5-sentence-order", "n5-particles-core"],
  },
  {
    id: "capstone-slang-safe-conversion",
    stage: "SLANG_KANSAI",
    title: "Slang/Kansai: casual-to-safe conversion sheet",
    scenario: "You watched casual Japanese and need to understand it without copying unsafe wording into formal contexts.",
    deliverables: [
      "Ten casual or Kansai lines.",
      "Standard Japanese rewrite for each line.",
      "A context label: friend, teacher, workplace, customer.",
      "A short note explaining which phrases you will recognize but not actively use.",
    ],
    rubric: [
      { criterion: "Recognition", excellent: "Casual meaning is understood correctly.", needsWork: "Slang is translated literally or overused." },
      { criterion: "Register", excellent: "Unsafe phrases are rewritten into standard/polite Japanese.", needsWork: "Casual phrases leak into formal output." },
      { criterion: "Dialect", excellent: "Kansai forms are mapped to standard forms.", needsWork: "Dialect is treated as general Japanese." },
    ],
    moduleIds: ["slang-casual-survival", "kansai-ben-foundation"],
  },
  {
    id: "capstone-n4-delay-help",
    stage: "N4",
    title: "N4: delay, reason, and help exchange",
    scenario: "You need to explain a delay, ask for help, and say what you think.",
    deliverables: [
      "One delay message using ので.",
      "Three opinion sentences using plain form plus と思います.",
      "Four help-direction sentences with てくれる/てもらう.",
      "One short dialogue mixing request, reason, and next action.",
    ],
    rubric: [
      { criterion: "Embedded forms", excellent: "Plain form appears before と思います.", needsWork: "ます appears inside the thought quote." },
      { criterion: "Reason tone", excellent: "ので is used for polite explanation.", needsWork: "から makes refusals sound blunt." },
      { criterion: "Social direction", excellent: "Help giver/receiver direction is clear.", needsWork: "あげる/くれる/もらう are treated as English give/get." },
    ],
    moduleIds: ["n4-casual-thoughts", "n4-karanode-kedo", "n4-potential-giving-receiving"],
  },
  {
    id: "capstone-n3-reasoning-brief",
    stage: "N3",
    title: "N3: reasoning brief",
    scenario: "You explain a study or work problem with purpose, expectation, and recommendation.",
    deliverables: [
      "One paragraph with ために and ように used correctly.",
      "One sentence with はず and one with わけ.",
      "One passive or causative sentence.",
      "A three-bullet summary of the problem and next action.",
    ],
    rubric: [
      { criterion: "Purpose", excellent: "Action goals and ability states use different forms.", needsWork: "ために is overused for potential states." },
      { criterion: "Reasoning", excellent: "はず predicts and わけ explains.", needsWork: "Both are translated vaguely as should/reason." },
      { criterion: "Long sentence control", excellent: "Clauses are readable and verb-final.", needsWork: "Sentences become English-shaped strings." },
    ],
    moduleIds: ["n3-tameni-youni", "n3-hazu-wake-beki", "n3-passive-causative"],
  },
  {
    id: "capstone-n2-formal-report",
    stage: "N2",
    title: "N2: formal mini report",
    scenario: "You write a compact formal report from a trend or article.",
    deliverables: [
      "A three-sentence report using に基づいて, に伴って, and とはいえ or ものの.",
      "A claim/support/concession/conclusion map.",
      "Five formal vocabulary items with compounds.",
      "One recommendation sentence.",
    ],
    rubric: [
      { criterion: "Formal connectors", excellent: "Connector choice matches basis, linked change, or concession.", needsWork: "Connectors are chosen by English gloss." },
      { criterion: "Argument flow", excellent: "Claim, support, concession, and conclusion are clear.", needsWork: "The report lists facts without direction." },
      { criterion: "Compactness", excellent: "Japanese is concise and noun-phrase friendly.", needsWork: "Sentences mirror long English clauses." },
    ],
    moduleIds: ["n2-formal-grammar-frame", "n2-contrast-obligation"],
  },
  {
    id: "capstone-bjt-customer-chart",
    stage: "BJT_400",
    title: "BJT: customer issue plus chart recommendation",
    scenario: "A customer reports a delay while internal data shows demand rising and inventory falling.",
    deliverables: [
      "A customer-safe apology and follow-up response.",
      "A chart interpretation: trend, cause, action.",
      "Three keigo transformations by actor direction.",
      "A short meeting proposal with deadline.",
    ],
    rubric: [
      { criterion: "Customer handling", excellent: "Apology, action, deadline, and humble contact phrase are present.", needsWork: "The answer explains but gives no next action." },
      { criterion: "Chart decision", excellent: "Data becomes a recommendation.", needsWork: "Data is described without business implication." },
      { criterion: "Keigo direction", excellent: "Customer actions are raised, own actions are humbled.", needsWork: "Respect/humble forms are mixed by memorized word only." },
    ],
    moduleIds: ["bjt-keigo-foundation", "bjt-chart-interpretation", "bjt-business-response"],
  },
];

export const conversationRoleplays: ConversationRoleplay[] = [
  {
    id: "roleplay-n5-tutor-intro",
    stage: "N5",
    title: "Tutor introduction",
    setting: "A first online lesson with a Japanese tutor.",
    turns: [
      { speaker: "Tutor", japanese: "はじめまして。お名前は何ですか。", reading: "はじめまして。おなまえ は なんですか。", english: "Nice to meet you. What is your name?", coachingNote: "Answer simply with Xです." },
      { speaker: "Tutor", japanese: "どうして日本語を勉強していますか。", reading: "どうして にほんご を べんきょうしていますか。", english: "Why are you studying Japanese?", coachingNote: "Use 日本語を勉強しています and a simple reason." },
    ],
    learnerChoices: [
      { id: "a", response: "アメリカから来ました。日本語を勉強しています。よろしくお願いします。", reading: "あめりか から きました。にほんご を べんきょうしています。よろしく おねがいします。", feedback: "Best beginner-safe answer. It uses origin, object を, and a natural closing.", best: true },
      { id: "b", response: "私は勉強します日本語。", reading: "わたし は べんきょうします にほんご。", feedback: "English word order. Put 日本語を before 勉強しています." },
    ],
    moduleId: "n5-sentence-order",
  },
  {
    id: "roleplay-slang-teacher",
    stage: "SLANG_KANSAI",
    title: "Teacher-safe reaction",
    setting: "You want to compliment a teacher's explanation after hearing casual praise from friends.",
    turns: [
      { speaker: "Friend", japanese: "この説明、めっちゃやばい。", reading: "この せつめい、めっちゃ やばい。", english: "This explanation is super good/wild.", coachingNote: "Understand it, but do not copy it to a teacher." },
      { speaker: "Teacher", japanese: "説明は分かりましたか。", reading: "せつめい は わかりましたか。", english: "Did you understand the explanation?", coachingNote: "Answer politely and precisely." },
    ],
    learnerChoices: [
      { id: "a", response: "はい、とても分かりやすかったです。", reading: "はい、とても わかりやすかったです。", feedback: "Best. Polite and precise.", best: true },
      { id: "b", response: "はい、めっちゃやばかったです。", reading: "はい、めっちゃ やばかったです。", feedback: "Meaning may be positive, but register is unsafe for a teacher." },
    ],
    moduleId: "slang-casual-survival",
  },
  {
    id: "roleplay-n4-delay",
    stage: "N4",
    title: "Polite delay message",
    setting: "You are late to a study meeting.",
    turns: [
      { speaker: "Partner", japanese: "今どこですか。", reading: "いま どこですか。", english: "Where are you now?", coachingNote: "Explain reason softly and state next action." },
    ],
    learnerChoices: [
      { id: "a", response: "電車が遅れているので、少し遅れます。すみません。", reading: "でんしゃ が おくれている ので、すこし おくれます。すみません。", feedback: "Best. ので softens the reason and apology is included.", best: true },
      { id: "b", response: "電車が遅れているから無理です。", reading: "でんしゃ が おくれている から むりです。", feedback: "Understandable but too blunt." },
    ],
    moduleId: "n4-karanode-kedo",
  },
  {
    id: "roleplay-bjt-customer",
    stage: "BJT_400",
    title: "Customer delay response",
    setting: "A customer asks why the requested documents have not arrived.",
    turns: [
      { speaker: "Customer", japanese: "資料がまだ届いていません。どうなっていますか。", reading: "しりょう が まだ とどいていません。どう なっていますか。", english: "The documents still have not arrived. What is going on?", coachingNote: "Do not blame first. Apologize, check, promise contact." },
    ],
    learnerChoices: [
      { id: "a", response: "申し訳ございません。配送状況を確認のうえ、本日中にご連絡いたします。", reading: "もうしわけございません。はいそうじょうきょう を かくにん の うえ、ほんじつちゅう に ごれんらくいたします。", feedback: "Best. It owns the response and gives a deadline.", best: true },
      { id: "b", response: "配送会社の問題です。", reading: "はいそうがいしゃ の もんだいです。", feedback: "Too blame-shifting and no next action." },
    ],
    moduleId: "bjt-business-response",
  },
];

export const dailyConversationInsights: DailyConversationInsight[] = [
  {
    id: "daily-aizuchi-listening",
    stage: "N5",
    title: "Aizuchi: sound like you are listening",
    everydaySituation: "Someone tells a short story and you need to show you are following without interrupting.",
    textbookVersion: "Textbooks teach full answers: はい, 分かりました, そうです.",
    realLifeVersion:
      "Daily Japanese uses tiny listener signals constantly. They do not always mean agreement; often they mean keep going, I am tracking you.",
    americanTrap:
      "Americans often stay silent to be polite, which can feel like disinterest in Japanese conversation.",
    safeDefault: "Use はい / そうなんですね / なるほど with teachers and coworkers. Use うん / へえ / そうなんだ with friends.",
    phrases: [
      { japanese: "へえ、そうなんだ。", reading: "へえ、そうなんだ。", english: "Oh, really?", nuance: "Friend-level curiosity." },
      { japanese: "そうなんですね。", reading: "そうなんですね。", english: "I see, that is how it is.", nuance: "Polite listening, not strong agreement." },
      { japanese: "なるほど。", reading: "なるほど。", english: "That makes sense.", nuance: "Useful when someone explains a reason." },
    ],
    miniDrill: "Listen to one Japanese clip and respond out loud every 5-8 seconds with a different aizuchi.",
    moduleId: "n5-sentence-order",
  },
  {
    id: "daily-soft-no",
    stage: "SLANG_KANSAI",
    title: "The soft no: ちょっと and 行けたら行く",
    everydaySituation: "Someone invites you somewhere, but the answer is probably no.",
    textbookVersion: "Textbooks teach direct refusal: いいえ、行きません or 行けません.",
    realLifeVersion:
      "People often soften refusal with ちょっと, 予定があって, また今度, or 行けたら行く. The meaning depends on tone and follow-up.",
    americanTrap:
      "Americans may hear 行けたら行く as a real maybe. In many casual contexts it means probably not.",
    safeDefault: "If declining, say すみません、今日はちょっと難しいです。また今度お願いします.",
    phrases: [
      { japanese: "今日はちょっと。", reading: "きょう は ちょっと。", english: "Today is a bit difficult.", nuance: "A softened no; the rest is implied." },
      { japanese: "また今度お願いします。", reading: "また こんど おねがいします。", english: "Maybe another time, please.", nuance: "Polite, keeps the relationship warm." },
      { japanese: "行けたら行く。", reading: "いけたら いく。", english: "If I can go, I will.", nuance: "Often sounds noncommittal; do not over-trust it." },
    ],
    miniDrill: "Rewrite one direct no into friend, teacher, and workplace-safe versions.",
    moduleId: "slang-casual-survival",
  },
  {
    id: "daily-daijoubu",
    stage: "N4",
    title: "大丈夫です can mean yes, no, or I am okay",
    everydaySituation: "A clerk asks if you need a bag or if you want help.",
    textbookVersion: "大丈夫 means okay.",
    realLifeVersion:
      "大丈夫です is context-heavy. It can accept, decline, reassure, or say no thanks. Watch what was offered.",
    americanTrap:
      "A learner may answer 大丈夫です and assume the listener knows whether they meant yes or no. Sometimes it is ambiguous.",
    safeDefault: "For clarity, add はい or いいえ when the stakes matter: はい、大丈夫です / いいえ、大丈夫です.",
    phrases: [
      { japanese: "袋は大丈夫です。", reading: "ふくろ は だいじょうぶです。", english: "I do not need a bag.", nuance: "Common decline at a store." },
      { japanese: "ここで大丈夫です。", reading: "ここ で だいじょうぶです。", english: "Here is fine.", nuance: "Useful in taxis, seating, directions." },
      { japanese: "はい、大丈夫です。", reading: "はい、だいじょうぶです。", english: "Yes, that is okay.", nuance: "Adds clarity when accepting." },
    ],
    miniDrill: "For each offer, answer with 大丈夫です plus one clarifying word: bag, seat, time, payment.",
    moduleId: "n4-casual-thoughts",
  },
  {
    id: "daily-pronoun-drop",
    stage: "N5",
    title: "Stop saying 私 and あなた every sentence",
    everydaySituation: "You are talking about yourself or the listener after context is already clear.",
    textbookVersion: "Textbooks often model 私は... あなたは... because beginners need structure.",
    realLifeVersion:
      "Natural Japanese drops obvious people. Names, roles, or no pronoun often sound better than あなた.",
    americanTrap:
      "English requires subjects, so Americans overuse 私 and あなた. あなた can sound too direct, distant, or intimate depending on context.",
    safeDefault: "Use the person's name plus さん, or omit the subject when context is clear.",
    phrases: [
      { japanese: "田中さんはどうですか。", reading: "たなかさん は どうですか。", english: "How about you, Tanaka?", nuance: "Safer than あなた in many situations." },
      { japanese: "行きます。", reading: "いきます。", english: "I will go / someone will go.", nuance: "Subject is often understood from context." },
      { japanese: "もう食べましたか。", reading: "もう たべましたか。", english: "Did you eat already?", nuance: "No あなた needed." },
    ],
    miniDrill: "Take five 私は sentences and remove 私は when the topic is obvious.",
    moduleId: "n5-particles-core",
  },
  {
    id: "daily-casual-contractions",
    stage: "SLANG_KANSAI",
    title: "Casual contractions you must recognize first",
    everydaySituation: "You hear friends, YouTubers, shows, or coworkers off the clock speaking faster than textbook Japanese.",
    textbookVersion: "Textbooks teach full forms: ている, ておく, てしまう, なければ.",
    realLifeVersion:
      "Daily speech compresses common grammar: ている becomes てる, ておく becomes とく, てしまう becomes ちゃう, なければ becomes なきゃ.",
    americanTrap:
      "Learners think they are hearing new grammar when it is often a compressed version of something they already know.",
    safeDefault: "Recognize them early. Use them with friends only after your polite forms are stable.",
    phrases: [
      { japanese: "何してるの。", reading: "なに してる の。", english: "What are you doing?", nuance: "している -> してる." },
      { japanese: "買っとくね。", reading: "かっとくね。", english: "I will buy it in advance.", nuance: "買っておく -> 買っとく." },
      { japanese: "忘れちゃった。", reading: "わすれちゃった。", english: "I accidentally forgot.", nuance: "忘れてしまった -> 忘れちゃった." },
    ],
    miniDrill: "Convert five full textbook forms into casual recognition forms, then back into polite forms.",
    moduleId: "slang-casual-survival",
  },
  {
    id: "daily-repair-phrases",
    stage: "N4",
    title: "Conversation repair phrases are more valuable than rare grammar",
    everydaySituation: "You missed part of what someone said and need to keep the conversation alive.",
    textbookVersion: "Books often teach set questions but not how to recover smoothly when lost.",
    realLifeVersion:
      "Good learners use repair phrases immediately: one more time, slower please, what does that mean, do you mean X?",
    americanTrap:
      "Many learners freeze or pretend they understood, which kills useful feedback.",
    safeDefault: "Use すみません plus one precise repair request.",
    phrases: [
      { japanese: "もう一回お願いします。", reading: "もう いっかい おねがいします。", english: "One more time, please.", nuance: "Simple and safe." },
      { japanese: "ゆっくり言ってもらえますか。", reading: "ゆっくり いって もらえますか。", english: "Could you say it slowly?", nuance: "Natural learner survival phrase." },
      { japanese: "つまり、___ということですか。", reading: "つまり、___ ということですか。", english: "So, do you mean ___?", nuance: "Confirms meaning instead of restarting." },
    ],
    miniDrill: "During listening practice, pause after every unclear sentence and ask one repair phrase out loud.",
    moduleId: "n4-potential-giving-receiving",
  },
  {
    id: "daily-sentence-endings",
    stage: "N4",
    title: "Sentence endings carry social temperature",
    everydaySituation: "You want to sound warm, not robotic, but not too casual.",
    textbookVersion: "Textbooks often teach plain statement and question endings first.",
    realLifeVersion:
      "Endings like ね, よ, かな, かも, and っけ manage shared information, confidence, and softness.",
    americanTrap:
      "Americans either avoid endings and sound stiff, or overuse よ and sound pushy.",
    safeDefault: "Use ね for shared feeling, かもしれません/かも for uncertainty, and be careful with よ when correcting someone.",
    phrases: [
      { japanese: "いいですね。", reading: "いいですね。", english: "That sounds nice, doesn't it?", nuance: "Warm agreement or shared reaction." },
      { japanese: "明日は雨かもしれません。", reading: "あした は あめ かもしれません。", english: "It might rain tomorrow.", nuance: "Soft uncertainty." },
      { japanese: "会議は三時でしたっけ。", reading: "かいぎ は さんじ でしたっけ。", english: "The meeting was at three, right?", nuance: "Soft memory check." },
    ],
    miniDrill: "Take five blunt statements and soften them with ね, かも, or っけ where appropriate.",
    moduleId: "n4-casual-thoughts",
  },
  {
    id: "daily-work-openings",
    stage: "BJT_400",
    title: "お疲れ様です is a workplace key, not just 'good job'",
    everydaySituation: "You start a workplace message, enter a meeting, or greet a coworker after work has begun.",
    textbookVersion: "Books often translate greetings literally: hello, good afternoon, thank you for your work.",
    realLifeVersion:
      "お疲れ様です works as a relationship-maintaining workplace opener. It acknowledges shared work, not only completed effort.",
    americanTrap:
      "Learners overuse こんにちは in internal workplace messages and miss the social glue of お疲れ様です.",
    safeDefault: "Use お疲れ様です for internal coworkers. Use お世話になっております for outside customers or partners.",
    phrases: [
      { japanese: "お疲れ様です。確認しました。", reading: "おつかれさまです。かくにんしました。", english: "Thanks for your work. I checked it.", nuance: "Internal workplace message." },
      { japanese: "お世話になっております。", reading: "おせわ に なっております。", english: "Thank you for your continued support.", nuance: "External business email opener." },
      { japanese: "失礼します。", reading: "しつれいします。", english: "Excuse me / I am leaving / I am entering.", nuance: "Boundary phrase for entering, leaving, or interrupting." },
    ],
    miniDrill: "Sort five message openings into internal coworker, customer, friend, and teacher contexts.",
    moduleId: "bjt-business-response",
  },
  {
    id: "daily-texting-ryoukai",
    stage: "BJT_400",
    title: "了解です, 承知しました, and かしこまりました are not the same",
    everydaySituation: "You need to acknowledge a request by chat or email.",
    textbookVersion: "They all get translated as understood.",
    realLifeVersion:
      "了解です is common but can feel casual or downward in some workplaces. 承知しました is safe business acknowledgment. かしこまりました is service/customer-facing.",
    americanTrap:
      "Americans pick the shortest word that means understood and miss the hierarchy/register signal.",
    safeDefault: "Use 承知しました in workplace messages unless the team culture is clearly casual.",
    phrases: [
      { japanese: "了解です。", reading: "りょうかいです。", english: "Got it.", nuance: "Common, but not the safest upward/customer choice." },
      { japanese: "承知しました。", reading: "しょうちしました。", english: "Understood.", nuance: "Safe workplace default." },
      { japanese: "かしこまりました。", reading: "かしこまりました。", english: "Certainly.", nuance: "Service/customer tone." },
    ],
    miniDrill: "For each request, choose 了解です, 承知しました, or かしこまりました based on who is speaking to whom.",
    moduleId: "bjt-keigo-foundation",
  },
];

export const writingClinicPrompts: WritingClinicPrompt[] = [
  {
    id: "write-n5-routine",
    stage: "N5",
    title: "Write your daily routine",
    prompt: "Write five sentences about a normal weekday.",
    checklist: ["Use at least two time words.", "Use は at least once.", "Use を with an action object.", "Keep verbs at the end.", "No romaji."],
    modelAnswer: "私は毎朝七時に起きます。コーヒーを飲みます。会社で働きます。夜、日本語を勉強します。十一時に寝ます。",
    reading: "わたし は まいあさ しちじ に おきます。こーひー を のみます。かいしゃ で はたらきます。よる、にほんご を べんきょうします。じゅういちじ に ねます。",
    commonFailure: "The most common failure is English word order: 私は飲みますコーヒー.",
    moduleId: "n5-sentence-order",
  },
  {
    id: "write-n3-goal",
    stage: "N3",
    title: "Explain a study goal",
    prompt: "Write why you study Japanese using both ために and ように.",
    checklist: ["Use ために for an intentional goal.", "Use ように for ability/state.", "Add one concrete practice action.", "Avoid English-like overlong clauses."],
    modelAnswer: "日本で働くために、日本語を勉強しています。会議で話せるように、毎日シャドーイングをしています。",
    reading: "にほん で はたらく ために、にほんご を べんきょうしています。かいぎ で はなせる ように、まいにち しゃどーいんぐ を しています。",
    commonFailure: "Using 読めるために or 話せるために with an ability state.",
    moduleId: "n3-tameni-youni",
  },
  {
    id: "write-bjt-response",
    stage: "BJT_400",
    title: "Write a customer response",
    prompt: "A customer asks about a delivery delay. Write a safe response.",
    checklist: ["Apologize.", "Say what you will check.", "Give a deadline.", "Use humble contact phrase.", "Do not blame first."],
    modelAnswer: "申し訳ございません。配送状況を確認のうえ、本日中にご連絡いたします。",
    reading: "もうしわけございません。はいそうじょうきょう を かくにん の うえ、ほんじつちゅう に ごれんらくいたします。",
    commonFailure: "Apology without next action, or blaming 配送会社 immediately.",
    moduleId: "bjt-business-response",
  },
];

export const registerMatrixItems: RegisterMatrixItem[] = [
  {
    id: "reg-thank-you",
    meaning: "Thank you",
    friend: "ありがとう。",
    teacher: "ありがとうございます。",
    workplace: "ありがとうございます。助かりました。",
    customer: "誠にありがとうございます。",
    warning: "More polite does not mean longer every time. Match relationship and burden.",
    moduleId: "bjt-keigo-foundation",
  },
  {
    id: "reg-cannot",
    meaning: "I cannot do that",
    friend: "それは無理かも。",
    teacher: "それは少し難しいです。",
    workplace: "現時点では対応が難しいです。",
    customer: "恐れ入りますが、現時点では対応いたしかねます。",
    warning: "Avoid direct 無理です with customers unless the relationship permits bluntness.",
    moduleId: "bjt-business-response",
  },
  {
    id: "reg-check",
    meaning: "I will check",
    friend: "確認するね。",
    teacher: "確認します。",
    workplace: "確認して共有します。",
    customer: "確認のうえ、ご連絡いたします。",
    warning: "Customer phrasing needs next action and humble contact.",
    moduleId: "bjt-business-response",
  },
  {
    id: "reg-good",
    meaning: "That is very good",
    friend: "めっちゃいい。",
    teacher: "とてもいいです。",
    workplace: "非常に良いと思います。",
    customer: "大変良い内容かと存じます。",
    warning: "めっちゃ is recognition-first, not safe for teacher/customer output.",
    moduleId: "slang-casual-survival",
  },
];

export const kanjiComponentPaths: KanjiComponentPath[] = [
  {
    id: "kanji-person",
    component: "人 / 亻",
    meaning: "person",
    memoryHook: "When the person radical appears, ask who acts, works, rests, or relates socially.",
    examples: [
      { kanji: "休", reading: "やすむ", meaning: "rest", whyItMatters: "Person by tree: rest. Useful early verb." },
      { kanji: "体", reading: "からだ / たい", meaning: "body", whyItMatters: "Person plus base. Appears in health and condition." },
      { kanji: "働", reading: "はたらく", meaning: "work", whyItMatters: "Person moving with effort. N4/N3 work contexts." },
      { kanji: "係", reading: "かかり / けい", meaning: "person in charge, relation", whyItMatters: "Workplace and business documents." },
    ],
  },
  {
    id: "kanji-hand",
    component: "手 / 扌",
    meaning: "hand, action",
    memoryHook: "Hand components often indicate doing, holding, changing, or handling something.",
    examples: [
      { kanji: "持", reading: "もつ", meaning: "hold", whyItMatters: "Do not confuse 持 with 時." },
      { kanji: "押", reading: "おす", meaning: "push", whyItMatters: "Common instruction/action verb." },
      { kanji: "提", reading: "てい", meaning: "present, submit", whyItMatters: "提案 is proposal in BJT." },
      { kanji: "換", reading: "かん", meaning: "exchange", whyItMatters: "変更/交換 style business vocabulary." },
    ],
  },
  {
    id: "kanji-speech",
    component: "言 / 訁",
    meaning: "speech, words",
    memoryHook: "Speech components usually connect to saying, reading, verifying, requesting, or reporting.",
    examples: [
      { kanji: "話", reading: "はなす", meaning: "speak", whyItMatters: "Core N5/N4 communication verb." },
      { kanji: "読", reading: "よむ", meaning: "read", whyItMatters: "Core literacy verb." },
      { kanji: "語", reading: "ご", meaning: "language", whyItMatters: "日本語, 英語, language identity." },
      { kanji: "認", reading: "にん", meaning: "recognize", whyItMatters: "確認 is a BJT core action." },
    ],
  },
  {
    id: "kanji-water",
    component: "水 / 氵",
    meaning: "water, flow, liquid",
    memoryHook: "Water components often point to liquids, flow, cleaning, or states that move.",
    examples: [
      { kanji: "海", reading: "うみ", meaning: "sea", whyItMatters: "Everyday N5/N4 word." },
      { kanji: "洗", reading: "あらう", meaning: "wash", whyItMatters: "Daily-life action." },
      { kanji: "注", reading: "ちゅう", meaning: "pour, note", whyItMatters: "注文 and 注意 are common." },
      { kanji: "減", reading: "へる / げん", meaning: "decrease", whyItMatters: "Charts and N3/N2 reports." },
    ],
  },
];

export const readingDissections: ReadingDissection[] = [
  {
    id: "read-n5-routine",
    stage: "N5",
    title: "N5 routine paragraph",
    passage: "私は毎朝七時に起きます。コーヒーを飲んで、会社に行きます。夜は日本語を勉強します。",
    reading: "わたし は まいあさ しちじ に おきます。こーひー を のんで、かいしゃ に いきます。よる は にほんご を べんきょうします。",
    english: "I wake up at seven every morning. I drink coffee and go to work. At night, I study Japanese.",
    sentenceMap: [
      { part: "私は", job: "topic frame", learnerTrap: "Do not translate は as is." },
      { part: "七時に", job: "time point", learnerTrap: "に pins the time." },
      { part: "コーヒーを", job: "object receiving drink", learnerTrap: "を marks the thing acted on." },
      { part: "会社に", job: "destination", learnerTrap: "に is destination here, not action scene." },
    ],
    tasks: ["Mark every particle.", "Rewrite the paragraph about your real day.", "Read it out loud with mora timing."],
    moduleId: "n5-sentence-order",
  },
  {
    id: "read-n3-purpose",
    stage: "N3",
    title: "N3 purpose paragraph",
    passage: "日本で働くために、日本語を勉強しています。会議で意見が言えるように、毎日短い文を作っています。",
    reading: "にほん で はたらく ために、にほんご を べんきょうしています。かいぎ で いけん が いえる ように、まいにち みじかい ぶん を つくっています。",
    english: "I study Japanese in order to work in Japan. I make short sentences every day so that I can give opinions in meetings.",
    sentenceMap: [
      { part: "働くために", job: "intentional goal", learnerTrap: "Use ために because working is the intended action goal." },
      { part: "言えるように", job: "ability state goal", learnerTrap: "Use ように because being able to speak is a state." },
      { part: "短い文を", job: "object of making", learnerTrap: "を still marks the thing being made." },
    ],
    tasks: ["Underline ために and ように.", "Explain why each one is used.", "Write your own two-sentence goal paragraph."],
    moduleId: "n3-tameni-youni",
  },
  {
    id: "read-bjt-delay",
    stage: "BJT_400",
    title: "BJT customer response paragraph",
    passage: "申し訳ございません。配送状況を確認のうえ、本日中にご連絡いたします。今後は同じ問題が起きないよう、確認手順を見直します。",
    reading: "もうしわけございません。はいそうじょうきょう を かくにん の うえ、ほんじつちゅう に ごれんらくいたします。こんご は おなじ もんだい が おきない よう、かくにんてじゅん を みなおします。",
    english: "I sincerely apologize. After checking the delivery status, I will contact you today. Going forward, we will review the confirmation process so the same problem does not happen.",
    sentenceMap: [
      { part: "申し訳ございません", job: "formal apology", learnerTrap: "Start with ownership, not blame." },
      { part: "確認のうえ", job: "after checking", learnerTrap: "This bridges apology to action." },
      { part: "本日中に", job: "deadline", learnerTrap: "BJT needs timing, not vague intention." },
      { part: "ご連絡いたします", job: "humble contact promise", learnerTrap: "Your action toward customer is humbled." },
    ],
    tasks: ["Mark apology, action, deadline, prevention.", "Rewrite for a different customer issue.", "Record it with calm business rhythm."],
    moduleId: "bjt-business-response",
  },
];

const baseGradedVocabDecks: GradedVocabDeck[] = [
  {
    id: "graded-vocab-n5",
    stage: "N5",
    title: "N5 easy words: full kana and romaji support",
    scaffoldNote:
      "N5 shows kanji/kana, hiragana reading, and romaji. Use romaji only as a temporary pronunciation check, then cover it.",
    cards: [
      {
        id: "n5-vocab-watashi",
        stage: "N5",
        japanese: "私",
        reading: "わたし",
        romaji: "watashi",
        english: "I, me",
        partOfSpeech: "pronoun",
        difficulty: 1,
        sampleJapanese: "私はアメリカ人です。",
        sampleReading: "わたし は あめりかじん です。",
        sampleRomaji: "watashi wa amerikajin desu.",
        sampleEnglish: "I am American.",
        usageTip: "Use 私は to set yourself as the topic, but Japanese often drops it when obvious.",
      },
      {
        id: "n5-vocab-mizu",
        stage: "N5",
        japanese: "水",
        reading: "みず",
        romaji: "mizu",
        english: "water",
        partOfSpeech: "noun",
        difficulty: 1,
        sampleJapanese: "水を飲みます。",
        sampleReading: "みず を のみます。",
        sampleRomaji: "mizu o nomimasu.",
        sampleEnglish: "I drink water.",
        usageTip: "Water receives the action drink, so use を.",
      },
      {
        id: "n5-vocab-hon",
        stage: "N5",
        japanese: "本",
        reading: "ほん",
        romaji: "hon",
        english: "book",
        partOfSpeech: "noun",
        difficulty: 1,
        sampleJapanese: "本を読みます。",
        sampleReading: "ほん を よみます。",
        sampleRomaji: "hon o yomimasu.",
        sampleEnglish: "I read a book.",
        usageTip: "Pair 本 with 読みます to practice object を.",
      },
      {
        id: "n5-vocab-asa",
        stage: "N5",
        japanese: "朝",
        reading: "あさ",
        romaji: "asa",
        english: "morning",
        partOfSpeech: "noun",
        difficulty: 1,
        sampleJapanese: "朝、コーヒーを飲みます。",
        sampleReading: "あさ、こーひー を のみます。",
        sampleRomaji: "asa, koohii o nomimasu.",
        sampleEnglish: "In the morning, I drink coffee.",
        usageTip: "Time words can often appear near the front without a particle.",
      },
      {
        id: "n5-vocab-uchi",
        stage: "N5",
        japanese: "家",
        reading: "いえ",
        romaji: "ie",
        english: "house, home",
        partOfSpeech: "noun",
        difficulty: 2,
        sampleJapanese: "家に帰ります。",
        sampleReading: "いえ に かえります。",
        sampleRomaji: "ie ni kaerimasu.",
        sampleEnglish: "I return home.",
        usageTip: "Use に for destination with 帰ります.",
      },
      {
        id: "n5-vocab-gakkou",
        stage: "N5",
        japanese: "学校",
        reading: "がっこう",
        romaji: "gakkou",
        english: "school",
        partOfSpeech: "noun",
        difficulty: 2,
        sampleJapanese: "学校で日本語を勉強します。",
        sampleReading: "がっこう で にほんご を べんきょうします。",
        sampleRomaji: "gakkou de nihongo o benkyou shimasu.",
        sampleEnglish: "I study Japanese at school.",
        usageTip: "Use で for the place where an action happens.",
      },
      {
        id: "n5-vocab-tabemasu",
        stage: "N5",
        japanese: "食べます",
        reading: "たべます",
        romaji: "tabemasu",
        english: "eat",
        partOfSpeech: "verb",
        difficulty: 2,
        sampleJapanese: "すしを食べます。",
        sampleReading: "すし を たべます。",
        sampleRomaji: "sushi o tabemasu.",
        sampleEnglish: "I eat sushi.",
        usageTip: "Ask what thing is being eaten. That thing takes を.",
      },
      {
        id: "n5-vocab-tanoshii",
        stage: "N5",
        japanese: "楽しい",
        reading: "たのしい",
        romaji: "tanoshii",
        english: "fun",
        partOfSpeech: "i-adjective",
        difficulty: 2,
        sampleJapanese: "日本語は楽しいです。",
        sampleReading: "にほんご は たのしい です。",
        sampleRomaji: "nihongo wa tanoshii desu.",
        sampleEnglish: "Japanese is fun.",
        usageTip: "い-adjectives can come before です in polite beginner sentences.",
      },
      {
        id: "n5-vocab-isogashii",
        stage: "N5",
        japanese: "忙しい",
        reading: "いそがしい",
        romaji: "isogashii",
        english: "busy",
        partOfSpeech: "i-adjective",
        difficulty: 3,
        sampleJapanese: "今日は忙しいです。",
        sampleReading: "きょう は いそがしい です。",
        sampleRomaji: "kyou wa isogashii desu.",
        sampleEnglish: "Today is busy.",
        usageTip: "今日は sets today as the frame.",
      },
      {
        id: "n5-vocab-benri",
        stage: "N5",
        japanese: "便利",
        reading: "べんり",
        romaji: "benri",
        english: "convenient",
        partOfSpeech: "na-adjective",
        difficulty: 3,
        sampleJapanese: "このアプリは便利です。",
        sampleReading: "この あぷり は べんり です。",
        sampleRomaji: "kono apuri wa benri desu.",
        sampleEnglish: "This app is convenient.",
        usageTip: "便利 is a な-adjective, but before です you do not add な.",
      },
    ],
  },
  {
    id: "graded-vocab-n4",
    stage: "N4",
    title: "N4 bridge words: romaji begins fading",
    scaffoldNote:
      "N4 still shows romaji on easier cards, but not every sentence. Read the hiragana first and treat romaji as emergency support.",
    cards: [
      {
        id: "n4-vocab-yotei",
        stage: "N4",
        japanese: "予定",
        reading: "よてい",
        romaji: "yotei",
        english: "plan, schedule",
        partOfSpeech: "noun",
        difficulty: 2,
        sampleJapanese: "明日は予定があります。",
        sampleReading: "あした は よてい が あります。",
        sampleRomaji: "ashita wa yotei ga arimasu.",
        sampleEnglish: "I have plans tomorrow.",
        usageTip: "予定があります is a useful soft reason before a refusal.",
      },
      {
        id: "n4-vocab-okuremasu",
        stage: "N4",
        japanese: "遅れます",
        reading: "おくれます",
        romaji: "okuremasu",
        english: "be late, be delayed",
        partOfSpeech: "verb",
        difficulty: 2,
        sampleJapanese: "電車が遅れているので、少し遅れます。",
        sampleReading: "でんしゃ が おくれている ので、すこし おくれます。",
        sampleRomaji: "densha ga okurete iru node, sukoshi okuremasu.",
        sampleEnglish: "The train is delayed, so I will be a little late.",
        usageTip: "Use ので to soften explanations.",
      },
      {
        id: "n4-vocab-omoimasu",
        stage: "N4",
        japanese: "思います",
        reading: "おもいます",
        english: "think",
        partOfSpeech: "verb",
        difficulty: 2,
        sampleJapanese: "日本語は面白いと思います。",
        sampleReading: "にほんご は おもしろい と おもいます。",
        sampleEnglish: "I think Japanese is interesting.",
        usageTip: "Use plain form before と 思います.",
      },
      {
        id: "n4-vocab-tetsudau",
        stage: "N4",
        japanese: "手伝います",
        reading: "てつだいます",
        english: "help",
        partOfSpeech: "verb",
        difficulty: 3,
        sampleJapanese: "友だちが手伝ってくれました。",
        sampleReading: "ともだち が てつだってくれました。",
        sampleEnglish: "My friend helped me.",
        usageTip: "くれました means someone did something helpful for me/my side.",
      },
      {
        id: "n4-vocab-tsukaeru",
        stage: "N4",
        japanese: "使えます",
        reading: "つかえます",
        english: "can use",
        partOfSpeech: "potential verb",
        difficulty: 3,
        sampleJapanese: "この部屋でWi-Fiが使えます。",
        sampleReading: "この へや で わいふぁい が つかえます。",
        sampleEnglish: "You can use Wi-Fi in this room.",
        usageTip: "Potential forms often use が for the thing that is possible.",
      },
      {
        id: "n4-vocab-setsumei",
        stage: "N4",
        japanese: "説明",
        reading: "せつめい",
        english: "explanation",
        partOfSpeech: "noun/suru verb",
        difficulty: 3,
        sampleJapanese: "先生の説明は分かりやすいです。",
        sampleReading: "せんせい の せつめい は わかりやすい です。",
        sampleEnglish: "The teacher's explanation is easy to understand.",
        usageTip: "Use の to connect teacher and explanation.",
      },
    ],
  },
  {
    id: "graded-vocab-bridge",
    stage: "BRIDGE",
    title: "Bridge words: no romaji, connector-first reading",
    scaffoldNote:
      "Bridge removes romaji. Hiragana readings stay available. Focus on connectors and task words before full translation.",
    cards: [
      {
        id: "bridge-vocab-shikashi",
        stage: "BRIDGE",
        japanese: "しかし",
        reading: "しかし",
        english: "however",
        partOfSpeech: "connector",
        difficulty: 2,
        sampleJapanese: "日本語は難しいです。しかし、毎日練習しています。",
        sampleReading: "にほんご は むずかしい です。しかし、まいにち れんしゅうしています。",
        sampleEnglish: "Japanese is difficult. However, I practice every day.",
        usageTip: "しかし turns the direction of the paragraph.",
      },
      {
        id: "bridge-vocab-sonotame",
        stage: "BRIDGE",
        japanese: "そのため",
        reading: "そのため",
        english: "therefore, for that reason",
        partOfSpeech: "connector",
        difficulty: 3,
        sampleJapanese: "雨が強くなりました。そのため、予定を変更しました。",
        sampleReading: "あめ が つよくなりました。そのため、よてい を へんこうしました。",
        sampleEnglish: "The rain became heavy. Therefore, we changed the plan.",
        usageTip: "そのため points back to the previous cause.",
      },
      {
        id: "bridge-vocab-kakunin",
        stage: "BRIDGE",
        japanese: "確認",
        reading: "かくにん",
        english: "check, confirmation",
        partOfSpeech: "noun/suru verb",
        difficulty: 3,
        sampleJapanese: "予定を確認してください。",
        sampleReading: "よてい を かくにんしてください。",
        sampleEnglish: "Please check the schedule.",
        usageTip: "確認 becomes one of the most important BJT action words later.",
      },
      {
        id: "bridge-vocab-henkou",
        stage: "BRIDGE",
        japanese: "変更",
        reading: "へんこう",
        english: "change, modification",
        partOfSpeech: "noun/suru verb",
        difficulty: 3,
        sampleJapanese: "会議の時間を変更します。",
        sampleReading: "かいぎ の じかん を へんこうします。",
        sampleEnglish: "We will change the meeting time.",
        usageTip: "Use を with the thing being changed.",
      },
    ],
  },
  {
    id: "graded-vocab-n3",
    stage: "N3",
    title: "N3 reasoning words: hiragana support, no romaji",
    scaffoldNote:
      "N3 assumes kana comfort. Read the kanji with hiragana support, then use each word in a reasoning sentence.",
    cards: [
      {
        id: "n3-vocab-riyuu",
        stage: "N3",
        japanese: "理由",
        reading: "りゆう",
        english: "reason",
        partOfSpeech: "noun",
        difficulty: 3,
        sampleJapanese: "遅れた理由を説明しました。",
        sampleReading: "おくれた りゆう を せつめいしました。",
        sampleEnglish: "I explained the reason I was late.",
        usageTip: "理由 is a concrete reason; わけ can explain how the situation makes sense.",
      },
      {
        id: "n3-vocab-mokuteki",
        stage: "N3",
        japanese: "目的",
        reading: "もくてき",
        english: "purpose",
        partOfSpeech: "noun",
        difficulty: 3,
        sampleJapanese: "日本で働く目的があります。",
        sampleReading: "にほん で はたらく もくてき が あります。",
        sampleEnglish: "I have the goal of working in Japan.",
        usageTip: "Use this when thinking about ために.",
      },
      {
        id: "n3-vocab-eikyou",
        stage: "N3",
        japanese: "影響",
        reading: "えいきょう",
        english: "influence, effect",
        partOfSpeech: "noun/suru verb",
        difficulty: 4,
        sampleJapanese: "天気は売上に影響します。",
        sampleReading: "てんき は うりあげ に えいきょうします。",
        sampleEnglish: "Weather affects sales.",
        usageTip: "Use に for the thing affected.",
      },
      {
        id: "n3-vocab-joukyou",
        stage: "N3",
        japanese: "状況",
        reading: "じょうきょう",
        english: "situation",
        partOfSpeech: "noun",
        difficulty: 4,
        sampleJapanese: "状況を見て、判断します。",
        sampleReading: "じょうきょう を みて、はんだんします。",
        sampleEnglish: "We will look at the situation and decide.",
        usageTip: "Useful for summarizing problems without emotional wording.",
      },
    ],
  },
  {
    id: "graded-vocab-n2",
    stage: "N2",
    title: "N2 formal words: compound-first reading",
    scaffoldNote:
      "N2 vocabulary should be learned as compounds and report chunks. No romaji; use readings to confirm, then produce formal sentences.",
    cards: [
      {
        id: "n2-vocab-motoduite",
        stage: "N2",
        japanese: "基づいて",
        reading: "もとづいて",
        english: "based on",
        partOfSpeech: "grammar expression",
        difficulty: 4,
        sampleJapanese: "データに基づいて、計画を立てます。",
        sampleReading: "でーた に もとづいて、けいかく を たてます。",
        sampleEnglish: "We will make a plan based on the data.",
        usageTip: "Use this for evidence basis, not just any reason.",
      },
      {
        id: "n2-vocab-keikou",
        stage: "N2",
        japanese: "傾向",
        reading: "けいこう",
        english: "trend, tendency",
        partOfSpeech: "noun",
        difficulty: 4,
        sampleJapanese: "売上は増加する傾向があります。",
        sampleReading: "うりあげ は ぞうかする けいこう が あります。",
        sampleEnglish: "Sales tend to increase.",
        usageTip: "A very useful report word for charts and articles.",
      },
      {
        id: "n2-vocab-kadai",
        stage: "N2",
        japanese: "課題",
        reading: "かだい",
        english: "issue, task, challenge",
        partOfSpeech: "noun",
        difficulty: 4,
        sampleJapanese: "今後の課題は人材の確保です。",
        sampleReading: "こんご の かだい は じんざい の かくほ です。",
        sampleEnglish: "The future challenge is securing personnel.",
        usageTip: "Use 課題 for formal problem framing.",
      },
      {
        id: "n2-vocab-taisaku",
        stage: "N2",
        japanese: "対策",
        reading: "たいさく",
        english: "countermeasure",
        partOfSpeech: "noun",
        difficulty: 5,
        sampleJapanese: "早めに対策を考える必要があります。",
        sampleReading: "はやめ に たいさく を かんがえる ひつよう が あります。",
        sampleEnglish: "It is necessary to think of countermeasures early.",
        usageTip: "Pair 課題 with 対策 for formal problem-solution writing.",
      },
    ],
  },
  {
    id: "graded-vocab-bjt",
    stage: "BJT_400",
    title: "BJT workplace words: no romaji, action-frame mastery",
    scaffoldNote:
      "BJT vocabulary is learned as workplace action frames. Readings are provided, but the real target is choosing the right response under context pressure.",
    cards: [
      {
        id: "bjt-vocab-moushiwake",
        stage: "BJT_400",
        japanese: "申し訳ございません",
        reading: "もうしわけございません",
        english: "I sincerely apologize",
        partOfSpeech: "fixed business phrase",
        difficulty: 3,
        sampleJapanese: "申し訳ございません。確認のうえ、ご連絡いたします。",
        sampleReading: "もうしわけございません。かくにん の うえ、ごれんらくいたします。",
        sampleEnglish: "I sincerely apologize. After checking, I will contact you.",
        usageTip: "Use for customer-facing apology before next action.",
      },
      {
        id: "bjt-vocab-taiou",
        stage: "BJT_400",
        japanese: "対応",
        reading: "たいおう",
        english: "response, handling",
        partOfSpeech: "noun/suru verb",
        difficulty: 4,
        sampleJapanese: "早急に対応いたします。",
        sampleReading: "そうきゅう に たいおういたします。",
        sampleEnglish: "We will handle it promptly.",
        usageTip: "対応いたします sounds more owned and professional than します alone.",
      },
      {
        id: "bjt-vocab-zaiko",
        stage: "BJT_400",
        japanese: "在庫",
        reading: "ざいこ",
        english: "inventory",
        partOfSpeech: "noun",
        difficulty: 4,
        sampleJapanese: "売上の増加に伴って、在庫を増やす必要があります。",
        sampleReading: "うりあげ の ぞうか に ともなって、ざいこ を ふやす ひつよう が あります。",
        sampleEnglish: "As sales increase, it is necessary to increase inventory.",
        usageTip: "Great chart-response word because it turns data into action.",
      },
      {
        id: "bjt-vocab-gorenraku",
        stage: "BJT_400",
        japanese: "ご連絡いたします",
        reading: "ごれんらくいたします",
        english: "I will contact you",
        partOfSpeech: "humble phrase",
        difficulty: 4,
        sampleJapanese: "本日中にご連絡いたします。",
        sampleReading: "ほんじつちゅう に ごれんらくいたします。",
        sampleEnglish: "I will contact you today.",
        usageTip: "Add a deadline before this phrase for a complete business promise.",
      },
    ],
  },
];

const intensiveGradedVocabDecks: GradedVocabDeck[] = [
  {
    id: "graded-vocab-n5-daily-verb-ladder",
    stage: "N5",
    title: "N5 daily verb ladder: tiny sentences first",
    scaffoldNote:
      "More N5 words with full romaji support. Each card is meant to become one spoken sentence before it becomes a flashcard.",
    cards: [
      {
        id: "n5-extra-tabemasu",
        stage: "N5",
        japanese: "食べます",
        reading: "たべます",
        romaji: "tabemasu",
        english: "eat",
        partOfSpeech: "verb",
        category: "daily verbs",
        romajiPhase: "full",
        difficulty: 1,
        sampleJapanese: "朝ご飯を食べます。",
        sampleReading: "あさごはん を たべます。",
        sampleRomaji: "asagohan o tabemasu.",
        sampleEnglish: "I eat breakfast.",
        usageTip: "Food receives the action, so it usually takes を.",
        collocations: ["ご飯を食べます", "パンを食べます", "昼ご飯を食べます"],
        englishSpeakerHint: "Do not say 食べますご飯. The object comes before the verb.",
        productionPrompt: "Say: I eat bread.",
      },
      {
        id: "n5-extra-kaimasu",
        stage: "N5",
        japanese: "買います",
        reading: "かいます",
        romaji: "kaimasu",
        english: "buy",
        partOfSpeech: "verb",
        category: "daily verbs",
        romajiPhase: "full",
        difficulty: 1,
        sampleJapanese: "店で水を買います。",
        sampleReading: "みせ で みず を かいます。",
        sampleRomaji: "mise de mizu o kaimasu.",
        sampleEnglish: "I buy water at the store.",
        usageTip: "で marks the action scene; を marks what you buy.",
        collocations: ["水を買います", "本を買います", "店で買います"],
        productionPrompt: "Say: I buy a book at the store.",
      },
      {
        id: "n5-extra-kakimasu",
        stage: "N5",
        japanese: "書きます",
        reading: "かきます",
        romaji: "kakimasu",
        english: "write",
        partOfSpeech: "verb",
        category: "daily verbs",
        romajiPhase: "full",
        difficulty: 2,
        sampleJapanese: "名前を書いてください。",
        sampleReading: "なまえ を かいて ください。",
        sampleRomaji: "namae o kaite kudasai.",
        sampleEnglish: "Please write your name.",
        usageTip: "書いて is te-form. It hooks into ください for a request.",
        collocations: ["名前を書く", "漢字を書く", "メールを書く"],
        mistakeTrap: "書いてください is a request. 書きます is a statement.",
        productionPrompt: "Say: Please write kanji.",
      },
      {
        id: "n5-extra-aemasu",
        stage: "N5",
        japanese: "会います",
        reading: "あいます",
        romaji: "aimasu",
        english: "meet",
        partOfSpeech: "verb",
        category: "people",
        romajiPhase: "full",
        difficulty: 2,
        sampleJapanese: "明日、友だちに会います。",
        sampleReading: "あした、ともだち に あいます。",
        sampleRomaji: "ashita, tomodachi ni aimasu.",
        sampleEnglish: "Tomorrow, I will meet a friend.",
        usageTip: "The person you meet is usually marked with に.",
        collocations: ["友だちに会う", "先生に会う", "駅で会う"],
        englishSpeakerHint: "English uses meet + person directly. Japanese often points to the person with に.",
        productionPrompt: "Say: I meet my teacher at school.",
      },
    ],
  },
  {
    id: "graded-vocab-slang-safe-recognition",
    stage: "SLANG_KANSAI",
    title: "Slang/Kansai recognition: know it, then convert it",
    scaffoldNote:
      "These cards are for recognition and register conversion. The active-output line is usually the safer standard replacement.",
    cards: [
      {
        id: "slang-extra-toriaezu",
        stage: "SLANG_KANSAI",
        japanese: "とりあえず",
        reading: "とりあえず",
        english: "for now; first of all",
        partOfSpeech: "adverb",
        category: "casual planning",
        romajiPhase: "fading",
        difficulty: 2,
        sampleJapanese: "とりあえず、水を飲もう。",
        sampleReading: "とりあえず、みず を のもう。",
        sampleRomaji: "toriaezu, mizu o nomou.",
        sampleEnglish: "For now, let's drink water.",
        usageTip: "Very common in casual and workplace speech, but watch the tone.",
        collocations: ["とりあえず確認する", "とりあえず行く", "とりあえず待つ"],
        englishSpeakerHint: "It softens action order: do this first, decide the rest later.",
      },
      {
        id: "slang-extra-bimyou",
        stage: "SLANG_KANSAI",
        japanese: "微妙",
        reading: "びみょう",
        english: "iffy; not great; hard to say",
        partOfSpeech: "な-adjective",
        category: "casual evaluation",
        romajiPhase: "fading",
        difficulty: 2,
        sampleJapanese: "この案はちょっと微妙です。",
        sampleReading: "この あん は ちょっと びみょう です。",
        sampleRomaji: "kono an wa chotto bimyou desu.",
        sampleEnglish: "This proposal is a little iffy.",
        usageTip: "Useful recognition word. For business, explain the concrete concern after it.",
        collocations: ["微妙な感じ", "ちょっと微妙", "微妙です"],
        mistakeTrap: "It does not mean subtle in most casual reactions.",
      },
      {
        id: "kansai-extra-ookini",
        stage: "SLANG_KANSAI",
        japanese: "おおきに",
        reading: "おおきに",
        english: "thanks (Kansai)",
        partOfSpeech: "dialect phrase",
        category: "Kansai",
        romajiPhase: "fading",
        difficulty: 2,
        sampleJapanese: "おおきに、助かったわ。",
        sampleReading: "おおきに、たすかった わ。",
        sampleEnglish: "Thanks, that helped.",
        usageTip: "Recognize it in Kansai contexts. Standard active replacement: ありがとうございます.",
        collocations: ["おおきに", "ほんまおおきに", "おおきに助かりました"],
        productionPrompt: "Convert to standard polite Japanese.",
      },
      {
        id: "kansai-extra-shiran",
        stage: "SLANG_KANSAI",
        japanese: "知らん",
        reading: "しらん",
        english: "I do not know (casual/Kansai-flavored)",
        partOfSpeech: "casual negative",
        category: "Kansai",
        romajiPhase: "fading",
        difficulty: 2,
        sampleJapanese: "それは知らん。",
        sampleReading: "それ は しらん。",
        sampleEnglish: "I don't know about that.",
        usageTip: "Understand it, but use 知りません in polite output.",
        collocations: ["知らんけど", "知らんかった", "それは知らん"],
        mistakeTrap: "知らんけど can soften or disclaim casually, but it is not business-safe.",
      },
    ],
  },
  {
    id: "graded-vocab-n4-control-expansion",
    stage: "N4",
    title: "N4 control vocabulary: reasons, help, and ability",
    scaffoldNote:
      "N4 keeps occasional romaji only as a bridge. The main reading line is now the training target.",
    cards: [
      {
        id: "n4-extra-yotei",
        stage: "N4",
        japanese: "予定",
        reading: "よてい",
        romaji: "yotei",
        english: "plan; schedule",
        partOfSpeech: "noun",
        category: "scheduling",
        romajiPhase: "fading",
        difficulty: 2,
        sampleJapanese: "明日の予定を確認します。",
        sampleReading: "あした の よてい を かくにんします。",
        sampleRomaji: "ashita no yotei o kakunin shimasu.",
        sampleEnglish: "I will check tomorrow's schedule.",
        usageTip: "予定 is the schedule object; 確認します is the action.",
        collocations: ["予定がある", "予定を確認する", "予定を変更する"],
      },
      {
        id: "n4-extra-muridesu",
        stage: "N4",
        japanese: "無理",
        reading: "むり",
        english: "impossible; unreasonable",
        partOfSpeech: "な-adjective/noun",
        category: "constraints",
        romajiPhase: "fading",
        difficulty: 2,
        sampleJapanese: "今日は無理なので、明日お願いします。",
        sampleReading: "きょう は むり なので、あした おねがいします。",
        sampleEnglish: "Today is not possible, so tomorrow please.",
        usageTip: "Add ので and an alternative to avoid sounding blunt.",
        collocations: ["無理です", "無理なので", "無理をしない"],
        mistakeTrap: "A bare 無理です can sound abrupt. Give a reason or alternative.",
      },
      {
        id: "n4-extra-tetsudau",
        stage: "N4",
        japanese: "手伝う",
        reading: "てつだう",
        english: "help",
        partOfSpeech: "verb",
        category: "help direction",
        romajiPhase: "fading",
        difficulty: 3,
        sampleJapanese: "友だちが手伝ってくれました。",
        sampleReading: "ともだち が てつだって くれました。",
        sampleEnglish: "My friend helped me.",
        usageTip: "くれました means the help came toward you/your side.",
        collocations: ["手伝ってください", "手伝ってくれる", "手伝ってもらう"],
        englishSpeakerHint: "Track direction: who benefits from the help?",
      },
      {
        id: "n4-extra-shoukai",
        stage: "N4",
        japanese: "紹介する",
        reading: "しょうかいする",
        english: "introduce",
        partOfSpeech: "suru verb",
        category: "social actions",
        romajiPhase: "none",
        difficulty: 3,
        sampleJapanese: "友だちを先生に紹介しました。",
        sampleReading: "ともだち を せんせい に しょうかいしました。",
        sampleEnglish: "I introduced my friend to the teacher.",
        usageTip: "を marks the person introduced; に points to the person receiving the introduction.",
        collocations: ["友だちを紹介する", "会社を紹介する", "自己紹介"],
      },
    ],
  },
  {
    id: "graded-vocab-bridge-logic-expansion",
    stage: "BRIDGE",
    title: "Bridge connector vocabulary: paragraph handles",
    scaffoldNote:
      "These words are handles for real reading. Learn what job each word performs before memorizing the English gloss.",
    cards: [
      {
        id: "bridge-extra-ippo",
        stage: "BRIDGE",
        japanese: "一方で",
        reading: "いっぽうで",
        english: "on the other hand; meanwhile",
        partOfSpeech: "connector",
        category: "argument flow",
        romajiPhase: "none",
        difficulty: 3,
        sampleJapanese: "便利な一方で、費用が高いです。",
        sampleReading: "べんり な いっぽうで、ひよう が たかい です。",
        sampleEnglish: "It is convenient, but on the other hand, the cost is high.",
        usageTip: "Use it to hold two true sides at once.",
        collocations: ["便利な一方で", "増える一方で", "必要な一方で"],
      },
      {
        id: "bridge-extra-kekka",
        stage: "BRIDGE",
        japanese: "結果",
        reading: "けっか",
        english: "result",
        partOfSpeech: "noun",
        category: "argument flow",
        romajiPhase: "none",
        difficulty: 3,
        sampleJapanese: "アンケートの結果を確認します。",
        sampleReading: "あんけーと の けっか を かくにんします。",
        sampleEnglish: "I will check the survey results.",
        usageTip: "Results become evidence for the next decision.",
        collocations: ["結果を見る", "調査結果", "結果として"],
      },
      {
        id: "bridge-extra-mondaiten",
        stage: "BRIDGE",
        japanese: "問題点",
        reading: "もんだいてん",
        english: "problem point; issue",
        partOfSpeech: "noun",
        category: "task reading",
        romajiPhase: "none",
        difficulty: 3,
        sampleJapanese: "まず問題点を整理しましょう。",
        sampleReading: "まず もんだいてん を せいりしましょう。",
        sampleEnglish: "First, let's organize the problem points.",
        usageTip: "A practical bridge word for extracting the task from a passage.",
        collocations: ["問題点を整理する", "問題点を見つける", "問題点がある"],
      },
      {
        id: "bridge-extra-taisho",
        stage: "BRIDGE",
        japanese: "対象",
        reading: "たいしょう",
        english: "target; subject",
        partOfSpeech: "noun",
        category: "task reading",
        romajiPhase: "none",
        difficulty: 3,
        sampleJapanese: "この調査の対象は学生です。",
        sampleReading: "この ちょうさ の たいしょう は がくせい です。",
        sampleEnglish: "The target of this survey is students.",
        usageTip: "Useful for reading survey, chart, and report language.",
        collocations: ["対象者", "調査対象", "対象になる"],
      },
    ],
  },
  {
    id: "graded-vocab-n3-reasoning-expansion",
    stage: "N3",
    title: "N3 reasoning vocabulary: explain why and what follows",
    scaffoldNote:
      "N3 vocabulary should help you explain situations, not just name objects.",
    cards: [
      {
        id: "n3-extra-mokuteki",
        stage: "N3",
        japanese: "目的",
        reading: "もくてき",
        english: "purpose; objective",
        partOfSpeech: "noun",
        category: "reasoning",
        romajiPhase: "none",
        difficulty: 3,
        sampleJapanese: "この練習の目的は、自然に話せるようになることです。",
        sampleReading: "この れんしゅう の もくてき は、しぜん に はなせる ように なる こと です。",
        sampleEnglish: "The purpose of this practice is to become able to speak naturally.",
        usageTip: "Pair with ようになる for ability-state goals.",
        collocations: ["目的がある", "目的のために", "練習の目的"],
      },
      {
        id: "n3-extra-joukyou",
        stage: "N3",
        japanese: "状況",
        reading: "じょうきょう",
        english: "situation; status",
        partOfSpeech: "noun",
        category: "reasoning",
        romajiPhase: "none",
        difficulty: 3,
        sampleJapanese: "状況によって、答えが変わります。",
        sampleReading: "じょうきょう に よって、こたえ が かわります。",
        sampleEnglish: "The answer changes depending on the situation.",
        usageTip: "に よって becomes powerful when explaining variable outcomes.",
        collocations: ["状況によって", "状況を確認する", "現在の状況"],
      },
      {
        id: "n3-extra-eikyou",
        stage: "N3",
        japanese: "影響",
        reading: "えいきょう",
        english: "influence; effect",
        partOfSpeech: "noun/suru verb",
        category: "cause effect",
        romajiPhase: "none",
        difficulty: 4,
        sampleJapanese: "天気は売上に影響します。",
        sampleReading: "てんき は うりあげ に えいきょうします。",
        sampleEnglish: "The weather affects sales.",
        usageTip: "Good bridge into N2/BJT because it links causes and business outcomes.",
        collocations: ["影響がある", "影響する", "大きな影響"],
      },
      {
        id: "n3-extra-kaiketsu",
        stage: "N3",
        japanese: "解決",
        reading: "かいけつ",
        english: "solution; resolve",
        partOfSpeech: "noun/suru verb",
        category: "problem solving",
        romajiPhase: "none",
        difficulty: 4,
        sampleJapanese: "問題を解決するために、原因を調べます。",
        sampleReading: "もんだい を かいけつする ために、げんいん を しらべます。",
        sampleEnglish: "To solve the problem, I will investigate the cause.",
        usageTip: "Use ために when the action is an intentional goal.",
        collocations: ["問題を解決する", "解決方法", "解決できる"],
      },
    ],
  },
  {
    id: "graded-vocab-n2-formal-expansion",
    stage: "N2",
    title: "N2 formal vocabulary: reports, risk, and policy",
    scaffoldNote:
      "N2 vocabulary should make written Japanese compact. Learn the noun phrase and the connector it commonly appears with.",
    cards: [
      {
        id: "n2-extra-houshin",
        stage: "N2",
        japanese: "方針",
        reading: "ほうしん",
        english: "policy; course of action",
        partOfSpeech: "noun",
        category: "formal reports",
        romajiPhase: "none",
        difficulty: 4,
        sampleJapanese: "調査結果に基づいて、方針を見直します。",
        sampleReading: "ちょうさけっか に もとづいて、ほうしん を みなおします。",
        sampleEnglish: "Based on the survey results, we will review the policy.",
        usageTip: "方針 pairs naturally with に基づいて and 見直す.",
        collocations: ["方針を決める", "方針を見直す", "会社の方針"],
      },
      {
        id: "n2-extra-kadai",
        stage: "N2",
        japanese: "課題",
        reading: "かだい",
        english: "issue; task; challenge",
        partOfSpeech: "noun",
        category: "formal reports",
        romajiPhase: "none",
        difficulty: 4,
        sampleJapanese: "今後の課題は、品質を維持することです。",
        sampleReading: "こんご の かだい は、ひんしつ を いじする こと です。",
        sampleEnglish: "The future challenge is maintaining quality.",
        usageTip: "課題 is report-friendly because it names what must be solved next.",
        collocations: ["今後の課題", "課題を解決する", "大きな課題"],
      },
      {
        id: "n2-extra-ijisuru",
        stage: "N2",
        japanese: "維持する",
        reading: "いじする",
        english: "maintain",
        partOfSpeech: "suru verb",
        category: "formal reports",
        romajiPhase: "none",
        difficulty: 4,
        sampleJapanese: "サービスの質を維持する必要があります。",
        sampleReading: "さーびす の しつ を いじする ひつよう が あります。",
        sampleEnglish: "It is necessary to maintain service quality.",
        usageTip: "Useful with 必要がある and べき in formal recommendations.",
        collocations: ["品質を維持する", "関係を維持する", "現状を維持する"],
      },
      {
        id: "n2-extra-risk",
        stage: "N2",
        japanese: "恐れがある",
        reading: "おそれ が ある",
        english: "there is a risk that",
        partOfSpeech: "formal phrase",
        category: "risk",
        romajiPhase: "none",
        difficulty: 5,
        sampleJapanese: "このままでは、納期に遅れる恐れがあります。",
        sampleReading: "このまま では、のうき に おくれる おそれ が あります。",
        sampleEnglish: "At this rate, there is a risk that we will miss the delivery deadline.",
        usageTip: "A formal risk phrase. Similar function to かねない, but more explicit.",
        collocations: ["遅れる恐れがある", "悪化する恐れがある", "影響する恐れがある"],
      },
    ],
  },
  {
    id: "graded-vocab-bjt-workplace-expansion",
    stage: "BJT_400",
    title: "BJT workplace vocabulary: service recovery and decisions",
    scaffoldNote:
      "BJT vocabulary should be practiced as response moves: apologize, check, propose, report, and commit to a deadline.",
    cards: [
      {
        id: "bjt-extra-honjituchuu",
        stage: "BJT_400",
        japanese: "本日中",
        reading: "ほんじつちゅう",
        english: "by the end of today",
        partOfSpeech: "time phrase",
        category: "deadlines",
        romajiPhase: "none",
        difficulty: 4,
        sampleJapanese: "本日中にご連絡いたします。",
        sampleReading: "ほんじつちゅう に ごれんらくいたします。",
        sampleEnglish: "I will contact you by the end of today.",
        usageTip: "A deadline turns a vague apology into a business-safe promise.",
        collocations: ["本日中に確認する", "本日中に送付する", "本日中にご連絡する"],
      },
      {
        id: "bjt-extra-tantousha",
        stage: "BJT_400",
        japanese: "担当者",
        reading: "たんとうしゃ",
        english: "person in charge",
        partOfSpeech: "noun",
        category: "workplace roles",
        romajiPhase: "none",
        difficulty: 4,
        sampleJapanese: "担当者に確認いたします。",
        sampleReading: "たんとうしゃ に かくにんいたします。",
        sampleEnglish: "I will check with the person in charge.",
        usageTip: "Use this when you need to avoid inventing information.",
        collocations: ["担当者に確認する", "担当者が不在", "担当者から連絡する"],
      },
      {
        id: "bjt-extra-soufu",
        stage: "BJT_400",
        japanese: "送付する",
        reading: "そうふする",
        english: "send; forward documents",
        partOfSpeech: "suru verb",
        category: "business actions",
        romajiPhase: "none",
        difficulty: 4,
        sampleJapanese: "資料をメールで送付いたします。",
        sampleReading: "しりょう を めーる で そうふいたします。",
        sampleEnglish: "I will send the materials by email.",
        usageTip: "More businesslike than 送ります for documents.",
        collocations: ["資料を送付する", "メールで送付する", "送付いたします"],
      },
      {
        id: "bjt-extra-kentou",
        stage: "BJT_400",
        japanese: "検討する",
        reading: "けんとうする",
        english: "consider; examine",
        partOfSpeech: "suru verb",
        category: "decisions",
        romajiPhase: "none",
        difficulty: 4,
        sampleJapanese: "新しい提案を検討いたします。",
        sampleReading: "あたらしい ていあん を けんとういたします。",
        sampleEnglish: "We will consider the new proposal.",
        usageTip: "Useful when you cannot accept immediately but need a professional next step.",
        collocations: ["提案を検討する", "対応を検討する", "検討いたします"],
      },
    ],
  },
];

const allSupplementalGradedVocabDecks = [
  ...supplementalGradedVocabDecks,
  ...intensiveGradedVocabDecks,
];

const mergedGradedVocabDecks: GradedVocabDeck[] = [
  ...baseGradedVocabDecks.map((deck) => {
    const supplementalCards = allSupplementalGradedVocabDecks
      .filter((supplementalDeck) => supplementalDeck.stage === deck.stage)
      .flatMap((supplementalDeck) => supplementalDeck.cards);

    return {
      ...deck,
      cards: [...deck.cards, ...supplementalCards],
    };
  }),
  ...allSupplementalGradedVocabDecks.filter(
    (supplementalDeck) =>
      !baseGradedVocabDecks.some((deck) => deck.stage === supplementalDeck.stage),
  ),
];

const gradedVocabStageOrder: LearningStage[] = [
  "N5",
  "SLANG_KANSAI",
  "N4",
  "BRIDGE",
  "N3",
  "N2",
  "BJT_400",
];

export const gradedVocabDecks: GradedVocabDeck[] = gradedVocabStageOrder.flatMap((stage) =>
  mergedGradedVocabDecks.filter((deck) => deck.stage === stage),
);
