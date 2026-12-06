// JLPT N4 grammar patterns with explanations and examples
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

export const N4_GRAMMAR: GrammarPattern[] = [
  // ============ PLAIN FORM ============
  {
    id: "n4-1",
    pattern: "Plain form (dictionary / ない / た / なかった)",
    english: "casual / dictionary forms of verbs",
    explanation: "Plain (casual) forms are the basic dictionary forms used in informal speech and required to build many N4 grammar structures. Group 1 (う-verbs): change final う→あ + ない (e.g. 行く→行かない). Group 2 (る-verbs): drop る + ない (e.g. 食べる→食べない). Irregular: する→しない, 来る→こない. Past plain (た form) follows the same rules as the て form but with た: 書く→書いた, 食べる→食べた. Use plain form with friends/family or before grammar like ～と思う, ～から, ～ことができる.",
    examples: [
      { ja: "明日は行かない。", reading: "あしたはいかない。", en: "I won't go tomorrow. (plain negative)" },
      { ja: "昨日映画を見た。", reading: "きのうえいがをみた。", en: "I watched a movie yesterday. (plain past)" },
      { ja: "宿題をしなかった。", reading: "しゅくだいをしなかった。", en: "I didn't do my homework. (plain past negative)" },
    ],
    level: "N4",
    category: "verb",
  },

  // ============ THINKING / QUOTING ============
  {
    id: "n4-2",
    pattern: "～と思います",
    english: "I think that ~",
    explanation: "Use plain form + と思います to express your opinion or guess. と is the quotation particle and 思う means 'to think'. Verbs, i-adjectives, and nouns/na-adjectives must be in plain form before と. For nouns/na-adjectives, use だ in affirmative non-past (e.g. 学生だと思います). Negative: ～ないと思います. Past: ～たと思います.",
    examples: [
      { ja: "彼は来ると思います。", reading: "かれはくるとおもいます。", en: "I think he will come." },
      { ja: "この映画は面白いと思う。", reading: "このえいがはおもしろいとおもう。", en: "I think this movie is interesting." },
      { ja: "明日は雨だと思います。", reading: "あしたはあめだとおもいます。", en: "I think it will rain tomorrow." },
    ],
    level: "N4",
    category: "expression",
  },
  {
    id: "n4-3",
    pattern: "～と言いました",
    english: "(Someone) said that ~",
    explanation: "Plain form + と言いました reports what someone said (indirect quotation). For direct quotation, place the exact words in 「」 followed by と言いました. The quoted clause uses plain form. To say 'X said to Y', use Yに. Use 言っていました for ongoing/general statements someone has been making.",
    examples: [
      { ja: "田中さんは明日来ると言いました。", reading: "たなかさんはあしたくるといいました。", en: "Mr. Tanaka said he will come tomorrow." },
      { ja: "母は「気をつけて」と言いました。", reading: "ははは「きをつけて」といいました。", en: "My mother said 'Be careful.'" },
      { ja: "先生は試験が難しいと言っていました。", reading: "せんせいはしけんがむずかしいといっていました。", en: "The teacher was saying that the exam is difficult." },
    ],
    level: "N4",
    category: "expression",
  },

  // ============ TE-FORM AND PAST ============
  {
    id: "n4-4",
    pattern: "Verb-た form (plain past)",
    english: "did ~ (plain past)",
    explanation: "The た form is the plain past affirmative. Conjugation follows the same rules as the て form: Group 1 endings う/つ/る→った, ぶ/む/ぬ→んだ, く→いた, ぐ→いだ, す→した. Group 2: drop る + た (食べた). Irregular: する→した, 来る→きた. The た form is essential for many N4 patterns like ～たことがある, ～たほうがいい, ～たり, ～たら.",
    examples: [
      { ja: "もう昼ご飯を食べた。", reading: "もうひるごはんをたべた。", en: "I already ate lunch." },
      { ja: "昨日友達に会った。", reading: "きのうともだちにあった。", en: "I met a friend yesterday." },
      { ja: "本を読んだ。", reading: "ほんをよんだ。", en: "I read a book." },
    ],
    level: "N4",
    category: "verb",
  },

  // ============ ABILITY ============
  {
    id: "n4-5",
    pattern: "～ことができます",
    english: "can do ~ / be able to ~",
    explanation: "Dictionary form + ことができます expresses ability or possibility. こと nominalizes the verb, and できる means 'can do'. Negative: ことができません. This is more formal than the potential form (n4-13). For nouns, use just が できます (e.g. 日本語ができます = I can speak Japanese).",
    examples: [
      { ja: "私はピアノを弾くことができます。", reading: "わたしはピアノをひくことができます。", en: "I can play the piano." },
      { ja: "ここで写真を撮ることができません。", reading: "ここでしゃしんをとることができません。", en: "You cannot take photos here." },
      { ja: "漢字を読むことができますか。", reading: "かんじをよむことができますか。", en: "Can you read kanji?" },
    ],
    level: "N4",
    category: "expression",
  },
  {
    id: "n4-6",
    pattern: "～たことがあります",
    english: "have done ~ before / have the experience of ~",
    explanation: "Plain past (た form) + ことがあります expresses past experience. Negative: たことがありません (have never done). Don't use for very recent events — use it for general life experiences. The pattern roughly translates to 'there is a time when I did X.'",
    examples: [
      { ja: "日本へ行ったことがあります。", reading: "にほんへいったことがあります。", en: "I have been to Japan before." },
      { ja: "寿司を食べたことがありません。", reading: "すしをたべたことがありません。", en: "I have never eaten sushi." },
      { ja: "あの映画を見たことがありますか。", reading: "あのえいがをみたことがありますか。", en: "Have you ever seen that movie?" },
    ],
    level: "N4",
    category: "expression",
  },
  {
    id: "n4-7",
    pattern: "～たり～たりします",
    english: "do things like ~ and ~",
    explanation: "Plain past (た form) + り is used to list representative actions out of several (not exhaustive). Use two or more たり, then close with する (in the appropriate tense). Unlike て form (which lists actions in order), たりたり implies these are examples among others.",
    examples: [
      { ja: "週末は本を読んだり、映画を見たりします。", reading: "しゅうまつはほんをよんだり、えいがをみたりします。", en: "On weekends I do things like reading books and watching movies." },
      { ja: "公園で子供たちが走ったり遊んだりしています。", reading: "こうえんでこどもたちがはしったりあそんだりしています。", en: "The children are running, playing and so on in the park." },
      { ja: "昨日は掃除したり洗濯したりしました。", reading: "きのうはそうじしたりせんたくしたりしました。", en: "Yesterday I did things like cleaning and laundry." },
    ],
    level: "N4",
    category: "verb",
  },

  // ============ OBLIGATION & PERMISSION ============
  {
    id: "n4-8",
    pattern: "～なければなりません / ～なきゃ",
    english: "must do ~ / have to do ~",
    explanation: "Take the verb's plain negative (ない form), drop the い and add ければなりません. なければいけません is also used (slightly more personal obligation). Casual contractions: なきゃ(いけない), なくちゃ(いけない). Use for rules, duties, or strong necessities.",
    examples: [
      { ja: "明日早く起きなければなりません。", reading: "あしたはやくおきなければなりません。", en: "I have to wake up early tomorrow." },
      { ja: "薬を飲まなければいけません。", reading: "くすりをのまなければいけません。", en: "I must take medicine." },
      { ja: "もう行かなきゃ。", reading: "もういかなきゃ。", en: "I gotta go now. (casual)" },
    ],
    level: "N4",
    category: "expression",
  },
  {
    id: "n4-9",
    pattern: "～てもいいです",
    english: "may do ~ / it's OK to do ~",
    explanation: "Te form + もいいです gives permission or says something is allowed. Used as a question (てもいいですか) it asks for permission. For nouns/na-adjectives use でもいいです; for i-adjectives drop い and add くてもいいです.",
    examples: [
      { ja: "ここで写真を撮ってもいいですか。", reading: "ここでしゃしんをとってもいいですか。", en: "May I take pictures here?" },
      { ja: "もう帰ってもいいです。", reading: "もうかえってもいいです。", en: "You may go home now." },
      { ja: "高くてもいいです。", reading: "たかくてもいいです。", en: "It's OK if it's expensive." },
    ],
    level: "N4",
    category: "expression",
  },
  {
    id: "n4-10",
    pattern: "～てはいけません",
    english: "must not ~ / not allowed to ~",
    explanation: "Te form + はいけません prohibits an action (often by an authority figure or rule). Casual contraction: ちゃいけない / じゃいけない. The phrase literally means 'doing X won't do.' For a softer suggestion not to do something, see ～ないほうがいい.",
    examples: [
      { ja: "ここでタバコを吸ってはいけません。", reading: "ここでタバコをすってはいけません。", en: "You must not smoke here." },
      { ja: "授業中に話してはいけません。", reading: "じゅぎょうちゅうにはなしてはいけません。", en: "You must not talk during class." },
      { ja: "嘘をついちゃいけないよ。", reading: "うそをついちゃいけないよ。", en: "You shouldn't lie. (casual)" },
    ],
    level: "N4",
    category: "expression",
  },
  {
    id: "n4-11",
    pattern: "～たほうがいいです",
    english: "had better do ~ / it's better to ~",
    explanation: "Plain past (た form) + ほうがいいです gives advice. Despite the past form, the meaning is present advice. The negative version uses plain negative ない form: ～ないほうがいいです ('better not to ~'). Note: don't use the dictionary form here — the た form is required for affirmative advice.",
    examples: [
      { ja: "病院へ行ったほうがいいですよ。", reading: "びょういんへいったほうがいいですよ。", en: "You'd better go to the hospital." },
      { ja: "もっと野菜を食べたほうがいいです。", reading: "もっとやさいをたべたほうがいいです。", en: "It's better to eat more vegetables." },
      { ja: "あまりお酒を飲まないほうがいいです。", reading: "あまりおさけをのまないほうがいいです。", en: "It's better not to drink too much." },
    ],
    level: "N4",
    category: "expression",
  },

  // ============ CONDITIONALS ============
  {
    id: "n4-12",
    pattern: "～ば (conditional)",
    english: "if ~ (general/hypothetical condition)",
    explanation: "ば form: Group 1 verbs change う→え + ば (行く→行けば). Group 2: drop る + れば (食べる→食べれば). Irregular: する→すれば, 来る→くれば. I-adjectives: drop い + ければ (高い→高ければ). Negative: ～なければ. Used for general/natural conditions, especially proverbs and hypotheticals. Often used with 'should I ~?' (どうすればいい？).",
    examples: [
      { ja: "安ければ買います。", reading: "やすければかいます。", en: "If it's cheap, I'll buy it." },
      { ja: "雨が降れば、行きません。", reading: "あめがふれば、いきません。", en: "If it rains, I won't go." },
      { ja: "どうすればいいですか。", reading: "どうすればいいですか。", en: "What should I do?" },
    ],
    level: "N4",
    category: "conditional",
  },
  {
    id: "n4-13",
    pattern: "～たら (conditional)",
    english: "if/when ~ (most versatile conditional)",
    explanation: "Take the plain past (た form) and add ら. Works for verbs (行ったら), i-adjectives (高かったら), and nouns/na-adjectives (元気だったら). たら is the most versatile conditional — used for hypotheticals AND for 'when' (specific completed event in the future). Often the main clause expresses surprise, discovery, or a future action contingent on the first.",
    examples: [
      { ja: "時間があったら、遊びに来てください。", reading: "じかんがあったら、あそびにきてください。", en: "If you have time, please come visit." },
      { ja: "家に帰ったら、電話します。", reading: "いえにかえったら、でんわします。", en: "When I get home, I'll call." },
      { ja: "窓を開けたら、富士山が見えました。", reading: "まどをあけたら、ふじさんがみえました。", en: "When I opened the window, I could see Mt. Fuji." },
    ],
    level: "N4",
    category: "conditional",
  },
  {
    id: "n4-14",
    pattern: "～と (conditional)",
    english: "whenever / if A then naturally B",
    explanation: "Dictionary form + と describes an automatic, natural, or habitual result. Used for things that always happen ('whenever A, B follows'). The main clause cannot be a request, command, invitation, or expression of will (don't use と with ～ましょう or ～てください). Common for natural laws, machine instructions, directions.",
    examples: [
      { ja: "春になると、桜が咲きます。", reading: "はるになると、さくらがさきます。", en: "When spring comes, cherry blossoms bloom." },
      { ja: "このボタンを押すと、ドアが開きます。", reading: "このボタンをおすと、ドアがひらきます。", en: "If you press this button, the door opens." },
      { ja: "右へ曲がると、駅があります。", reading: "みぎへまがると、えきがあります。", en: "If you turn right, there is the station." },
    ],
    level: "N4",
    category: "conditional",
  },
  {
    id: "n4-15",
    pattern: "～なら (conditional)",
    english: "if it's the case that ~ / speaking of ~",
    explanation: "Plain form + なら (for nouns/na-adj, just noun + なら, no だ). Used when accepting/picking up information from context — 'if (you say/it is the case that) ~'. Often for advice or recommendations based on something the listener said. The main clause action usually happens before or alongside the if-clause action (unlike たら).",
    examples: [
      { ja: "日本へ行くなら、京都がいいですよ。", reading: "にほんへいくなら、きょうとがいいですよ。", en: "If you're going to Japan, Kyoto is good." },
      { ja: "寿司なら、あの店が美味しいです。", reading: "すしなら、あのみせがおいしいです。", en: "If it's sushi (you want), that shop is delicious." },
      { ja: "暇なら、手伝ってください。", reading: "ひまなら、てつだってください。", en: "If you're free, please help me." },
    ],
    level: "N4",
    category: "conditional",
  },

  // ============ POTENTIAL FORM ============
  {
    id: "n4-16",
    pattern: "Potential form (～られる / ～える)",
    english: "can do ~ / be able to ~",
    explanation: "Potential form expresses ability. Group 1 (う-verbs): change う→え + る (行く→行ける, 読む→読める). Group 2 (る-verbs): drop る + られる (食べる→食べられる). Irregular: する→できる, 来る→こられる. The object of a potential verb usually takes が instead of を. In casual speech, ら is often dropped from Group 2 verbs (ら抜き言葉): 食べれる, 見れる.",
    examples: [
      { ja: "私は刺身が食べられます。", reading: "わたしはさしみがたべられます。", en: "I can eat sashimi." },
      { ja: "日本語が少し話せます。", reading: "にほんごがすこしはなせます。", en: "I can speak a little Japanese." },
      { ja: "明日来られますか。", reading: "あしたこられますか。", en: "Can you come tomorrow?" },
    ],
    level: "N4",
    category: "verb",
  },

  // ============ PASSIVE / CAUSATIVE ============
  {
    id: "n4-17",
    pattern: "Passive form (～られる / ～れる)",
    english: "be done (to me) / suffer ~",
    explanation: "Passive expresses being acted upon. Group 1: う→あ + れる (踏む→踏まれる). Group 2: drop る + られる (食べる→食べられる). Irregular: する→される, 来る→こられる. The doer is marked with に. Japanese also uses 'suffering passive' to express that the speaker was inconvenienced (e.g. 雨に降られた = I got rained on).",
    examples: [
      { ja: "弟にケーキを食べられました。", reading: "おとうとにケーキをたべられました。", en: "My cake was eaten by my younger brother. (suffering)" },
      { ja: "先生に褒められました。", reading: "せんせいにほめられました。", en: "I was praised by the teacher." },
      { ja: "雨に降られて、濡れました。", reading: "あめにふられて、ぬれました。", en: "I got rained on and got wet." },
    ],
    level: "N4",
    category: "verb",
  },
  {
    id: "n4-18",
    pattern: "Causative form (～させる / ～せる)",
    english: "make/let someone do ~",
    explanation: "Causative expresses making or letting someone do something. Group 1: う→あ + せる (行く→行かせる). Group 2: drop る + させる (食べる→食べさせる). Irregular: する→させる, 来る→こさせる. The person who is made/let to do something is marked with に (for transitive verbs) or を (for intransitive verbs). Tone (force vs permission) depends on context.",
    examples: [
      { ja: "母は弟に野菜を食べさせました。", reading: "ははおとうとにやさいをたべさせました。", en: "Mother made my brother eat vegetables." },
      { ja: "子供を公園で遊ばせます。", reading: "こどもをこうえんであそばせます。", en: "I let my child play in the park." },
      { ja: "ちょっと考えさせてください。", reading: "ちょっとかんがえさせてください。", en: "Please let me think for a moment." },
    ],
    level: "N4",
    category: "verb",
  },
  {
    id: "n4-19",
    pattern: "Causative-passive (～させられる / ～せられる)",
    english: "be made to do ~ (against one's will)",
    explanation: "Causative-passive expresses being forced to do something unwillingly. Combine causative + passive: Group 1: う→あ + せられる (or shorter ～される for verbs not ending in す: 飲む→飲まされる). Group 2: drop る + させられる (食べる→食べさせられる). Irregular: する→させられる, 来る→こさせられる. The forcer is marked with に.",
    examples: [
      { ja: "子供の時、ピアノを習わされました。", reading: "こどものとき、ピアノをならわされました。", en: "As a child, I was made to learn piano." },
      { ja: "上司にお酒を飲まされた。", reading: "じょうしにおさけをのまされた。", en: "I was made to drink alcohol by my boss." },
      { ja: "毎日宿題をさせられます。", reading: "まいにちしゅくだいをさせられます。", en: "I'm made to do homework every day." },
    ],
    level: "N4",
    category: "verb",
  },

  // ============ VOLITIONAL ============
  {
    id: "n4-20",
    pattern: "Volitional form (～(よ)う) / ～ようと思う",
    english: "let's ~ / I think I'll ~",
    explanation: "Volitional form expresses 'let's do' (informal) or one's intention. Group 1: う→お + う (行く→行こう). Group 2: drop る + よう (食べる→食べよう). Irregular: する→しよう, 来る→こよう. Polite form: ～ましょう. Add と思う to express intention ('I think I'll ~'). Add とする to mean 'try to ~' (about to attempt).",
    examples: [
      { ja: "一緒に映画を見よう。", reading: "いっしょにえいがをみよう。", en: "Let's watch a movie together." },
      { ja: "夏休みに北海道へ行こうと思います。", reading: "なつやすみにほっかいどうへいこうとおもいます。", en: "I'm thinking of going to Hokkaido during summer break." },
      { ja: "もっと日本語を勉強しようと思っています。", reading: "もっとにほんごをべんきょうしようとおもっています。", en: "I'm thinking I'll study Japanese more." },
    ],
    level: "N4",
    category: "verb",
  },

  // ============ SIMULTANEOUS / TIMING ============
  {
    id: "n4-21",
    pattern: "～ながら",
    english: "while doing ~ (simultaneously)",
    explanation: "Verb stem (ます-stem) + ながら expresses doing two actions at the same time by the same subject. The main action is the second one (after ながら). The two actions must be performed by the same person. For ongoing background states/situations, see ～ているうちに (N3).",
    examples: [
      { ja: "音楽を聞きながら勉強します。", reading: "おんがくをききながらべんきょうします。", en: "I study while listening to music." },
      { ja: "歩きながら話しましょう。", reading: "あるきながらはなしましょう。", en: "Let's talk while walking." },
      { ja: "テレビを見ながらご飯を食べます。", reading: "テレビをみながらごはんをたべます。", en: "I eat while watching TV." },
    ],
    level: "N4",
    category: "verb",
  },
  {
    id: "n4-22",
    pattern: "～ところです",
    english: "about to / in the middle of / just did",
    explanation: "ところ literally means 'place' but here marks a point in time. Dictionary form + ところです = 'about to do' (just about to start). ～ているところです = 'in the middle of doing' (currently). Plain past (た) + ところです = 'just did' (very recently finished). Choose the form based on which moment in the action you're at.",
    examples: [
      { ja: "今から食べるところです。", reading: "いまからたべるところです。", en: "I'm just about to eat now." },
      { ja: "今、宿題をしているところです。", reading: "いま、しゅくだいをしているところです。", en: "I'm in the middle of doing homework right now." },
      { ja: "今、家に着いたところです。", reading: "いま、いえについたところです。", en: "I just arrived home." },
    ],
    level: "N4",
    category: "expression",
  },

  // ============ EVIDENTIALITY (SEEMS / HEARSAY) ============
  {
    id: "n4-23",
    pattern: "～らしい",
    english: "seems / I hear that ~ (based on info)",
    explanation: "Attach らしい to plain form (drop だ for nouns/na-adj). Expresses something heard or inferred from reliable external info — closer to 'apparently' or 'I heard'. Less personal than そう or よう. Can also attach to a noun to mean 'typical of / befitting' (e.g. 男らしい = manly).",
    examples: [
      { ja: "明日は雨らしいです。", reading: "あしたはあめらしいです。", en: "Apparently it will rain tomorrow." },
      { ja: "田中さんは結婚するらしいよ。", reading: "たなかさんはけっこんするらしいよ。", en: "I hear Tanaka is getting married." },
      { ja: "あの店は美味しいらしい。", reading: "あのみせはおいしいらしい。", en: "That shop seems to be delicious (from what I hear)." },
    ],
    level: "N4",
    category: "expression",
  },
  {
    id: "n4-24",
    pattern: "～そうです (looks like / hearsay)",
    english: "looks ~ / I hear that ~",
    explanation: "Two distinct uses with different conjugations. (1) APPEARANCE そうだ: based on visual impression. Verb stem (ます-stem) + そうだ (e.g. 降りそう = looks like it'll rain), i-adj drop い + そう (高そう), na-adj + そう (元気そう). Exception: いい→よさそう, ない→なさそう. (2) HEARSAY そうだ: reporting heard info. Plain form + そうだ (e.g. 雨が降るそうだ = I hear it will rain). For hearsay, no conjugation changes — keep plain form intact.",
    examples: [
      { ja: "雨が降りそうです。", reading: "あめがふりそうです。", en: "It looks like it will rain. (appearance)" },
      { ja: "このケーキは美味しそうですね。", reading: "このケーキはおいしそうですね。", en: "This cake looks delicious. (appearance)" },
      { ja: "ニュースによると、地震があったそうです。", reading: "ニュースによると、じしんがあったそうです。", en: "According to the news, there was an earthquake. (hearsay)" },
    ],
    level: "N4",
    category: "expression",
  },
  {
    id: "n4-25",
    pattern: "～みたいです",
    english: "seems like / looks like (casual)",
    explanation: "More casual version of ようです. Attaches to plain form (no だ for nouns/na-adj — just noun + みたい). Used when making an inference based on personal observation or feeling. Can also mean 'like' for similes (e.g. 雪みたい = like snow). Common in spoken Japanese.",
    examples: [
      { ja: "彼は日本人みたいです。", reading: "かれはにほんじんみたいです。", en: "He seems to be Japanese." },
      { ja: "風邪を引いたみたいです。", reading: "かぜをひいたみたいです。", en: "It seems I caught a cold." },
      { ja: "あの雲は犬みたい。", reading: "あのくもはいぬみたい。", en: "That cloud is like a dog." },
    ],
    level: "N4",
    category: "expression",
  },
  {
    id: "n4-26",
    pattern: "～ようです",
    english: "seems / appears that ~ (formal)",
    explanation: "Formal version of みたい. Used for inferences based on personal observation/evidence. Verbs and i-adjectives: plain form + ようです. Na-adjectives: 〜なようです. Nouns: ～のようです. ようだ can also mean 'like' for comparisons/similes. Slightly more formal/literary than みたい.",
    examples: [
      { ja: "誰かいるようです。", reading: "だれかいるようです。", en: "It seems someone is here." },
      { ja: "彼女は元気なようです。", reading: "かのじょはげんきなようです。", en: "She seems to be doing well." },
      { ja: "雪のように白いです。", reading: "ゆきのようにしろいです。", en: "It's white like snow." },
    ],
    level: "N4",
    category: "expression",
  },

  // ============ GIVING / RECEIVING ============
  {
    id: "n4-27",
    pattern: "あげる / くれる / もらう",
    english: "give / give to me / receive",
    explanation: "Three giving/receiving verbs that depend on direction relative to the speaker. あげる: I/someone gives to others (outward, away from in-group). くれる: someone gives to me/my in-group (inward). もらう: I/in-group receives from someone. Particles: あげる/くれる use に for the receiver; もらう uses に or から for the giver. Always pay attention to who is in the speaker's circle.",
    examples: [
      { ja: "私は友達にプレゼントをあげました。", reading: "わたしはともだちにプレゼントをあげました。", en: "I gave my friend a present." },
      { ja: "兄が私に本をくれました。", reading: "あにがわたしにほんをくれました。", en: "My older brother gave me a book." },
      { ja: "私は先生に辞書をもらいました。", reading: "わたしはせんせいにじしょをもらいました。", en: "I received a dictionary from the teacher." },
    ],
    level: "N4",
    category: "verb",
  },
  {
    id: "n4-28",
    pattern: "～てあげる / ～てくれる / ～てもらう",
    english: "do ~ for / do ~ for me / have ~ done",
    explanation: "Te form + giving/receiving verb expresses doing a favor. ～てあげる: I do something for someone (use carefully — can sound condescending). ～てくれる: someone does something for me (gratitude). ～てもらう: I receive the favor of someone doing something. Polite versions: ～てさしあげる / ～てくださる / ～ていただく (used for superiors).",
    examples: [
      { ja: "友達に日本語を教えてあげました。", reading: "ともだちににほんごをおしえてあげました。", en: "I taught my friend Japanese (as a favor)." },
      { ja: "母がケーキを作ってくれました。", reading: "ははがケーキをつくってくれました。", en: "My mother made a cake for me." },
      { ja: "先生に手紙を直していただきました。", reading: "せんせいにてがみをなおしていただきました。", en: "I had the teacher correct my letter. (humble)" },
    ],
    level: "N4",
    category: "verb",
  },

  // ============ AUXILIARY TE-VERBS ============
  {
    id: "n4-29",
    pattern: "～てしまう / ～ちゃう",
    english: "completely do ~ / regretfully do ~",
    explanation: "Te form + しまう has two main meanings: (1) finishing/completing an action thoroughly, (2) doing something unintentionally or regrettably. Casual contractions: ～ちゃう (from てしまう) and ～じゃう (from でしまう). Past form: ～てしまった / ～ちゃった is very common to express 'oops, I did it.'",
    examples: [
      { ja: "本を全部読んでしまいました。", reading: "ほんをぜんぶよんでしまいました。", en: "I finished reading the whole book." },
      { ja: "電車を間違えちゃった。", reading: "でんしゃをまちがえちゃった。", en: "I took the wrong train (oops)." },
      { ja: "宿題を忘れてしまった。", reading: "しゅくだいをわすれてしまった。", en: "I forgot my homework (regret)." },
    ],
    level: "N4",
    category: "verb",
  },
  {
    id: "n4-30",
    pattern: "～ておく",
    english: "do ~ in advance / leave ~ done",
    explanation: "Te form + おく means doing something in preparation for the future, or leaving something in a state for later. Casual contraction: ～とく (from ておく). Common uses: preparing for guests, doing things ahead of time, or simply leaving a state as is (e.g. ドアを開けておく = leave the door open).",
    examples: [
      { ja: "明日のために、勉強しておきます。", reading: "あしたのために、べんきょうしておきます。", en: "I'll study in advance for tomorrow." },
      { ja: "ビールを冷蔵庫に入れておきました。", reading: "ビールをれいぞうこにいれておきました。", en: "I put the beer in the fridge (in advance)." },
      { ja: "そのままにしておいてください。", reading: "そのままにしておいてください。", en: "Please leave it as it is." },
    ],
    level: "N4",
    category: "verb",
  },
  {
    id: "n4-31",
    pattern: "～てある",
    english: "is/has been done (resulting state)",
    explanation: "Te form (of a transitive verb) + ある describes a state resulting from someone's intentional action. Compare with ～ている (which describes ongoing action or natural state). With てある, focus is on the deliberate result. Often used with passive-like meaning: 'X has been done (and the result remains).' The object usually takes が.",
    examples: [
      { ja: "ドアが開けてあります。", reading: "ドアがあけてあります。", en: "The door has been opened (and is open)." },
      { ja: "黒板に名前が書いてあります。", reading: "こくばんになまえがかいてあります。", en: "Names are written on the blackboard." },
      { ja: "もうチケットは買ってあります。", reading: "もうチケットはかってあります。", en: "I've already bought the tickets." },
    ],
    level: "N4",
    category: "verb",
  },

  // ============ LIMITERS ============
  {
    id: "n4-32",
    pattern: "～ばかり",
    english: "just / only / nothing but",
    explanation: "ばかり has several uses: (1) After a noun: 'only / nothing but' (e.g. お菓子ばかり食べる = eats nothing but sweets). (2) After plain past (た) form: 'just did ~' — emphasizing very recent completion (different nuance from ところ). (3) After amount: 'about/approximately' (e.g. 三日ばかり = about 3 days). Carries an often-negative nuance ('always just doing X').",
    examples: [
      { ja: "弟はゲームばかりしています。", reading: "おとうとはゲームばかりしています。", en: "My brother does nothing but play games." },
      { ja: "今、家に着いたばかりです。", reading: "いま、いえについたばかりです。", en: "I just arrived home." },
      { ja: "肉ばかり食べないで、野菜も食べなさい。", reading: "にくばかりたべないで、やさいもたべなさい。", en: "Don't just eat meat; eat vegetables too." },
    ],
    level: "N4",
    category: "expression",
  },
  {
    id: "n4-33",
    pattern: "～しか〜ない",
    english: "only ~ (nothing else)",
    explanation: "Noun + しか + negative verb means 'only (this) — nothing else.' Always paired with a negative verb, but the meaning is positive ('only X'). Compared to だけ (just/only, neutral), しか〜ない has a nuance of 'not enough / only this much.' しか replaces particles は, が, を (but stays after に, で, から).",
    examples: [
      { ja: "千円しかありません。", reading: "せんえんしかありません。", en: "I only have 1000 yen (it's not much)." },
      { ja: "この店は日曜日しか開いていません。", reading: "このみせはにちようびしかひらいていません。", en: "This shop is only open on Sundays." },
      { ja: "私は日本語しか話せません。", reading: "わたしはにほんごしかはなせません。", en: "I can only speak Japanese." },
    ],
    level: "N4",
    category: "expression",
  },
];
