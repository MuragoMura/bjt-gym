// JLPT N5 grammar patterns with explanations and examples
// Each pattern includes the structure, English explanation, and 2-3 example sentences

export type GrammarPattern = {
  id: string;
  pattern: string;        // The grammatical structure (e.g. "Aは Bです")
  english: string;        // What it means in English
  explanation: string;    // Detailed explanation
  examples: { ja: string; reading?: string; en: string }[];
  level: string;          // N5, N4, N3, etc.
  category: string;       // copula, verb, adjective, particle, etc.
};

export const N5_GRAMMAR: GrammarPattern[] = [
  // ============ COPULA & BASIC SENTENCES ============
  {
    id: "n5-1",
    pattern: "AはBです",
    english: "A is B",
    explanation: "The basic Japanese sentence pattern. は marks the topic, です is the polite copula meaning 'is/am/are'.",
    examples: [
      { ja: "私は学生です。", reading: "わたしはがくせいです。", en: "I am a student." },
      { ja: "これは本です。", reading: "これはほんです。", en: "This is a book." },
      { ja: "田中さんは先生です。", reading: "たなかさんはせんせいです。", en: "Mr. Tanaka is a teacher." },
    ],
    level: "N5",
    category: "copula",
  },
  {
    id: "n5-2",
    pattern: "AはBではありません",
    english: "A is not B",
    explanation: "Negative form of です. Use ではありません or じゃありません (more casual) for 'is not'.",
    examples: [
      { ja: "私は先生ではありません。", reading: "わたしはせんせいではありません。", en: "I am not a teacher." },
      { ja: "これは私の本じゃありません。", reading: "これはわたしのほんじゃありません。", en: "This is not my book." },
    ],
    level: "N5",
    category: "copula",
  },
  {
    id: "n5-3",
    pattern: "AはBですか",
    english: "Is A B?",
    explanation: "Add か at the end of a です sentence to make a yes/no question. The pitch rises slightly at か.",
    examples: [
      { ja: "あなたは学生ですか。", reading: "あなたはがくせいですか。", en: "Are you a student?" },
      { ja: "これは何ですか。", reading: "これはなんですか。", en: "What is this?" },
    ],
    level: "N5",
    category: "copula",
  },

  // ============ DEMONSTRATIVES ============
  {
    id: "n5-4",
    pattern: "これ・それ・あれ・どれ",
    english: "this, that, that over there, which",
    explanation: "これ = near speaker, それ = near listener, あれ = far from both, どれ = which one. These stand alone (without a noun).",
    examples: [
      { ja: "これは何ですか。", reading: "これはなんですか。", en: "What is this (near me)?" },
      { ja: "それは私のです。", reading: "それはわたしのです。", en: "That (near you) is mine." },
      { ja: "あれは富士山です。", reading: "あれはふじさんです。", en: "That (over there) is Mt. Fuji." },
    ],
    level: "N5",
    category: "demonstrative",
  },
  {
    id: "n5-5",
    pattern: "この・その・あの・どの + 名詞",
    english: "this/that/which + noun",
    explanation: "Same as これ/それ/あれ/どれ but used directly before a noun.",
    examples: [
      { ja: "この本は面白いです。", reading: "このほんはおもしろいです。", en: "This book is interesting." },
      { ja: "あの人は誰ですか。", reading: "あのひとはだれですか。", en: "Who is that person (over there)?" },
    ],
    level: "N5",
    category: "demonstrative",
  },

  // ============ PARTICLES ============
  {
    id: "n5-6",
    pattern: "を",
    english: "object marker",
    explanation: "を marks the direct object of a transitive verb. It is pronounced 'o'.",
    examples: [
      { ja: "本を読みます。", reading: "ほんをよみます。", en: "I read a book." },
      { ja: "コーヒーを飲みます。", reading: "コーヒーをのみます。", en: "I drink coffee." },
    ],
    level: "N5",
    category: "particle",
  },
  {
    id: "n5-7",
    pattern: "に / で",
    english: "location particles",
    explanation: "に marks a destination or location of existence (with いる/ある). で marks where an action takes place.",
    examples: [
      { ja: "学校に行きます。", reading: "がっこうにいきます。", en: "I go to school. (に = destination)" },
      { ja: "図書館で勉強します。", reading: "としょかんでべんきょうします。", en: "I study at the library. (で = action location)" },
      { ja: "部屋に猫がいます。", reading: "へやにねこがいます。", en: "There is a cat in the room. (に + いる)" },
    ],
    level: "N5",
    category: "particle",
  },
  {
    id: "n5-8",
    pattern: "が",
    english: "subject marker (often for new info / existence)",
    explanation: "が marks the subject, especially for new information, descriptions, or existence with いる/ある.",
    examples: [
      { ja: "猫が好きです。", reading: "ねこがすきです。", en: "I like cats." },
      { ja: "雨が降っています。", reading: "あめがふっています。", en: "It's raining." },
    ],
    level: "N5",
    category: "particle",
  },
  {
    id: "n5-9",
    pattern: "の",
    english: "possessive / connecting particle",
    explanation: "の connects two nouns, often showing possession (A's B), or modification (A which is B).",
    examples: [
      { ja: "私の本", reading: "わたしのほん", en: "my book" },
      { ja: "日本語の先生", reading: "にほんごのせんせい", en: "Japanese (language) teacher" },
    ],
    level: "N5",
    category: "particle",
  },
  {
    id: "n5-10",
    pattern: "と",
    english: "and / with",
    explanation: "と connects nouns ('and') and marks the person you do something with ('with').",
    examples: [
      { ja: "パンと牛乳を買いました。", reading: "パンとぎゅうにゅうをかいました。", en: "I bought bread and milk." },
      { ja: "友達と映画を見ました。", reading: "ともだちとえいがをみました。", en: "I watched a movie with my friend." },
    ],
    level: "N5",
    category: "particle",
  },
  {
    id: "n5-11",
    pattern: "も",
    english: "also, too",
    explanation: "も replaces は or が to mean 'also/too'.",
    examples: [
      { ja: "私も学生です。", reading: "わたしもがくせいです。", en: "I am also a student." },
      { ja: "コーヒーも飲みます。", reading: "コーヒーものみます。", en: "I drink coffee too." },
    ],
    level: "N5",
    category: "particle",
  },
  {
    id: "n5-12",
    pattern: "から / まで",
    english: "from / until",
    explanation: "から indicates a starting point (time/place), まで indicates an ending point.",
    examples: [
      { ja: "九時から五時まで働きます。", reading: "くじからごじまではたらきます。", en: "I work from 9 to 5." },
      { ja: "家から駅まで歩きます。", reading: "いえからえきまであるきます。", en: "I walk from home to the station." },
    ],
    level: "N5",
    category: "particle",
  },

  // ============ VERBS ============
  {
    id: "n5-13",
    pattern: "～ます / ～ません",
    english: "polite present/future affirmative / negative",
    explanation: "Polite verb ending. ます = present/future affirmative. ません = negative. Use these in formal speech.",
    examples: [
      { ja: "毎日勉強します。", reading: "まいにちべんきょうします。", en: "I study every day." },
      { ja: "肉を食べません。", reading: "にくをたべません。", en: "I don't eat meat." },
    ],
    level: "N5",
    category: "verb",
  },
  {
    id: "n5-14",
    pattern: "～ました / ～ませんでした",
    english: "polite past affirmative / negative",
    explanation: "ました = past affirmative. ませんでした = past negative.",
    examples: [
      { ja: "昨日寿司を食べました。", reading: "きのうすしをたべました。", en: "I ate sushi yesterday." },
      { ja: "宿題をしませんでした。", reading: "しゅくだいをしませんでした。", en: "I didn't do my homework." },
    ],
    level: "N5",
    category: "verb",
  },
  {
    id: "n5-15",
    pattern: "～てください",
    english: "please do ~",
    explanation: "Te-form + ください is a polite request. To form te-form: e.g. 食べる→食べて, 飲む→飲んで.",
    examples: [
      { ja: "ちょっと待ってください。", reading: "ちょっとまってください。", en: "Please wait a moment." },
      { ja: "もう一度言ってください。", reading: "もういちどいってください。", en: "Please say it again." },
    ],
    level: "N5",
    category: "verb",
  },
  {
    id: "n5-16",
    pattern: "～ています",
    english: "currently doing / ongoing state",
    explanation: "Te-form + います expresses an ongoing action ('be doing') or a resulting state.",
    examples: [
      { ja: "今、本を読んでいます。", reading: "いま、ほんをよんでいます。", en: "I'm reading a book now." },
      { ja: "彼は結婚しています。", reading: "かれはけっこんしています。", en: "He is married." },
    ],
    level: "N5",
    category: "verb",
  },
  {
    id: "n5-17",
    pattern: "～たい",
    english: "want to do ~",
    explanation: "Verb-stem + たい expresses your desire to do something. たい conjugates like an i-adjective.",
    examples: [
      { ja: "日本に行きたいです。", reading: "にほんにいきたいです。", en: "I want to go to Japan." },
      { ja: "水を飲みたいです。", reading: "みずをのみたいです。", en: "I want to drink water." },
    ],
    level: "N5",
    category: "verb",
  },

  // ============ ADJECTIVES ============
  {
    id: "n5-18",
    pattern: "い-adjective: ～い / ～くない",
    english: "i-adjective conjugation",
    explanation: "い-adjectives end in い. Negative: replace い with くない. Past: かった. Past negative: くなかった.",
    examples: [
      { ja: "この本は面白いです。", reading: "このほんはおもしろいです。", en: "This book is interesting." },
      { ja: "あの店は安くないです。", reading: "あのみせはやすくないです。", en: "That shop is not cheap." },
      { ja: "昨日は寒かったです。", reading: "きのうはさむかったです。", en: "It was cold yesterday." },
    ],
    level: "N5",
    category: "adjective",
  },
  {
    id: "n5-19",
    pattern: "な-adjective: ～(だ) / ～じゃない",
    english: "na-adjective conjugation",
    explanation: "な-adjectives don't end in い. With です: 元気です. Negative: 元気じゃありません. To modify a noun: 元気な人.",
    examples: [
      { ja: "彼女は親切です。", reading: "かのじょはしんせつです。", en: "She is kind." },
      { ja: "ここは静かじゃありません。", reading: "ここはしずかじゃありません。", en: "It's not quiet here." },
      { ja: "便利な道具", reading: "べんりなどうぐ", en: "convenient tool" },
    ],
    level: "N5",
    category: "adjective",
  },

  // ============ EXISTENCE ============
  {
    id: "n5-20",
    pattern: "あります / います",
    english: "exists / has",
    explanation: "あります for inanimate things, います for animate (people/animals). 'X が Y にあります' = X is at Y.",
    examples: [
      { ja: "机の上に本があります。", reading: "つくえのうえにほんがあります。", en: "There is a book on the desk." },
      { ja: "公園に子供がいます。", reading: "こうえんにこどもがいます。", en: "There are children in the park." },
    ],
    level: "N5",
    category: "verb",
  },

  // ============ COMPARISON & PREFERENCE ============
  {
    id: "n5-21",
    pattern: "AよりBのほうが～",
    english: "B is more ~ than A",
    explanation: "より marks the comparison standard. のほうが is the more common option.",
    examples: [
      { ja: "犬より猫のほうが好きです。", reading: "いぬよりねこのほうがすきです。", en: "I like cats more than dogs." },
    ],
    level: "N5",
    category: "comparison",
  },
  {
    id: "n5-22",
    pattern: "～が好き / 嫌い",
    english: "like / dislike",
    explanation: "Use が (not を) before 好き/嫌い. They are na-adjectives.",
    examples: [
      { ja: "音楽が好きです。", reading: "おんがくがすきです。", en: "I like music." },
      { ja: "辛いものが嫌いです。", reading: "からいものがきらいです。", en: "I dislike spicy things." },
    ],
    level: "N5",
    category: "expression",
  },

  // ============ COUNTERS ============
  {
    id: "n5-23",
    pattern: "Counters: 一つ・二つ / 一人・二人",
    english: "counting things and people",
    explanation: "Japanese uses different counters for different things. ひとつ/ふたつ for general items, ひとり/ふたり for people.",
    examples: [
      { ja: "りんごを三つ買いました。", reading: "りんごをみっつかいました。", en: "I bought three apples." },
      { ja: "学生が五人います。", reading: "がくせいがごにんいます。", en: "There are five students." },
    ],
    level: "N5",
    category: "counter",
  },

  // ============ INVITATIONS / SUGGESTIONS ============
  {
    id: "n5-24",
    pattern: "～ましょう / ～ませんか",
    english: "let's ~ / shall we ~?",
    explanation: "ましょう = let's do (suggestion). ませんか = won't you / shall we (invitation).",
    examples: [
      { ja: "コーヒーを飲みましょう。", reading: "コーヒーをのみましょう。", en: "Let's drink coffee." },
      { ja: "一緒に行きませんか。", reading: "いっしょにいきませんか。", en: "Won't you go together (with me)?" },
    ],
    level: "N5",
    category: "expression",
  },

  // ============ CONNECTORS ============
  {
    id: "n5-25",
    pattern: "～て (te-form for sequence)",
    english: "and then ~ / connecting actions",
    explanation: "Te-form connects multiple actions/states sequentially without specifying tense (tense is set by final verb).",
    examples: [
      { ja: "朝起きて、ご飯を食べて、学校に行きます。", reading: "あさおきて、ごはんをたべて、がっこうにいきます。", en: "I wake up, eat breakfast, and go to school." },
    ],
    level: "N5",
    category: "verb",
  },
];
