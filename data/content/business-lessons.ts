import type { LessonPoint, LessonExercise } from "./n5-lessons";

export type BusinessLesson = {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  points: LessonPoint[];
  exercises: LessonExercise[];
};

export const BUSINESS_LESSONS: BusinessLesson[] = [
  {
    id: "business-lesson-1",
    number: 1,
    title: "The Business Cushion: Softening the Blow",
    subtitle: "How to say 'no' or deliver bad news in Japanese business settings",
    points: [
      {
        title: "The Cushion Formula",
        pattern: "Cushion Phrase + Reason + Next Action / Alternative",
        explanation: "In Japanese business, a direct 'No' or 'We can't do that' sounds harsh. Instead, English speakers should use a 'cushion' word, state the reason gently, and offer a next action. Instead of 'I can't go', use 'I'm sorry, but because of X, I cannot go. Could we do tomorrow?'",
        examples: [
          { ja: "申し訳ございません。あいにく在庫が切れておりまして、来週の入荷をお待ちいただけますでしょうか。", reading: "もうしわけございません。あいにく ざいこが きれておりまして、らいしゅうの にゅうかを おまちいただけますでしょうか。", en: "I am very sorry. Unfortunately, it is out of stock. Could you wait for the restock next week?" },
          { ja: "恐れ入りますが、もう一度お名前をお伺いしてもよろしいでしょうか。", reading: "おそれいりますが、もういちど おなまえを おうかがいしても よろしいでしょうか。", en: "I'm sorry to trouble you, but may I ask your name once more?" }
        ]
      },
      {
        title: "Common Cushion Phrases",
        explanation: "These phrases don't add facts; they add social lubrication. Memorize them to start difficult sentences.",
        examples: [
          { ja: "恐れ入りますが", reading: "おそれいりますが", en: "I'm sorry to trouble you, but..." },
          { ja: "お手数をおかけしますが", reading: "おてすうを おかけしますが", en: "Sorry for the inconvenience, but..." },
          { ja: "あいにくですが", reading: "あいにくですが", en: "Unfortunately..." }
        ]
      }
    ],
    exercises: [
      {
        kind: "choice",
        promptJa: "___、その日は予定が入っております。",
        promptEn: "Unfortunately, I have plans on that day.",
        choices: ["すみません", "あいにくですが", "ダメですが", "できないですが"],
        correctIndex: 1,
        explanationEn: "In business, 'あいにくですが' is the proper cushion for declining an invitation or request due to a schedule conflict."
      },
      {
        kind: "fill-blank",
        promptJa: "お___をおかけしますが、よろしくお願いします。",
        promptEn: "Sorry for the inconvenience, but I appreciate your help.",
        answer: "手数",
        hints: ["手数", "時間", "迷惑", "金"],
        explanationEn: "お手数をおかけする (to cause trouble/inconvenience) is a standard business phrase."
      },
      {
        kind: "translate",
        en: "I'm sorry to trouble you, but could you say it once more?",
        answerJa: "恐れ入りますが、もう一度お願いします。",
        answerReading: "おそれいりますが、もういちどおねがいします。"
      }
    ]
  },
  {
    id: "business-lesson-2",
    number: 2,
    title: "Chart Interpretation for the BJT",
    subtitle: "Describing trends and proposing actions",
    points: [
      {
        title: "BJT Chart Answer Structure",
        pattern: "Trend/Data Point + Cause/Context + Proposed Business Action",
        explanation: "In the Business Japanese Test (BJT), simply describing a chart is not enough. You must state the trend, the reason for it, and what the company should do next. This requires using vocabulary like 増加 (increase), 減少 (decrease), and べきです (should do).",
        examples: [
          { ja: "売上が急増しているため、生産ラインを拡大するべきです。", reading: "うりあげが きゅうぞうしているため、せいさんラインを かくだいするべきです。", en: "Because sales are rapidly increasing, we should expand the production line." },
          { ja: "若者の割合が減少傾向にあります。若者向けのキャンペーンを見直す必要があります。", reading: "わかものの わりあいが げんしょうけいこうに あります。わかものむけの キャンペーンを みなおす ひつようがあります。", en: "The proportion of young people is on a downward trend. We need to review our campaign aimed at young people." }
        ]
      },
      {
        title: "Essential Chart Vocabulary",
        explanation: "Knowing the nouns and verbs for charts is critical for BJT Part II and Part III.",
        examples: [
          { ja: "横ばい", reading: "よこばい", en: "Flat / leveling off" },
          { ja: "前年比", reading: "ぜんねんひ", en: "Year-on-year comparison" },
          { ja: "推移", reading: "すいい", en: "Trend / transition" }
        ]
      }
    ],
    exercises: [
      {
        kind: "choice",
        promptJa: "売上は前年比10%増と、順調に___しています。",
        promptEn: "Sales are smoothly transitioning at a 10% year-on-year increase.",
        choices: ["横ばい", "推移", "減少", "下落"],
        correctIndex: 1,
        explanationEn: "推移 (suii) means 'transition' or 'trend', often used with 順調に (smoothly) to describe data over time."
      },
      {
        kind: "fill-blank",
        promptJa: "需要は___で推移しています。",
        promptEn: "Demand is leveling off (flat).",
        answer: "横ばい",
        hints: ["ピーク", "横ばい", "急増", "減少"],
        explanationEn: "横ばい means flat or leveling off, describing a line graph that goes horizontally."
      },
      {
        kind: "translate",
        en: "Because sales increased, we should increase inventory.",
        answerJa: "売上が増加したため、在庫を増やすべきです。",
        answerReading: "うりあげがぞうかしたため、ざいこをふやすべきです。"
      }
    ]
  },
  {
    id: "business-lesson-3",
    number: 3,
    title: "Keigo Direction: The Vertical Arrow",
    subtitle: "Understanding who is doing the action to choose Sonkeigo or Kenjougo",
    points: [
      {
        title: "The Vertical Direction Rule",
        explanation: "English speakers often use respectful language (Sonkeigo) for their own actions because it sounds 'more polite'. This is a major error. Keigo is about direction. Raise the customer/boss with Sonkeigo (↑). Lower yourself with Kenjougo (↓) when your action is directed toward them.",
        examples: [
          { ja: "社長がご覧になります。", reading: "しゃちょうが ごらんになります。", en: "The president will look at it. (↑ Sonkeigo for their action)" },
          { ja: "私が拝見します。", reading: "わたしが はいけんします。", en: "I will look at it. (↓ Kenjougo for your action)" }
        ]
      },
      {
        title: "Going to the Customer",
        explanation: "When you visit a customer, you lower your action of 'going' (行く) by using 伺う (ukagau).",
        examples: [
          { ja: "明日、午後三時に御社へ伺います。", reading: "あした、ごごさんじに おんしゃへ うかがいます。", en: "I will visit your company tomorrow at 3 PM. (↓)" },
          { ja: "いつ弊社へいらっしゃいますか。", reading: "いつ へいしゃへ いらっしゃいますか。", en: "When will you come to our company? (↑)" }
        ]
      }
    ],
    exercises: [
      {
        kind: "choice",
        promptJa: "明日、私が資料を___。",
        promptEn: "I will look at the materials tomorrow.",
        choices: ["ご覧になります", "見ます", "拝見します", "見られます"],
        correctIndex: 2,
        explanationEn: "Since YOU are doing the action, you must use the humble verb 拝見する (haiken suru)."
      },
      {
        kind: "fill-blank",
        promptJa: "明日、御社に___。",
        promptEn: "I will visit your company tomorrow.",
        answer: "伺います",
        hints: ["行きます", "参ります", "伺います", "いらっしゃいます"],
        explanationEn: "When visiting a client, 伺う (ukagau) is the standard humble verb."
      },
      {
        kind: "translate",
        en: "The president will look at the materials.",
        answerJa: "社長が資料をご覧になります。",
        answerReading: "しゃちょうがしりょうをごらんになります。"
      }
    ]
  }
];
