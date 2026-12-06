// Reading comprehension passages for JLPT N5–N2 and BJT-style business contexts.
// Each passage includes a Japanese body, English translation, multiple-choice questions,
// and optional vocabulary hints.

export type ReadingPassage = {
  id: string;
  title: string;            // Japanese title
  titleEn: string;          // English title
  level: "N5" | "N4" | "N3" | "N2_BJT";
  body: string;             // Japanese passage (kanji + kana, no furigana)
  bodyEn: string;           // English translation
  questions: {
    promptJa: string;       // question in Japanese
    promptEn: string;       // question in English
    choices: string[];      // 4 choices in Japanese
    correctIndex: number;   // 0-based
    explanationEn: string;  // why the correct answer is right
  }[];
  vocabHints?: { ja: string; reading: string; en: string }[];
};

export const READING_PASSAGES: ReadingPassage[] = [
  // ============================================================
  // N5 PASSAGES
  // ============================================================
  {
    id: "n5-weekend-plans",
    title: "週末の予定",
    titleEn: "Weekend Plans",
    level: "N5",
    body: "土曜日、私は友だちと公園へ行きます。公園で写真をとります。それから、レストランでご飯を食べます。日曜日は家で本を読みます。少しつかれているので、出かけません。",
    bodyEn: "On Saturday, I will go to the park with my friend. We will take photos at the park. Then, we will eat at a restaurant. On Sunday, I will read a book at home. I'm a little tired, so I won't go out.",
    questions: [
      {
        promptJa: "土曜日に何をしますか。",
        promptEn: "What will the writer do on Saturday?",
        choices: ["家で本を読みます", "友だちと公園へ行きます", "一人でレストランへ行きます", "写真を見ます"],
        correctIndex: 1,
        explanationEn: "The text says '土曜日、私は友だちと公園へ行きます' (On Saturday I will go to the park with my friend).",
      },
      {
        promptJa: "公園で何をしますか。",
        promptEn: "What will they do at the park?",
        choices: ["ご飯を食べます", "本を読みます", "写真をとります", "ねます"],
        correctIndex: 2,
        explanationEn: "The passage says '公園で写真をとります' (We will take photos at the park).",
      },
      {
        promptJa: "日曜日はどうして出かけませんか。",
        promptEn: "Why won't they go out on Sunday?",
        choices: ["雨だから", "お金がないから", "少しつかれているから", "友だちがいないから"],
        correctIndex: 2,
        explanationEn: "The writer states '少しつかれているので、出かけません' (I'm a little tired so I won't go out).",
      },
    ],
  },
  {
    id: "n5-favorite-food",
    title: "好きな食べ物",
    titleEn: "Favorite Food",
    level: "N5",
    body: "私はすしが大好きです。父もすしが好きです。母はすしがあまり好きじゃありません。母はてんぷらが好きです。日曜日、家族でレストランへ行きます。母はてんぷらを食べて、父と私はすしを食べます。",
    bodyEn: "I love sushi. My father also likes sushi. My mother doesn't like sushi very much. My mother likes tempura. On Sunday, the family will go to a restaurant. My mother will eat tempura, and my father and I will eat sushi.",
    questions: [
      {
        promptJa: "母は何が好きですか。",
        promptEn: "What does the mother like?",
        choices: ["すし", "てんぷら", "ラーメン", "パン"],
        correctIndex: 1,
        explanationEn: "The text says '母はてんぷらが好きです' (Mom likes tempura).",
      },
      {
        promptJa: "日曜日に何人がすしを食べますか。",
        promptEn: "How many people will eat sushi on Sunday?",
        choices: ["一人", "二人", "三人", "四人"],
        correctIndex: 1,
        explanationEn: "The writer ('I') and the father will eat sushi — that's two people. Mother eats tempura.",
      },
      {
        promptJa: "母はすしについてどう思っていますか。",
        promptEn: "How does the mother feel about sushi?",
        choices: ["大好きです", "好きです", "あまり好きじゃありません", "きらいじゃありません"],
        correctIndex: 2,
        explanationEn: "The text states explicitly '母はすしがあまり好きじゃありません' (Mom doesn't like sushi very much).",
      },
    ],
  },
  {
    id: "n5-my-family",
    title: "私の家族",
    titleEn: "My Family",
    level: "N5",
    body: "私の家族は四人です。父、母、妹、私です。父は会社員です。母は先生です。妹は高校生です。妹はテニスがじょうずです。私は大学生で、英語をべんきょうしています。",
    bodyEn: "My family has four people: father, mother, my younger sister, and me. My father is a company employee. My mother is a teacher. My younger sister is a high school student. She is good at tennis. I am a university student and study English.",
    questions: [
      {
        promptJa: "家族は何人ですか。",
        promptEn: "How many people are in the family?",
        choices: ["三人", "四人", "五人", "六人"],
        correctIndex: 1,
        explanationEn: "The first sentence states '私の家族は四人です' (My family has four people).",
      },
      {
        promptJa: "母の仕事は何ですか。",
        promptEn: "What is the mother's job?",
        choices: ["会社員", "先生", "学生", "医者"],
        correctIndex: 1,
        explanationEn: "The passage says '母は先生です' (Mother is a teacher).",
      },
      {
        promptJa: "私は何をべんきょうしていますか。",
        promptEn: "What does the writer study?",
        choices: ["日本語", "英語", "数学", "音楽"],
        correctIndex: 1,
        explanationEn: "The writer says '英語をべんきょうしています' (I study English).",
      },
    ],
  },

  // ============================================================
  // N4 PASSAGES
  // ============================================================
  {
    id: "n4-school-festival",
    title: "学校のお祭り",
    titleEn: "School Festival",
    level: "N4",
    body: "先週の土曜日、大学で文化祭がありました。私のクラスはたこ焼きを作って売りました。朝から準備をして、お昼ごろにお店をオープンしました。たこ焼きは一皿三百円で、夕方までに二百皿売れました。お客さんがたくさん来てくれて、本当にうれしかったです。来年もまた参加したいと思います。",
    bodyEn: "Last Saturday, there was a culture festival at the university. My class made and sold takoyaki. We prepared from the morning and opened the shop around noon. Takoyaki was 300 yen per plate, and we sold 200 plates by evening. Many customers came, and we were really happy. I want to participate again next year.",
    questions: [
      {
        promptJa: "クラスは何を売りましたか。",
        promptEn: "What did the class sell?",
        choices: ["焼きそば", "たこ焼き", "おにぎり", "ジュース"],
        correctIndex: 1,
        explanationEn: "The text says '私のクラスはたこ焼きを作って売りました' (My class made and sold takoyaki).",
      },
      {
        promptJa: "全部でいくら売り上げましたか。",
        promptEn: "What was the total sales amount?",
        choices: ["三万円", "六万円", "十万円", "二十万円"],
        correctIndex: 1,
        explanationEn: "300 yen per plate × 200 plates = 60,000 yen.",
      },
      {
        promptJa: "書いた人はどう思いましたか。",
        promptEn: "How did the writer feel?",
        choices: ["つかれて、もう参加したくない", "お客さんが少なくてざんねんだった", "うれしくて、来年も参加したい", "売れなくて困った"],
        correctIndex: 2,
        explanationEn: "The writer says they were happy and want to participate again next year.",
      },
    ],
    vocabHints: [
      { ja: "文化祭", reading: "ぶんかさい", en: "culture festival" },
      { ja: "準備", reading: "じゅんび", en: "preparation" },
      { ja: "皿", reading: "さら", en: "plate (counter)" },
    ],
  },
  {
    id: "n4-travel-kyoto",
    title: "京都旅行",
    titleEn: "Trip to Kyoto",
    level: "N4",
    body: "夏休みに友だちと京都へ行きました。新幹線で東京から二時間半かかりました。京都は古いお寺がたくさんあって、とてもきれいでした。一日目はお寺を見て、二日目は着物を着て写真をとりました。三日目は雨が降ったので、ホテルでゆっくり休みました。お土産にお茶とおかしを買いました。今度は冬にも行ってみたいです。",
    bodyEn: "During summer vacation, I went to Kyoto with a friend. It took two and a half hours from Tokyo by Shinkansen. Kyoto has many old temples and was very beautiful. On day one we saw temples, and on day two we wore kimono and took photos. On day three it rained, so we relaxed at the hotel. As souvenirs I bought tea and sweets. Next time I'd also like to go in winter.",
    questions: [
      {
        promptJa: "東京から京都までどのぐらいかかりましたか。",
        promptEn: "How long did it take from Tokyo to Kyoto?",
        choices: ["一時間", "二時間", "二時間半", "三時間"],
        correctIndex: 2,
        explanationEn: "The text says '新幹線で東京から二時間半かかりました' (It took 2.5 hours by Shinkansen).",
      },
      {
        promptJa: "二日目に何をしましたか。",
        promptEn: "What did they do on the second day?",
        choices: ["お寺を見ました", "着物を着て写真をとりました", "ホテルで休みました", "お土産を買いました"],
        correctIndex: 1,
        explanationEn: "The text states '二日目は着物を着て写真をとりました' (Day 2: wore kimono and took photos).",
      },
      {
        promptJa: "なぜ三日目はホテルで休みましたか。",
        promptEn: "Why did they rest at the hotel on day three?",
        choices: ["つかれていたから", "お金がなかったから", "雨が降っていたから", "友だちが病気だったから"],
        correctIndex: 2,
        explanationEn: "The passage says '三日目は雨が降ったので、ホテルでゆっくり休みました' (It rained on day three, so they rested at the hotel).",
      },
    ],
    vocabHints: [
      { ja: "新幹線", reading: "しんかんせん", en: "bullet train" },
      { ja: "着物", reading: "きもの", en: "kimono" },
      { ja: "お土産", reading: "おみやげ", en: "souvenir" },
    ],
  },
  {
    id: "n4-weather-forecast",
    title: "今週の天気",
    titleEn: "This Week's Weather",
    level: "N4",
    body: "今週の天気についてお伝えします。月曜日と火曜日は晴れて、気温も二十五度ぐらいで過ごしやすいでしょう。水曜日から雨が降り始めて、木曜日は強い風もふきます。傘を忘れないでください。週末の土曜日と日曜日はまた晴れますが、気温が下がって少し寒くなります。出かけるときは、上着を持っていったほうがいいです。",
    bodyEn: "Let me tell you about this week's weather. Monday and Tuesday will be sunny with temperatures around 25 degrees, comfortable. From Wednesday it will start to rain, and Thursday will also have strong winds. Please don't forget your umbrella. The weekend (Saturday and Sunday) will be sunny again, but temperatures will drop and it will be a bit cold. When going out, you should bring a jacket.",
    questions: [
      {
        promptJa: "いつ雨が降り始めますか。",
        promptEn: "When does it start to rain?",
        choices: ["月曜日から", "水曜日から", "木曜日から", "土曜日から"],
        correctIndex: 1,
        explanationEn: "The text says '水曜日から雨が降り始めて' (Rain starts from Wednesday).",
      },
      {
        promptJa: "木曜日はどんな天気ですか。",
        promptEn: "What is the weather like on Thursday?",
        choices: ["晴れて気温が高い", "雨と強い風", "雪が降る", "くもりで暖かい"],
        correctIndex: 1,
        explanationEn: "Thursday continues the rain and adds strong winds (強い風もふきます).",
      },
      {
        promptJa: "週末はどうしますか。",
        promptEn: "What should you do on the weekend?",
        choices: ["傘を持っていく", "上着を持っていく", "サングラスを持っていく", "家にいる"],
        correctIndex: 1,
        explanationEn: "The text recommends bringing a jacket because temperatures drop on the weekend.",
      },
    ],
    vocabHints: [
      { ja: "気温", reading: "きおん", en: "temperature" },
      { ja: "ふく", reading: "ふく", en: "to blow (wind)" },
      { ja: "上着", reading: "うわぎ", en: "jacket / outerwear" },
    ],
  },

  // ============================================================
  // N3 PASSAGES
  // ============================================================
  {
    id: "n3-work-life-balance",
    title: "仕事と生活のバランス",
    titleEn: "Work-Life Balance",
    level: "N3",
    body: "近年、日本でも「ワークライフバランス」という言葉をよく聞くようになりました。長時間働くことが当たり前だった時代から、家族や趣味の時間を大切にする生き方が広まりつつあります。ある調査によれば、若い世代の七割以上が「給料が少し下がっても、自分の時間がほしい」と答えています。会社の側でも、在宅勤務やフレックス制度を取り入れる例が増えています。ただし、仕事の量は変わらないため、効率よく働く工夫が今まで以上に求められています。バランスを取ることは簡単ではありませんが、自分にとって何が大切かを考えるよい機会になるかもしれません。",
    bodyEn: "In recent years, the phrase 'work-life balance' has become commonly heard in Japan as well. From an era when working long hours was the norm, a way of life that values time with family and hobbies is spreading. According to one survey, more than 70% of the younger generation answered that they want their own time even if their salary decreases slightly. On the company side as well, examples of adopting remote work and flex-time systems are increasing. However, since the amount of work hasn't changed, ways of working efficiently are now more in demand than ever. Striking a balance isn't easy, but it may be a good opportunity to think about what's important to you.",
    questions: [
      {
        promptJa: "若い世代はどう考えていますか。",
        promptEn: "How does the younger generation think?",
        choices: [
          "給料が高い方がいい",
          "給料が下がっても自分の時間がほしい",
          "長時間働くことは当然だ",
          "会社の制度は変えるべきでない",
        ],
        correctIndex: 1,
        explanationEn: "The survey results show 70%+ of young people prefer personal time even with lower pay.",
      },
      {
        promptJa: "会社はどう変わってきていますか。",
        promptEn: "How are companies changing?",
        choices: [
          "在宅勤務やフレックス制度が増えている",
          "残業時間が増えている",
          "給料を上げている",
          "新しい社員を雇わなくなった",
        ],
        correctIndex: 0,
        explanationEn: "The text says companies are increasingly adopting remote work and flex-time systems.",
      },
      {
        promptJa: "本文の内容と合っているのはどれですか。",
        promptEn: "Which matches the content of the passage?",
        choices: [
          "仕事の量は減ったので楽になった",
          "バランスを取るのは簡単になった",
          "効率的に働くことが今まで以上に必要だ",
          "若い人は仕事より給料を重視している",
        ],
        correctIndex: 2,
        explanationEn: "The passage explicitly says efficient working is now more required than ever (今まで以上に求められています).",
      },
    ],
    vocabHints: [
      { ja: "在宅勤務", reading: "ざいたくきんむ", en: "telework / working from home" },
      { ja: "効率", reading: "こうりつ", en: "efficiency" },
      { ja: "工夫", reading: "くふう", en: "ingenuity / creative effort" },
    ],
  },
  {
    id: "n3-convenience-stores",
    title: "コンビニの変化",
    titleEn: "Changes in Convenience Stores",
    level: "N3",
    body: "日本のコンビニエンスストアは、ただ商品を売る場所ではなくなってきています。最近は宅配便の受け取りや銀行のATM、公共料金の支払いなど、さまざまなサービスが利用できます。さらに、温かいお弁当やコーヒー、新鮮な野菜まで取り扱う店も増えています。一人暮らしの高齢者にとっては、近くにコンビニがあるかどうかが生活の質に大きく影響すると言われています。一方で、二十四時間営業の見直しや、店員の不足など、課題も多くあります。コンビニ業界はこれからも変化を続け、私たちの生活に欠かせない存在になっていくでしょう。",
    bodyEn: "Japan's convenience stores have become more than just places that sell products. Recently various services like parcel pickup, bank ATMs, and utility payments are available. Furthermore, more stores handle warm bento, coffee, and even fresh vegetables. For elderly people living alone, whether or not there is a nearby convenience store is said to greatly affect their quality of life. On the other hand, there are many issues such as reviewing 24-hour operations and staff shortages. The convenience store industry will continue to change and become an indispensable presence in our lives.",
    questions: [
      {
        promptJa: "最近のコンビニで利用できるサービスはどれですか。",
        promptEn: "Which service is available at recent convenience stores?",
        choices: [
          "病院の受付",
          "公共料金の支払い",
          "車の修理",
          "国際電話",
        ],
        correctIndex: 1,
        explanationEn: "The passage lists '公共料金の支払い' (utility payments) among new services.",
      },
      {
        promptJa: "コンビニが高齢者にとって重要なのはなぜですか。",
        promptEn: "Why are convenience stores important for the elderly?",
        choices: [
          "値段が安いから",
          "友達ができるから",
          "生活の質に影響するから",
          "薬を売っているから",
        ],
        correctIndex: 2,
        explanationEn: "The text says '生活の質に大きく影響する' (greatly affects quality of life) for elderly people living alone.",
      },
      {
        promptJa: "コンビニ業界の課題は何ですか。",
        promptEn: "What are the challenges in the convenience store industry?",
        choices: [
          "値段が高すぎること",
          "二十四時間営業の見直しと人手不足",
          "外国人客が多すぎること",
          "商品の種類が少ないこと",
        ],
        correctIndex: 1,
        explanationEn: "The passage explicitly mentions '二十四時間営業の見直しや、店員の不足' (reviewing 24-hour operations and staff shortages).",
      },
    ],
    vocabHints: [
      { ja: "宅配便", reading: "たくはいびん", en: "home delivery service" },
      { ja: "公共料金", reading: "こうきょうりょうきん", en: "utility fees" },
      { ja: "高齢者", reading: "こうれいしゃ", en: "elderly person" },
      { ja: "見直し", reading: "みなおし", en: "review / reconsideration" },
    ],
  },
  {
    id: "n3-reading-habits",
    title: "若者の読書ばなれ",
    titleEn: "Young People's Move Away from Reading",
    level: "N3",
    body: "「最近の若者は本を読まなくなった」とよく言われます。たしかに、電車の中でも本を開いている人は減り、ほとんどの人がスマートフォンを見ています。しかし、本当に若者は文字を読まなくなったのでしょうか。あるアンケートでは、十代から二十代の人が一日に読む文字の量はむしろ昔より増えているという結果が出ました。SNSのメッセージ、ニュース記事、ブログなど、画面上で読む文字が大量にあるからです。ただし、長い文章を最後まで読み切る力は弱くなっているという指摘もあります。情報をすばやく処理する能力が育つ一方で、じっくり考えながら読む時間は減っているのかもしれません。本を読むことには、画面ではえられない深い体験があるはずです。",
    bodyEn: "It's often said that 'young people these days don't read books anymore.' Certainly, fewer people are seen with open books on trains, and most are looking at smartphones. But have young people really stopped reading text? One survey showed that the amount of text people in their teens and twenties read per day has actually increased compared to the past. There is a huge amount of on-screen text from SNS messages, news articles, blogs, etc. However, it has been pointed out that the ability to read long texts to the end has weakened. While the ability to quickly process information grows, the time spent reading carefully and thoughtfully may be decreasing. Reading books should offer a deep experience that screens cannot provide.",
    questions: [
      {
        promptJa: "アンケートの結果はどうでしたか。",
        promptEn: "What were the survey results?",
        choices: [
          "若者は昔より文字を読まない",
          "若者が読む文字の量はむしろ昔より増えている",
          "若者は本だけを読んでいる",
          "若者は文字を読むのが嫌いになっている",
        ],
        correctIndex: 1,
        explanationEn: "The text says the amount of text young people read per day has increased compared to the past.",
      },
      {
        promptJa: "若者の読み方の問題は何ですか。",
        promptEn: "What is the problem with young people's reading style?",
        choices: [
          "文字を全く読めない",
          "外国語の本しか読まない",
          "長い文章を最後まで読み切る力が弱い",
          "本を買うお金がない",
        ],
        correctIndex: 2,
        explanationEn: "The passage states '長い文章を最後まで読み切る力は弱くなっている' (the ability to read long texts through is weakening).",
      },
      {
        promptJa: "筆者は本を読むことについてどう考えていますか。",
        promptEn: "What does the author think about reading books?",
        choices: [
          "本はもう必要ない",
          "画面で読む方がいい",
          "画面ではえられない深い体験がある",
          "若者は本を読むべきだと強くおこっている",
        ],
        correctIndex: 2,
        explanationEn: "The author concludes that books offer 'a deep experience that screens cannot provide' (画面ではえられない深い体験).",
      },
    ],
    vocabHints: [
      { ja: "読書ばなれ", reading: "どくしょばなれ", en: "moving away from reading" },
      { ja: "指摘", reading: "してき", en: "pointing out / indication" },
      { ja: "処理", reading: "しょり", en: "processing / handling" },
      { ja: "じっくり", reading: "じっくり", en: "carefully / thoroughly" },
    ],
  },

  // ============================================================
  // N2 / BJT PASSAGES
  // ============================================================
  {
    id: "bjt-quarterly-sales",
    title: "第三四半期 売上報告",
    titleEn: "Q3 Sales Report",
    level: "N2_BJT",
    body: "本年度第三四半期(十月〜十二月)の売上高は、前年同期比で八%増加し、約四十二億円となりました。特に海外向け輸出が好調で、アジア地域での売上が前年比一八%伸びました。一方、国内市場は原材料の値上がりにより販売価格を引き上げたため、販売数量がやや減少しました。利益率は二二%で、前年同期の二〇%から二ポイント改善しました。来期は新製品「エコシリーズ」の投入を予定しており、環境意識の高まりを背景に、さらなる成長を見込んでおります。なお、円安の影響により、海外売上の換算額は実態以上に増加して見える点にご留意ください。",
    bodyEn: "Q3 (Oct–Dec) of this fiscal year saw sales increase 8% year-on-year, reaching approximately 4.2 billion yen. Exports overseas were particularly strong, with sales in the Asia region growing 18% year-on-year. On the other hand, in the domestic market, due to rising raw material costs we raised selling prices, and sales volume slightly decreased. The profit margin was 22%, a 2-point improvement from 20% in the same period last year. Next term we plan to launch a new product line 'Eco Series' and, against a backdrop of rising environmental awareness, anticipate further growth. Note that due to yen depreciation, the converted overseas sales figures may appear inflated compared to actual conditions.",
    questions: [
      {
        promptJa: "第三四半期の売上高は前年同期比でどう変化しましたか。",
        promptEn: "How did Q3 sales change year-on-year?",
        choices: ["八%減少した", "八%増加した", "一八%減少した", "二二%増加した"],
        correctIndex: 1,
        explanationEn: "The opening sentence states sales increased 8% year-on-year (前年同期比で八%増加).",
      },
      {
        promptJa: "国内市場で販売数量が減少した理由は何ですか。",
        promptEn: "Why did domestic sales volume decrease?",
        choices: [
          "新製品が出なかったから",
          "原材料の値上がりで販売価格を上げたから",
          "競合他社が増えたから",
          "店舗の数が減ったから",
        ],
        correctIndex: 1,
        explanationEn: "The text says '原材料の値上がりにより販売価格を引き上げたため、販売数量がやや減少' (raw material price increases led to higher selling prices, reducing sales volume).",
      },
      {
        promptJa: "海外売上について注意すべきことは何ですか。",
        promptEn: "What should be noted about overseas sales?",
        choices: [
          "輸出量が大幅に減っている",
          "アジア以外の地域では赤字である",
          "円安の影響で換算額が実態以上に増加して見える",
          "新製品はまだ販売していない",
        ],
        correctIndex: 2,
        explanationEn: "The final sentence cautions that yen depreciation makes converted overseas sales figures look inflated.",
      },
    ],
    vocabHints: [
      { ja: "四半期", reading: "しはんき", en: "quarter (fiscal)" },
      { ja: "前年同期比", reading: "ぜんねんどうきひ", en: "year-on-year (same period)" },
      { ja: "原材料", reading: "げんざいりょう", en: "raw materials" },
      { ja: "利益率", reading: "りえきりつ", en: "profit margin" },
      { ja: "円安", reading: "えんやす", en: "weak yen / yen depreciation" },
      { ja: "換算", reading: "かんさん", en: "conversion (currency)" },
    ],
  },
  {
    id: "bjt-client-email",
    title: "取引先からの依頼メール",
    titleEn: "Request Email from a Client",
    level: "N2_BJT",
    body: "件名：来週のお打ち合わせの件\n\n株式会社サクラ商事\n営業部 山田様\n\nいつも大変お世話になっております。鈴木商会の佐藤でございます。\n\n先日ご提案いただきました新商品の件につきまして、社内で検討いたしました結果、ぜひ詳しくお話を伺いたいと考えております。つきましては、来週中にお打ち合わせの機会を頂戴できればと存じます。\n\n弊社の都合といたしましては、以下の日程が候補となります。\n・三月十二日(火) 十四時〜十六時\n・三月十三日(水) 十時〜十二時\n・三月十四日(木) 十五時〜十七時\n\n上記でご都合のよろしい日時をお知らせください。場所は弊社会議室を予定しておりますが、ご希望があればオンラインでも対応可能です。\n\nなお、当日は資料の最終版を拝見できればと存じます。\n\nお忙しいところ恐縮ですが、ご検討のほどよろしくお願い申し上げます。\n\n鈴木商会 購買部 佐藤太郎",
    bodyEn: "Subject: Re: Next week's meeting\n\nSakura Trading Co., Ltd.\nSales Dept., Mr. Yamada\n\nThank you for your continued support. This is Sato of Suzuki Shokai.\n\nRegarding the new product you proposed the other day, after internal review we would like to hear more details. Therefore, we would like to request a meeting next week.\n\nAt our convenience, the following dates are candidates:\n・Tue Mar 12, 14:00–16:00\n・Wed Mar 13, 10:00–12:00\n・Thu Mar 14, 15:00–17:00\n\nPlease let us know which date and time works for you. The location will be our conference room, but if you prefer, online is also possible.\n\nAlso, on the day, we would like to review the final version of the materials.\n\nWe apologize for the inconvenience but thank you in advance for your consideration.\n\nSuzuki Shokai, Purchasing Dept., Sato Taro",
    questions: [
      {
        promptJa: "このメールの目的は何ですか。",
        promptEn: "What is the purpose of this email?",
        choices: [
          "新商品を売り込むこと",
          "打ち合わせの日程を決めること",
          "請求書を送ること",
          "クレームを伝えること",
        ],
        correctIndex: 1,
        explanationEn: "The email proposes three meeting times and asks the recipient to choose one, so its purpose is to schedule a meeting.",
      },
      {
        promptJa: "場所について何と言っていますか。",
        promptEn: "What is said about the location?",
        choices: [
          "山田様の会社で行う",
          "カフェで行う",
          "弊社会議室を予定しているがオンラインも可能",
          "場所はまだ決まっていない",
        ],
        correctIndex: 2,
        explanationEn: "The email says the venue will be the writer's (Suzuki Shokai's) conference room but online is possible if preferred.",
      },
      {
        promptJa: "佐藤さんは当日何を確認したいと言っていますか。",
        promptEn: "What does Sato want to check on the day?",
        choices: [
          "値段表",
          "資料の最終版",
          "山田様の名刺",
          "契約書のサイン",
        ],
        correctIndex: 1,
        explanationEn: "The email states '当日は資料の最終版を拝見できればと存じます' (we'd like to see the final version of the materials on the day).",
      },
    ],
    vocabHints: [
      { ja: "件名", reading: "けんめい", en: "email subject line" },
      { ja: "頂戴する", reading: "ちょうだいする", en: "to receive (humble)" },
      { ja: "弊社", reading: "へいしゃ", en: "our company (humble)" },
      { ja: "拝見する", reading: "はいけんする", en: "to view (humble)" },
      { ja: "恐縮", reading: "きょうしゅく", en: "apologetic feeling" },
    ],
  },
  {
    id: "bjt-office-procedure",
    title: "社内規定の変更について",
    titleEn: "Changes to Internal Procedures",
    level: "N2_BJT",
    body: "総務部より、来月一日より施行される社内規定の変更点についてお知らせします。第一に、経費精算の手続きが電子化され、これまで紙で提出していた領収書はすべて専用システムにアップロードしていただく形となります。原本の保管は不要ですが、画像が鮮明であることをご確認ください。第二に、出張申請の承認フローが見直され、課長承認のみで完了していたものが、五万円を超える場合には部長承認も必要となります。第三に、在宅勤務制度がさらに拡充され、これまで週二日までだった上限が週三日に変更されます。ただし、業務の性質上、対面での対応が必要な部署については従来通りといたします。ご不明な点がございましたら、総務部までお問い合わせください。皆様のご理解とご協力をお願い申し上げます。",
    bodyEn: "From the General Affairs Department, here are the changes to internal regulations effective from the 1st of next month. First, expense reimbursement procedures have been digitized; all receipts previously submitted on paper must now be uploaded to a dedicated system. You don't need to keep the originals, but please ensure that the images are clear. Second, the business trip approval flow has been revised: what previously was completed with only section chief approval will now require department head approval as well for amounts exceeding 50,000 yen. Third, the remote work system has been expanded: the previous cap of two days per week is changed to three days per week. However, departments that require in-person work due to the nature of their duties will remain as before. If you have any questions, please contact General Affairs. We ask for your understanding and cooperation.",
    questions: [
      {
        promptJa: "経費精算はどのように変わりますか。",
        promptEn: "How does expense reimbursement change?",
        choices: [
          "紙の領収書のみ受け付ける",
          "領収書をシステムにアップロードする方式になる",
          "経費精算はできなくなる",
          "課長が直接お金を渡す",
        ],
        correctIndex: 1,
        explanationEn: "The text says receipts will be uploaded to a dedicated system instead of being submitted on paper.",
      },
      {
        promptJa: "出張申請に部長承認が必要となるのはどんな場合ですか。",
        promptEn: "When is department head approval required for business trips?",
        choices: [
          "すべての出張",
          "海外出張のみ",
          "金額が五万円を超える場合",
          "週末の出張のみ",
        ],
        correctIndex: 2,
        explanationEn: "The passage states '五万円を超える場合には部長承認も必要' (department head approval is required for amounts over 50,000 yen).",
      },
      {
        promptJa: "在宅勤務についての説明として正しいものはどれですか。",
        promptEn: "Which is correct about the remote work change?",
        choices: [
          "全社員が週五日在宅勤務できる",
          "在宅勤務制度は廃止される",
          "週二日から週三日に上限が拡大されるが、対面が必要な部署は対象外",
          "新人だけが在宅勤務できるようになる",
        ],
        correctIndex: 2,
        explanationEn: "The cap is raised from 2 to 3 days per week, but departments requiring face-to-face work are excluded.",
      },
    ],
    vocabHints: [
      { ja: "総務部", reading: "そうむぶ", en: "General Affairs Department" },
      { ja: "施行", reading: "しこう", en: "enforcement / coming into effect" },
      { ja: "経費精算", reading: "けいひせいさん", en: "expense reimbursement" },
      { ja: "原本", reading: "げんぽん", en: "original document" },
      { ja: "承認フロー", reading: "しょうにんフロー", en: "approval flow" },
      { ja: "拡充", reading: "かくじゅう", en: "expansion" },
      { ja: "従来", reading: "じゅうらい", en: "as before / conventional" },
    ],
  },
];
