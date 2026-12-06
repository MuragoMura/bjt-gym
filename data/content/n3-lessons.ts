import type { LessonExample, LessonPoint, LessonExercise } from "./n5-lessons";

export type N3Lesson = {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  points: LessonPoint[];
  exercises: LessonExercise[];
};

export const N3_LESSONS: N3Lesson[] = [
  {
    id: "n3-lesson-1",
    number: 1,
    title: "About and Regarding: について, にとって, に対して",
    subtitle: "How to express perspectives and topics in intermediate Japanese",
    points: [
      {
        title: "～について (about / regarding)",
        pattern: "Noun + について",
        explanation: "Introduces the topic of discussion or thought. Similar to the English 'about'. When modifying a noun, it becomes についての.",
        examples: [
          { ja: "日本の歴史について話しましょう。", reading: "にほんのれきしについて はなしましょう。", en: "Let's talk about Japanese history." },
          { ja: "環境についての本を読んでいる。", reading: "かんきょうについての ほんを よんでいる。", en: "I'm reading a book about the environment." }
        ]
      },
      {
        title: "～にとって (for / from the perspective of)",
        pattern: "Noun + にとって",
        explanation: "Indicates a point of view or what something means TO someone. English speakers often confuse this with について. Remember: にとって is for perspectives/evaluations (important, difficult), while について is for topics of discussion.",
        examples: [
          { ja: "私にとって家族は何より大切です。", reading: "わたしにとって かぞくは なにより たいせつです。", en: "For me, family is more important than anything." },
          { ja: "外国人にとって漢字は難しい。", reading: "がいこくじんにとって かんじは むずかしい。", en: "For foreigners, kanji is difficult." }
        ]
      },
      {
        title: "～に対して (towards / against / in contrast to)",
        pattern: "Noun + に対して",
        explanation: "Expresses an action or attitude directed towards a target, or a clear contrast between two things.",
        examples: [
          { ja: "お客様に対しては丁寧な言葉を使いなさい。", reading: "おきゃくさまにたいしては ていねいな ことばを つかいなさい。", en: "Use polite language towards customers." },
          { ja: "兄が活発なのに対して、弟はおとなしい。", reading: "あにが かっぱつなの にたいして、おとうとは おとなしい。", en: "In contrast to the active older brother, the younger brother is quiet." }
        ]
      }
    ],
    exercises: [
      {
        kind: "fill-blank",
        promptJa: "この問題___何か意見はありますか。",
        promptEn: "Do you have any opinions about this issue?",
        answer: "について",
        hints: ["について", "にとって", "に対して"],
        explanationEn: "Use について because it's the topic of discussion."
      },
      {
        kind: "choice",
        promptJa: "子供___遊びは勉強と同じくらい重要だ。",
        promptEn: "For children, play is just as important as study.",
        choices: ["について", "にとって", "に対して", "により"],
        correctIndex: 1,
        explanationEn: "Use にとって because it expresses a perspective or evaluation of importance."
      },
      {
        kind: "translate",
        en: "I'm reading a book about the environment.",
        answerJa: "環境についての本を読んでいる。",
        answerReading: "かんきょうについてのほんをよんでいる。"
      }
    ]
  },
  {
    id: "n3-lesson-2",
    number: 2,
    title: "Purpose and Control: ために vs ように",
    subtitle: "Understanding volition in Japanese purpose clauses",
    points: [
      {
        title: "～ために (in order to - Direct Control)",
        pattern: "Verb (dictionary form) / Noun + の + ために",
        explanation: "Used when the subject has direct control (volition) over the outcome. The subject of both clauses must be the same.",
        examples: [
          { ja: "留学するために、お金を貯めている。", reading: "りゅうがくするために、おかねを ためている。", en: "I'm saving money in order to study abroad." },
          { ja: "健康のために、毎日走っています。", reading: "けんこうのために、まいにち はしっています。", en: "I run every day for my health." }
        ]
      },
      {
        title: "～ように (so that - Indirect/No Control)",
        pattern: "Verb (potential / non-volitional / negative) + ように",
        explanation: "Used when the outcome is not under direct control, such as with potential verbs (can do), negative verbs (not forget), or when the subjects of the two clauses are different.",
        examples: [
          { ja: "後ろの人にも聞こえるように大きな声で話してください。", reading: "うしろのひとにも きこえるように おおきなこえで はなしてください。", en: "Please speak loudly so that the people in the back can hear." },
          { ja: "忘れないようにメモしておきます。", reading: "わすれないように メモしておきます。", en: "I'll take notes so I don't forget." }
        ]
      }
    ],
    exercises: [
      {
        kind: "fill-blank",
        promptJa: "合格できる___毎日勉強しています。",
        promptEn: "I study every day so that I can pass.",
        answer: "ように",
        hints: ["ために", "ように", "から", "ので"],
        explanationEn: "Because 合格できる is a potential verb (ability), we use ように."
      },
      {
        kind: "choice",
        promptJa: "新しい車を買う___、貯金しています。",
        promptEn: "I'm saving money in order to buy a new car.",
        choices: ["ように", "ために", "せいで", "おかげで"],
        correctIndex: 1,
        explanationEn: "Buying a car is an action under direct control, so use ために."
      },
      {
        kind: "translate",
        en: "I'll take notes so I don't forget.",
        answerJa: "忘れないようにメモしておきます。",
        answerReading: "わすれないようにメモしておきます。"
      }
    ]
  },
  {
    id: "n3-lesson-3",
    number: 3,
    title: "Reason and Blame: せいで vs おかげで",
    subtitle: "How to express positive and negative causes",
    points: [
      {
        title: "～せいで (because of - Negative)",
        pattern: "Plain form / Noun + の + せいで",
        explanation: "Used to assign blame or attribute a negative outcome to a cause. The result is always negative or unwanted.",
        examples: [
          { ja: "雨が降ったせいで、試合が中止になった。", reading: "あめがふったせいで、しあいが ちゅうしになった。", en: "Because of the rain, the match was canceled." },
          { ja: "あなたのせいで遅刻した。", reading: "あなたのせいで ちこくした。", en: "I was late because of you." }
        ]
      },
      {
        title: "～おかげで (thanks to - Positive)",
        pattern: "Plain form / Noun + の + おかげで",
        explanation: "Expresses gratitude for a positive outcome. The opposite of せいで. The result is always positive.",
        examples: [
          { ja: "先生のおかげで、試験に合格しました。", reading: "せんせいのおかげで、しけんに ごうかくしました。", en: "Thanks to my teacher, I passed the exam." },
          { ja: "薬を飲んだおかげで、すぐに治った。", reading: "くすりをのんだおかげで、すぐに なおった。", en: "Thanks to taking the medicine, I recovered quickly." }
        ]
      }
    ],
    exercises: [
      {
        kind: "choice",
        promptJa: "天気がよかった___、ピクニックが楽しかった。",
        promptEn: "Thanks to the good weather, the picnic was fun.",
        choices: ["せいで", "ために", "おかげで", "ように"],
        correctIndex: 2,
        explanationEn: "It is a positive outcome, so we use おかげで (thanks to)."
      },
      {
        kind: "fill-blank",
        promptJa: "寝不足の___か、頭が痛い。",
        promptEn: "Perhaps because of lack of sleep, I have a headache.",
        answer: "せい",
        hints: ["おかげ", "せい", "ため"],
        explanationEn: "A headache is a negative outcome, so we use せい."
      },
      {
        kind: "translate",
        en: "Because of the rain, the match was canceled.",
        answerJa: "雨が降ったせいで、試合が中止になった。",
        answerReading: "あめがふったせいで、しあいがちゅうしになった。"
      }
    ]
  }
];
