// Listening prompts: realistic dialogues and monologues with comprehension
// questions. Used for both BJT_LISTENING and BJT_LISTENING_READING parts.

export type ListeningPrompt = {
  id: string;
  title: string;             // descriptive title
  scenario: string;          // brief scenario in English
  level: "N5" | "N4" | "N3" | "N2_BJT";
  partKind: "BJT_LISTENING" | "BJT_LISTENING_READING";
  transcriptJa: string;      // full transcript in Japanese (audio script)
  transcriptEn: string;      // English translation
  durationSec: number;       // approximate audio duration in seconds
  questions: {
    promptJa: string;
    promptEn: string;
    choices: string[];
    correctIndex: number;
    explanationEn: string;
  }[];
};

export const LISTENING_PROMPTS: ListeningPrompt[] = [
  // ============================================================
  // N5 — simple dialogues (3)
  // ============================================================
  {
    id: "listen-n5-1",
    title: "レストランで注文",
    scenario: "A customer orders lunch at a small restaurant.",
    level: "N5",
    partKind: "BJT_LISTENING",
    transcriptJa:
      "A: いらっしゃいませ。何になさいますか。\n" +
      "B: えーと、ラーメンを一つお願いします。\n" +
      "A: かしこまりました。お飲み物はいかがですか。\n" +
      "B: 水でいいです。\n" +
      "A: はい、ラーメンとお水ですね。少々お待ちください。",
    transcriptEn:
      "A: Welcome. What would you like?\n" +
      "B: Um, one ramen, please.\n" +
      "A: Certainly. Would you like something to drink?\n" +
      "B: Water is fine.\n" +
      "A: Yes, ramen and water. Please wait a moment.",
    durationSec: 25,
    questions: [
      {
        promptJa: "お客さんは何を注文しましたか。",
        promptEn: "What did the customer order?",
        choices: ["うどんとお茶", "ラーメンと水", "そばとビール", "カレーとコーヒー"],
        correctIndex: 1,
        explanationEn: "The customer ordered ramen and the staff confirmed 'ramen and water'. Water (お水) is the drink, not tea or coffee.",
      },
      {
        promptJa: "お店の人は最後に何と言いましたか。",
        promptEn: "What did the staff say at the end?",
        choices: ["いらっしゃいませ", "ありがとうございました", "少々お待ちください", "また来てください"],
        correctIndex: 2,
        explanationEn: "The final line is 少々お待ちください ('Please wait a moment'). The other lines either appear earlier or never.",
      },
    ],
  },
  {
    id: "listen-n5-2",
    title: "今、何時ですか",
    scenario: "Two friends meet on the street and one asks the time.",
    level: "N5",
    partKind: "BJT_LISTENING",
    transcriptJa:
      "A: すみません、今、何時ですか。\n" +
      "B: 今ですか。ちょっと待ってください。あ、三時十五分です。\n" +
      "A: 三時十五分ですね。ありがとうございます。\n" +
      "B: いいえ。あ、急がないと。じゃあ、また明日。\n" +
      "A: はい、また明日。",
    transcriptEn:
      "A: Excuse me, what time is it now?\n" +
      "B: Now? Please wait a moment. Oh, it's 3:15.\n" +
      "A: 3:15, right? Thank you.\n" +
      "B: You're welcome. Oh, I'd better hurry. See you tomorrow then.\n" +
      "A: Yes, see you tomorrow.",
    durationSec: 22,
    questions: [
      {
        promptJa: "今、何時ですか。",
        promptEn: "What time is it now?",
        choices: ["三時五分", "三時十五分", "三時五十分", "十三時十五分"],
        correctIndex: 1,
        explanationEn: "B clearly says 三時十五分 (3:15) and A repeats it for confirmation.",
      },
      {
        promptJa: "二人はいつまた会いますか。",
        promptEn: "When will the two meet again?",
        choices: ["今日", "明日", "明後日", "来週"],
        correctIndex: 1,
        explanationEn: "Both say また明日 ('see you tomorrow') at the end.",
      },
    ],
  },
  {
    id: "listen-n5-3",
    title: "朝のあいさつ",
    scenario: "Two coworkers exchange morning greetings in the office.",
    level: "N5",
    partKind: "BJT_LISTENING",
    transcriptJa:
      "A: 田中さん、おはようございます。\n" +
      "B: あ、佐藤さん、おはようございます。今日は早いですね。\n" +
      "A: ええ、八時の電車で来ました。田中さんは?\n" +
      "B: 私はいつも九時ごろです。今日はちょっと遅くなりました。\n" +
      "A: そうですか。じゃあ、お先に。",
    transcriptEn:
      "A: Mr./Ms. Tanaka, good morning.\n" +
      "B: Oh, Mr./Ms. Sato, good morning. You're early today.\n" +
      "A: Yes, I came on the 8 o'clock train. How about you?\n" +
      "B: I usually arrive around 9. I'm a bit late today.\n" +
      "A: I see. Well, see you later.",
    durationSec: 28,
    questions: [
      {
        promptJa: "佐藤さんは何時の電車で来ましたか。",
        promptEn: "What time train did Sato take?",
        choices: ["七時", "八時", "九時", "十時"],
        correctIndex: 1,
        explanationEn: "Sato says 八時の電車で来ました ('I came on the 8 o'clock train').",
      },
      {
        promptJa: "田中さんは普段、何時ごろ会社に来ますか。",
        promptEn: "Around what time does Tanaka usually come to work?",
        choices: ["八時ごろ", "九時ごろ", "十時ごろ", "決まっていない"],
        correctIndex: 1,
        explanationEn: "Tanaka says 私はいつも九時ごろです ('I'm usually around 9').",
      },
    ],
  },

  // ============================================================
  // N4 — making plans, school, daily routines (3)
  // ============================================================
  {
    id: "listen-n4-1",
    title: "週末の予定",
    scenario: "Two friends plan their weekend over the phone.",
    level: "N4",
    partKind: "BJT_LISTENING",
    transcriptJa:
      "A: もしもし、由美? 週末、何か予定ある?\n" +
      "B: 土曜日は妹と買い物に行くんだけど、日曜日は空いてるよ。\n" +
      "A: じゃあ、日曜日に新しくできたカフェに行かない? 駅の近くなんだけど。\n" +
      "B: いいね。何時ごろがいい?\n" +
      "A: 二時はどう? お昼の後で、ゆっくり話せると思う。\n" +
      "B: 分かった。じゃあ、二時に駅で待ち合わせしよう。\n" +
      "A: うん、楽しみにしてる。",
    transcriptEn:
      "A: Hello, Yumi? Do you have any plans this weekend?\n" +
      "B: On Saturday I'm going shopping with my sister, but Sunday is free.\n" +
      "A: Then on Sunday, want to go to that new cafe? It's near the station.\n" +
      "B: Sounds good. What time?\n" +
      "A: How about 2? After lunch, so we can chat at our leisure.\n" +
      "B: Got it. Let's meet at 2 at the station.\n" +
      "A: Yeah, looking forward to it.",
    durationSec: 45,
    questions: [
      {
        promptJa: "二人はいつ会いますか。",
        promptEn: "When will the two meet?",
        choices: ["土曜日の二時", "土曜日の午後", "日曜日の二時", "日曜日の午前"],
        correctIndex: 2,
        explanationEn: "They settle on Sunday at 2. Saturday is taken by Yumi's shopping plans.",
      },
      {
        promptJa: "二人はどこで待ち合わせしますか。",
        promptEn: "Where will they meet?",
        choices: ["カフェの前", "由美の家", "駅", "デパート"],
        correctIndex: 2,
        explanationEn: "Yumi says 二時に駅で待ち合わせしよう ('let's meet at the station at 2').",
      },
      {
        promptJa: "由美さんは土曜日に何をしますか。",
        promptEn: "What is Yumi doing on Saturday?",
        choices: ["カフェに行く", "妹と買い物に行く", "家でゆっくりする", "勉強する"],
        correctIndex: 1,
        explanationEn: "Yumi says 土曜日は妹と買い物に行くんだけど ('on Saturday I'm going shopping with my sister').",
      },
    ],
  },
  {
    id: "listen-n4-2",
    title: "学校の文化祭",
    scenario: "A student announces upcoming school festival activities to a classmate.",
    level: "N4",
    partKind: "BJT_LISTENING",
    transcriptJa:
      "A: 来月、文化祭があるんだよ。\n" +
      "B: 本当? いつ?\n" +
      "A: 十月の二十日と二十一日、土曜日と日曜日。私たちのクラスは、たこ焼きの店をやることになったんだ。\n" +
      "B: たこ焼き? おいしそう。私も手伝いたいな。\n" +
      "A: ぜひ来て。準備は今週から始まるから、放課後に教室に来てくれる?\n" +
      "B: 分かった。火曜日と木曜日なら大丈夫。\n" +
      "A: ありがとう、助かるよ。",
    transcriptEn:
      "A: Next month there's the culture festival.\n" +
      "B: Really? When?\n" +
      "A: October 20th and 21st — Saturday and Sunday. Our class has decided to run a takoyaki stall.\n" +
      "B: Takoyaki? Sounds delicious. I'd like to help too.\n" +
      "A: Please do come. Preparations start this week, so could you come to the classroom after school?\n" +
      "B: Got it. Tuesday and Thursday work for me.\n" +
      "A: Thanks, that helps a lot.",
    durationSec: 50,
    questions: [
      {
        promptJa: "文化祭はいつですか。",
        promptEn: "When is the culture festival?",
        choices: ["十月十日と十一日", "十月二十日と二十一日", "十一月二十日と二十一日", "九月の週末"],
        correctIndex: 1,
        explanationEn: "A specifies 十月の二十日と二十一日 (October 20th and 21st).",
      },
      {
        promptJa: "クラスは何の店をしますか。",
        promptEn: "What kind of stall is the class running?",
        choices: ["お好み焼きの店", "たこ焼きの店", "カレーの店", "ジュースの店"],
        correctIndex: 1,
        explanationEn: "A explicitly says たこ焼きの店をやることになった ('decided to run a takoyaki stall').",
      },
      {
        promptJa: "Bさんはいつ手伝いに来ますか。",
        promptEn: "When will B come to help?",
        choices: ["毎日", "月曜日と水曜日", "火曜日と木曜日", "週末だけ"],
        correctIndex: 2,
        explanationEn: "B says 火曜日と木曜日なら大丈夫 ('Tuesday and Thursday work for me').",
      },
    ],
  },
  {
    id: "listen-n4-3",
    title: "毎日の生活",
    scenario: "A student describes their daily routine in a self-introduction.",
    level: "N4",
    partKind: "BJT_LISTENING",
    transcriptJa:
      "私は毎朝六時半に起きます。それから三十分くらい走って、シャワーを浴びてから朝ご飯を食べます。" +
      "学校までは自転車で十五分くらいです。授業は九時から三時までです。" +
      "学校が終わってから、図書館で二時間ぐらい勉強します。家に帰るのは大体六時ごろで、夕飯の後は少しテレビを見て、十一時に寝ます。" +
      "週末は家族と過ごす時間が多いです。",
    transcriptEn:
      "Every morning I get up at 6:30. Then I run for about 30 minutes, take a shower, and eat breakfast. " +
      "It takes about 15 minutes by bicycle to school. Classes are from 9 to 3. " +
      "After school I study for about two hours at the library. I get home around 6, watch a little TV after dinner, and go to bed at 11. " +
      "On weekends I spend a lot of time with my family.",
    durationSec: 55,
    questions: [
      {
        promptJa: "話している人は朝、何をしますか。",
        promptEn: "What does the speaker do in the morning?",
        choices: ["散歩", "ジョギング", "水泳", "ヨガ"],
        correctIndex: 1,
        explanationEn: "The speaker runs (走って) for about 30 minutes — i.e., jogging.",
      },
      {
        promptJa: "学校に何で行きますか。",
        promptEn: "How does the speaker go to school?",
        choices: ["バス", "電車", "自転車", "歩いて"],
        correctIndex: 2,
        explanationEn: "学校までは自転車で十五分くらいです — by bicycle, about 15 minutes.",
      },
      {
        promptJa: "学校が終わってから何をしますか。",
        promptEn: "What does the speaker do after school?",
        choices: ["すぐ家に帰る", "図書館で勉強する", "友達と遊ぶ", "アルバイトする"],
        correctIndex: 1,
        explanationEn: "図書館で二時間ぐらい勉強します — studies at the library for about two hours.",
      },
    ],
  },

  // ============================================================
  // N3 — longer dialogues (2)
  // ============================================================
  {
    id: "listen-n3-1",
    title: "引っ越しの相談",
    scenario: "Two friends discuss whether one of them should move closer to work.",
    level: "N3",
    partKind: "BJT_LISTENING",
    transcriptJa:
      "A: 最近、通勤がつらくてさ。片道一時間半もかかるんだよ。\n" +
      "B: それは大変だね。引っ越しは考えてないの?\n" +
      "A: 考えてはいるんだけど、会社の近くは家賃が高くて。今より三万円ぐらい上がりそう。\n" +
      "B: でも、毎日三時間も電車に乗ってると、体も疲れるし、自由な時間も減るよね。\n" +
      "A: そうなんだよ。睡眠時間も足りないし、最近は休みの日もぐったりしてる。\n" +
      "B: それなら、思い切って引っ越したほうがいいんじゃない? 健康のほうが大事だよ。\n" +
      "A: そうだね。来月、不動産屋に相談してみるよ。",
    transcriptEn:
      "A: Lately, commuting has been rough. It takes me an hour and a half each way.\n" +
      "B: That's tough. Have you thought about moving?\n" +
      "A: I have, but rent near the company is expensive. It would go up by about 30,000 yen.\n" +
      "B: But spending three hours a day on the train wears out your body and cuts into your free time.\n" +
      "A: Right. I'm not sleeping enough either, and lately I'm exhausted on my days off too.\n" +
      "B: Then maybe you should bite the bullet and move. Your health matters more.\n" +
      "A: You're right. I'll consult with a real estate agent next month.",
    durationSec: 75,
    questions: [
      {
        promptJa: "Aさんの通勤時間はどのくらいですか。",
        promptEn: "How long is A's commute?",
        choices: ["片道三十分", "片道一時間", "片道一時間半", "片道二時間"],
        correctIndex: 2,
        explanationEn: "A says 片道一時間半 ('an hour and a half each way').",
      },
      {
        promptJa: "Aさんが引っ越しをためらう理由は何ですか。",
        promptEn: "Why is A hesitant to move?",
        choices: [
          "会社が遠くなるから",
          "家族が反対しているから",
          "会社の近くは家賃が高いから",
          "今の家が気に入っているから",
        ],
        correctIndex: 2,
        explanationEn: "A explains 会社の近くは家賃が高くて...今より三万円ぐらい上がりそう (rent near the company is high — about 30,000 yen more).",
      },
      {
        promptJa: "Aさんは最後に何をすると言いましたか。",
        promptEn: "What did A say they would do at the end?",
        choices: [
          "すぐに引っ越す",
          "不動産屋に相談する",
          "会社をやめる",
          "もっと考える",
        ],
        correctIndex: 1,
        explanationEn: "A concludes 来月、不動産屋に相談してみるよ ('I'll consult with a real estate agent next month').",
      },
    ],
  },
  {
    id: "listen-n3-2",
    title: "新しいスマートフォン",
    scenario: "Two coworkers debate the merits of switching phones.",
    level: "N3",
    partKind: "BJT_LISTENING_READING",
    transcriptJa:
      "A: 鈴木さん、新しいスマホ、買ったんですか?\n" +
      "B: ええ、先週やっと。前のは三年も使ってて、バッテリーがすぐ切れるようになっちゃって。\n" +
      "A: なるほど。私も買い替えようかなと思ってるんですけど、最近のは高すぎて迷ってます。\n" +
      "B: 確かに高いですよね。でも、分割払いにすれば月々の負担はそれほどでもないですよ。\n" +
      "A: そうですか。機能的にはどうですか? カメラとか。\n" +
      "B: カメラはすごくいいですね。暗いところでもきれいに撮れます。ただ、慣れるまでは操作が複雑で大変でした。\n" +
      "A: そこが心配なんですよね。年配の母にも勧めたいんですけど。\n" +
      "B: それなら、操作が簡単なモデルもあるので、お店で相談してみるといいですよ。",
    transcriptEn:
      "A: Suzuki, did you buy a new smartphone?\n" +
      "B: Yes, finally last week. I'd been using my old one for three years and the battery was dying fast.\n" +
      "A: I see. I'm thinking of upgrading too, but recent models are so expensive I can't decide.\n" +
      "B: They are pricey. But with monthly installments, the burden each month isn't that bad.\n" +
      "A: I see. How about features — like the camera?\n" +
      "B: The camera is excellent. It even shoots cleanly in dark places. The downside is that until you get used to it, the controls are complicated.\n" +
      "A: That's what worries me. I want to recommend one to my elderly mother too.\n" +
      "B: In that case, there are simpler models — you should ask at the store.",
    durationSec: 85,
    questions: [
      {
        promptJa: "Bさんはなぜ新しいスマホを買いましたか。",
        promptEn: "Why did B buy a new smartphone?",
        choices: [
          "前のが壊れたから",
          "バッテリーがすぐ切れるようになったから",
          "新しい機能が欲しかったから",
          "会社で必要になったから",
        ],
        correctIndex: 1,
        explanationEn: "B explains バッテリーがすぐ切れるようになっちゃって (the battery had started dying fast).",
      },
      {
        promptJa: "Aさんが心配していることは何ですか。",
        promptEn: "What is A worried about?",
        choices: [
          "値段が高いこと",
          "カメラの性能",
          "操作が複雑なこと",
          "色が選べないこと",
        ],
        correctIndex: 2,
        explanationEn: "A says そこが心配なんですよね — referring to B's comment that 操作が複雑で大変 (controls are complicated).",
      },
      {
        promptJa: "Bさんはどんなアドバイスをしましたか。",
        promptEn: "What advice did B give?",
        choices: [
          "分割払いにしたほうがいい",
          "カメラ重視のモデルを選ぶ",
          "お店で操作が簡単なモデルを相談する",
          "今のスマホを使い続ける",
        ],
        correctIndex: 2,
        explanationEn: "B suggests 操作が簡単なモデルもあるので、お店で相談してみるといい (there are simpler models, ask at the store).",
      },
    ],
  },

  // ============================================================
  // N2 / BJT — business contexts (2)
  // ============================================================
  {
    id: "listen-bjt-1",
    title: "取引先からの電話",
    scenario: "A salesperson takes a call from a client about a delivery delay.",
    level: "N2_BJT",
    partKind: "BJT_LISTENING",
    transcriptJa:
      "A: もしもし、ABC商事の山田と申します。営業部の田中様はいらっしゃいますでしょうか。\n" +
      "B: 田中はただ今、外出しております。三時頃に戻る予定ですが、いかがいたしましょうか。\n" +
      "A: 実は、先日ご注文いただきました商品の納期について、ご連絡したいことがございまして。\n" +
      "B: 左様でございますか。よろしければ、ご伝言を承りますが。\n" +
      "A: 申し訳ございませんが、当初お約束した今週の金曜日ではなく、来週の水曜日になってしまいそうなんです。詳しくは戻り次第、田中様から折り返しお電話いただけますでしょうか。\n" +
      "B: 承知いたしました。山田様のお電話番号をお伺いしてもよろしいでしょうか。\n" +
      "A: 03-1234-5678 でございます。よろしくお願いいたします。",
    transcriptEn:
      "A: Hello, this is Yamada from ABC Trading. Is Mr. Tanaka in the sales department available?\n" +
      "B: Tanaka is currently out of the office. He's scheduled to return around 3. How may I help?\n" +
      "A: Actually, I'd like to contact him about the delivery date for the order you placed the other day.\n" +
      "B: I see. If you'd like, I can take a message.\n" +
      "A: I'm sorry, but the date originally promised — this Friday — looks like it will become next Wednesday. Could Mr. Tanaka call me back as soon as he returns, with the details?\n" +
      "B: Understood. May I have your phone number?\n" +
      "A: It's 03-1234-5678. Thank you very much.",
    durationSec: 95,
    questions: [
      {
        promptJa: "山田さんはなぜ電話をかけましたか。",
        promptEn: "Why did Yamada make this call?",
        choices: [
          "新しい注文をするため",
          "納期の変更を伝えるため",
          "支払いを確認するため",
          "会議の日程を決めるため",
        ],
        correctIndex: 1,
        explanationEn: "Yamada explains the issue is the delivery date changing from Friday to next Wednesday.",
      },
      {
        promptJa: "新しい納期はいつになりますか。",
        promptEn: "What will the new delivery date be?",
        choices: [
          "今週の金曜日",
          "来週の月曜日",
          "来週の水曜日",
          "再来週",
        ],
        correctIndex: 2,
        explanationEn: "Yamada specifies 来週の水曜日 (next Wednesday).",
      },
      {
        promptJa: "Bさんは山田さんに何を尋ねましたか。",
        promptEn: "What did B ask Yamada?",
        choices: [
          "会社の住所",
          "電話番号",
          "メールアドレス",
          "担当者の名前",
        ],
        correctIndex: 1,
        explanationEn: "B asks 山田様のお電話番号をお伺いしてもよろしいでしょうか (May I have your phone number?).",
      },
    ],
  },
  {
    id: "listen-bjt-2",
    title: "会議の議題確認",
    scenario: "A manager and subordinate review the agenda before a department meeting.",
    level: "N2_BJT",
    partKind: "BJT_LISTENING_READING",
    transcriptJa:
      "A: 佐藤君、明日の部内会議の議題、確認しておきたいんだけど。\n" +
      "B: はい、課長。お手元の資料をご覧ください。今回の主な議題は三つございます。一つ目は今期の売上報告、二つ目は新製品のプロモーション計画、三つ目は来月の人員配置についてです。\n" +
      "A: なるほど。売上報告は何分ぐらいを予定してる?\n" +
      "B: 十五分を予定しております。グラフを使って、前年同期との比較をお示しいたします。\n" +
      "A: 分かった。新製品のプロモーションは、マーケティング部の鈴木さんも参加するんだよね?\n" +
      "B: はい、鈴木様には十時半からご参加いただく予定です。\n" +
      "A: 了解。それから、人員配置の件は、結論まで出さなくていい。意見を集めるだけでいいから。\n" +
      "B: 承知いたしました。そのように進行いたします。",
    transcriptEn:
      "A: Sato, I'd like to go over tomorrow's department meeting agenda.\n" +
      "B: Yes, sir. Please look at the document. There are three main agenda items today. First, this quarter's sales report. Second, the new product promotion plan. Third, next month's personnel assignments.\n" +
      "A: I see. How long are you allocating for the sales report?\n" +
      "B: Fifteen minutes. I'll use a graph to show the year-over-year comparison.\n" +
      "A: Got it. For the new product promotion, Suzuki from Marketing will be joining too, right?\n" +
      "B: Yes, Suzuki will join us from 10:30.\n" +
      "A: Understood. And for the personnel assignment item — we don't need to reach a conclusion. Just gathering opinions is enough.\n" +
      "B: Understood. I'll proceed accordingly.",
    durationSec: 100,
    questions: [
      {
        promptJa: "明日の会議の議題はいくつありますか。",
        promptEn: "How many agenda items are there in tomorrow's meeting?",
        choices: ["二つ", "三つ", "四つ", "五つ"],
        correctIndex: 1,
        explanationEn: "Sato states 主な議題は三つございます (there are three main items).",
      },
      {
        promptJa: "売上報告は何分予定されていますか。",
        promptEn: "How many minutes is the sales report scheduled for?",
        choices: ["十分", "十五分", "二十分", "三十分"],
        correctIndex: 1,
        explanationEn: "Sato says 十五分を予定しております (15 minutes is planned).",
      },
      {
        promptJa: "人員配置の議題について、課長は何と指示しましたか。",
        promptEn: "What instruction did the manager give about the personnel assignment topic?",
        choices: [
          "結論を必ず出すこと",
          "次回に延期すること",
          "意見を集めるだけでよいこと",
          "詳しい資料を作ること",
        ],
        correctIndex: 2,
        explanationEn: "The manager explicitly says 結論まで出さなくていい。意見を集めるだけでいい (no conclusion needed; just gather opinions).",
      },
    ],
  },
];
