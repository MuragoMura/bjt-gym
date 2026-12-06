import type { LearningModule } from "@/lib/learning/types";

export const n5ParticlesCore: LearningModule = {
  id: "n5-particles-core",
  title: "N5 Particles Core: は vs が vs を vs の",
  stage: "N5",
  skill: "grammar",
  estimatedMinutes: 18,
  description:
    "Learn the four particles that make basic Japanese sentences work, with dense furigana and English-speaker mistake traps.",
  coachFocus:
    "Stop translating particles as English words. Use them as role labels for each word in the sentence.",
  unlockAfter: ["n5-sentence-order"],
  checkpointHref: "/course/checkpoints/month-1#material-n5-particle-drills",
  tags: ["particles", "は", "が", "を", "の", "sentence-structure"],
  steps: [
    {
      id: "intro-1",
      type: "intro",
      title: "Particles are not English words",
      body:
        "The biggest mistake English speakers make is trying to translate particles as normal words. Particles are labels. They tell you what job each word has in the sentence.",
      conceptTags: ["particles"],
      bullets: [
        "English uses word order to show who does what.",
        "Japanese uses particles to label each piece.",
        "Once particles click, sentence order feels much less random.",
        "For N5 and N4, keep furigana on and read the whole sentence aloud.",
      ],
    },
    {
      id: "english-bridge-1",
      type: "englishBridge",
      title: "English word order vs Japanese particles",
      body:
        "In English, position carries most of the grammar. In Japanese, particles carry that job.",
      examples: [
        {
          japanese: "私は寿司を食べます。",
          reading: "わたし は すし を たべます。",
          english: "I eat sushi.",
          note:
            "私 is marked by は. 寿司 is marked by を. The particles show the role of each piece.",
        },
      ],
      breakdown: [
        { part: "私 は", meaning: "As for me / talking about me" },
        { part: "寿司 を", meaning: "sushi is the thing receiving the action" },
        { part: "食べます", meaning: "eat" },
      ],
    },
    {
      id: "concept-wa",
      type: "concept",
      title: "は means: as for...",
      body:
        "は marks the topic. The topic is what the sentence is about. Do not think of は as 'is.' Think: as for this thing, here is what I want to say.",
      conceptTags: ["は", "topic"],
      pattern: "Topic は Comment",
      examples: [
        {
          japanese: "日本は楽しいです。",
          reading: "にほん は たのしい です。",
          english: "Japan is fun.",
          note: "More literally: as for Japan, it is fun.",
        },
        {
          japanese: "私は学生です。",
          reading: "わたし は がくせい です。",
          english: "I am a student.",
          note: "More literally: as for me, student.",
        },
        {
          japanese: "今日は暑いです。",
          reading: "きょう は あつい です。",
          english: "Today is hot.",
          note: "More literally: as for today, it is hot.",
        },
      ],
    },
    {
      id: "concept-ga",
      type: "concept",
      title: "が means: this is the one",
      body:
        "が marks the subject, but the label alone is not enough. Think of が as a spotlight. It points to the thing doing, existing, or being something.",
      conceptTags: ["が", "subject", "spotlight"],
      pattern: "Subject が Description / Verb",
      examples: [
        {
          japanese: "犬がいます。",
          reading: "いぬ が います。",
          english: "There is a dog.",
          note: "が spotlights the dog as the thing that exists.",
        },
        {
          japanese: "雨が降っています。",
          reading: "あめ が ふっています。",
          english: "It is raining.",
          note: "雨 is the thing doing the falling.",
        },
        {
          japanese: "私が行きます。",
          reading: "わたし が いきます。",
          english: "I will go.",
          note: "The feel is: I am the one who will go.",
        },
      ],
    },
    {
      id: "contrast-wa-ga",
      type: "contrast",
      title: "は vs が: topic vs spotlight",
      body:
        "This contrast matters from N5 all the way to business Japanese. は sets the frame. が points the camera.",
      conceptTags: ["は-vs-が"],
      comparison: {
        leftLabel: "は",
        leftText:
          "Topic. Used when this is already the frame of conversation or when you make a general comment.",
        rightLabel: "が",
        rightText:
          "Spotlight. Used when identifying, discovering, emphasizing, or introducing the subject.",
      },
      examples: [
        {
          japanese: "私は行きます。",
          reading: "わたし は いきます。",
          english: "I will go.",
          note: "Neutral: as for me, I will go.",
        },
        {
          japanese: "私が行きます。",
          reading: "わたし が いきます。",
          english: "I am the one who will go.",
          note: "Spotlight answer to: who will go?",
        },
      ],
    },
    {
      id: "mistake-wa-ga",
      type: "mistakeTrap",
      title: "Mistake trap: は and が are not interchangeable",
      body:
        "English speakers often treat は and が as random subject markers. They are not random. は frames the sentence. が identifies the subject inside the sentence.",
      conceptTags: ["は-vs-が"],
      examples: [
        {
          japanese: "誰が来ますか。",
          reading: "だれ が きます か。",
          english: "Who is coming?",
          note: "Use が because the unknown person is the subject being identified.",
        },
        {
          japanese: "田中さんが来ます。",
          reading: "たなかさん が きます。",
          english: "Tanaka is coming.",
          note: "が answers the question: who?",
        },
      ],
    },
    {
      id: "concept-wo-no",
      type: "concept",
      title: "を gets acted on. の connects nouns.",
      body:
        "を marks the thing receiving an action. の connects one noun to another noun. These two particles fix a huge number of early sentence errors.",
      conceptTags: ["を", "の"],
      pattern: "Object を Verb / Noun の Noun",
      examples: [
        {
          japanese: "水を飲みます。",
          reading: "みず を のみます。",
          english: "I drink water.",
          note: "Water is the thing being drunk.",
        },
        {
          japanese: "映画を見ます。",
          reading: "えいが を みます。",
          english: "I watch a movie.",
          note: "The movie is the thing being watched.",
        },
        {
          japanese: "私の本",
          reading: "わたし の ほん",
          english: "my book",
          note: "The book connected to me.",
        },
      ],
    },
    {
      id: "tap-reveal-1",
      type: "tapReveal",
      title: "Tap reveal: decode the sentence",
      body: "Look at this as labeled chunks, not as English word order.",
      japanese: "私は日本語の本を読みます。",
      reading: "わたし は にほんご の ほん を よみます。",
      english: "I read a Japanese-language book.",
      revealItems: [
        { label: "私 は", content: "As for me. は marks the topic." },
        { label: "日本語 の 本", content: "Japanese-language book. の connects 日本語 and 本." },
        { label: "本 を", content: "Book is the thing receiving the action. を marks the object." },
        { label: "読みます", content: "Read. This is the action." },
      ],
    },
    {
      id: "builder-1",
      type: "sentenceBuilder",
      title: "Build the sentence",
      body: "Build from meaning, then check the particle labels.",
      sentenceBuilder: {
        prompt: "I drink coffee.",
        english: "I drink coffee.",
        tiles: ["私", "は", "コーヒー", "を", "飲みます"],
        correctOrder: ["私", "は", "コーヒー", "を", "飲みます"],
        explanation:
          "私は sets the topic. コーヒーを marks coffee as the thing being drunk. 飲みます is the action.",
      },
    },
    {
      id: "microdrill-1",
      type: "microDrill",
      title: "Quick check",
      body: "Choose the particle that makes the sentence work.",
      drill: {
        id: "micro-wo-1",
        conceptTags: ["を"],
        prompt: "私はコーヒー ___ 飲みます。",
        choices: [
          { id: "a", text: "は" },
          { id: "b", text: "が" },
          { id: "c", text: "を" },
          { id: "d", text: "の" },
        ],
        correctChoiceId: "c",
        explanation:
          "Correct: を. Coffee is the thing being drunk, so it receives the action.",
        wrongExplanations: {
          a: "は would make coffee the topic, but here coffee is the thing being drunk.",
          b: "が spotlights the subject, but coffee is not doing the drinking.",
          d: "の connects nouns, but 飲みます is a verb.",
        },
      },
    },
    {
      id: "checkpoint-1",
      type: "checkpoint",
      title: "Mental model summary",
      body: "Before the final test, lock in the simple version.",
      bullets: [
        "は = topic: as for...",
        "が = spotlight subject: this is the one...",
        "を = object: thing receiving the action",
        "の = noun connector: X's Y / Y connected to X",
      ],
    },
  ],
  quiz: [
    {
      id: "q1",
      conceptTags: ["は"],
      prompt: "Choose the best particle: 私 ___ 学生です。",
      choices: [
        { id: "a", text: "は" },
        { id: "b", text: "を" },
        { id: "c", text: "の" },
        { id: "d", text: "で" },
      ],
      correctChoiceId: "a",
      explanation:
        "Correct: は. 私 is the topic. The sentence means: as for me, I am a student.",
      wrongExplanations: {
        b: "を marks the thing receiving an action. 学生です is not an action done to 私.",
        c: "の connects nouns, but this is a full sentence.",
        d: "で usually marks location of action or method. It does not fit here.",
      },
    },
    {
      id: "q2",
      conceptTags: ["を"],
      prompt: "Choose the best particle: 水 ___ 飲みます。",
      choices: [
        { id: "a", text: "が" },
        { id: "b", text: "を" },
        { id: "c", text: "は" },
        { id: "d", text: "の" },
      ],
      correctChoiceId: "b",
      explanation:
        "Correct: を. 水 is the thing being drunk. を marks the direct object.",
      wrongExplanations: {
        a: "が would make water the subject, but water is not doing the drinking.",
        c: "は could make water the topic in a contrast sentence, but the basic action sentence needs を.",
        d: "の connects nouns. 飲みます is a verb.",
      },
    },
    {
      id: "q3",
      conceptTags: ["の"],
      prompt: "Choose the best particle: 私 ___ 本",
      choices: [
        { id: "a", text: "を" },
        { id: "b", text: "が" },
        { id: "c", text: "の" },
        { id: "d", text: "は" },
      ],
      correctChoiceId: "c",
      explanation: "Correct: の. 私の本 means my book. の connects two nouns.",
      wrongExplanations: {
        a: "を marks an object before an action. There is no verb here.",
        b: "が marks a subject in a sentence, not possession.",
        d: "は marks a topic, not noun possession.",
      },
    },
    {
      id: "q4",
      conceptTags: ["が", "spotlight"],
      prompt:
        "Someone asks: 誰が行きますか。 What is the best answer if you mean 'I am the one going'?",
      choices: [
        { id: "a", text: "私は行きます。" },
        { id: "b", text: "私が行きます。" },
        { id: "c", text: "私を行きます。" },
        { id: "d", text: "私の行きます。" },
      ],
      correctChoiceId: "b",
      explanation:
        "Correct: 私が行きます。が spotlights 私 as the answer to 'who?'",
      wrongExplanations: {
        a: "私は行きます is grammatical, but it is more neutral. It does not directly answer the spotlight question as strongly.",
        c: "私を would mean 'me' receives an action, but 行きます does not take 私 as an object.",
        d: "私の needs another noun after it, like 私の本.",
      },
    },
    {
      id: "q5",
      conceptTags: ["particles", "sentence-structure"],
      prompt: "What does を usually mark?",
      choices: [
        { id: "a", text: "The topic of the sentence" },
        { id: "b", text: "The thing receiving the action" },
        { id: "c", text: "Possession between nouns" },
        { id: "d", text: "A question word" },
      ],
      correctChoiceId: "b",
      explanation:
        "Correct. を marks the object: the thing that gets eaten, watched, bought, read, drunk, or acted on.",
    },
  ],
};
