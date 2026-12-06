// Shared data for the Dojo prototype.

export const PHASES = [
  { id: 1,  jp: "診断",        en: "Diagnostic",            level: "BASE", hours: 1,   color: "#7ad3a3", desc: "Snapshot your kana, vocab, grammar, listening." },
  { id: 2,  jp: "仮名道場",     en: "Kana Bootcamp",         level: "BASE", hours: 10,  color: "#7ad3a3", desc: "Hiragana + katakana to instant recognition." },
  { id: 3,  jp: "生存会話",     en: "Survival A1",           level: "BASE", hours: 20,  color: "#7ad3a3", desc: "Greetings, intros, ordering, basic Q&A." },
  { id: 4,  jp: "N5 語彙",       en: "N5 Vocabulary",         level: "N5",   hours: 30,  color: "#a87bff", desc: "800 N5 words: people, places, verbs." },
  { id: 5,  jp: "N5 文法",       en: "N5 Grammar",            level: "N5",   hours: 30,  color: "#a87bff", desc: "は・が・を・に・で · です/ます · て-form." },
  { id: 6,  jp: "N5 聴読",       en: "N5 Listening/Reading",  level: "N5",   hours: 25,  color: "#a87bff", desc: "Speed drills. Target 75% readiness." },
  { id: 7,  jp: "N4 語彙",       en: "N4 Vocabulary",         level: "N4",   hours: 40,  color: "#5a6cff", desc: "Travel, appointments, work basics." },
  { id: 8,  jp: "N4 文法",       en: "N4 Grammar",            level: "N4",   hours: 40,  color: "#5a6cff", desc: "Plain forms, potential, conditionals." },
  { id: 9,  jp: "N4 聴読",       en: "N4 Listening/Reading",  level: "N4",   hours: 30,  color: "#5a6cff", desc: "Phone messages, schedules, short reading." },
  { id: 10, jp: "N4 → N3 橋渡し", en: "N4→N3 Bridge",          level: "N3",   hours: 20,  color: "#ffb8c5", desc: "Relative clauses, passive, causative." },
  { id: 11, jp: "N3 語彙",       en: "N3 Vocabulary",         level: "N3",   hours: 50,  color: "#ffb8c5", desc: "1,500+ words across society & tech." },
  { id: 12, jp: "N3 文法",       en: "N3 Grammar",            level: "N3",   hours: 50,  color: "#ffb8c5", desc: "〜ことになる / 〜わけ / 〜によって." },
  { id: 13, jp: "N3 聴読",       en: "N3 Listening/Reading",  level: "N3",   hours: 40,  color: "#ffb8c5", desc: "Full N3 section practice. Target 75%." },
  { id: 14, jp: "商務基礎",     en: "Business Foundation",   level: "BJT",  hours: 40,  color: "#f5c453", desc: "弊社・御社・貴社 · meetings · email." },
  { id: 15, jp: "敬語方向",     en: "Keigo Direction",       level: "BJT",  hours: 30,  color: "#f5c453", desc: "Sonkeigo / kenjougo / teineigo. Uchi-soto." },
  { id: 16, jp: "BJT 400 演習",   en: "BJT 400+ Training",     level: "BJT",  hours: 60,  color: "#e0463a", desc: "Real Part I/II/III. Chart, listening, reading." },
  { id: 17, jp: "商務出力",     en: "Business Output",       level: "BJT",  hours: 40,  color: "#e0463a", desc: "Pitch, response writing, shadowing." },
  { id: 18, jp: "千時間",       en: "1,000-Hour Sprint",     level: "MAX",  hours: 200, color: "#e0463a", desc: "Adaptive endurance across every category." },
];

export const RANKS = [
  { id: "newcomer",  jp: "新人", en: "Newcomer",      from: 0 },
  { id: "associate", jp: "社員", en: "Associate",     from: 60 },
  { id: "lead",      jp: "主任", en: "Lead",          from: 160 },
  { id: "section",   jp: "係長", en: "Section Chief", from: 300 },
  { id: "manager",   jp: "課長", en: "Manager",       from: 500 },
  { id: "director",  jp: "部長", en: "Director",      from: 720 },
  { id: "officer",   jp: "役員", en: "Officer",       from: 1000 },
];

export const USER = {
  name: "Mika",
  jpName: "ミカ",
  rankIndex: 3,
  hours: 312.5,
  streak: 47,
  xpToday: 1240,
  xpGoal: 1600,
  goalLabel: "BJT 400+",
  daysToExam: 86,
  currentPhase: 11,
  phaseProgress: 0.42,
  weekHours: [3.2, 4.1, 3.8, 5.0, 4.4, 2.9, 4.6],
  cardsDueToday: 218,
  newCardsToday: 24,
  accuracy7d: 87,
  speed7d: 5.6,
};

export const QUESTS = [
  { id: "q1", jp: "敬語 12問", en: "Keigo direction × 12", reward: 120, mode: "keigo", done: false, eta: "6 min" },
  { id: "q2", jp: "単語スプリント 30", en: "Vocab Sprint × 30", reward: 180, mode: "sprint", done: true, eta: "10 min" },
  { id: "q3", jp: "BJT 図表 1問", en: "BJT Chart × 1", reward: 240, mode: "chart", done: false, eta: "8 min" },
  { id: "q4", jp: "E-mail 雛形", en: "Compose business email", reward: 160, mode: "compose", done: false, eta: "7 min" },
];

export const SPRINT_DECK = [
  { id: 1, front: "To consider (humble)", back: "検討させていただきます", reading: "けんとうさせていただきます", en: "I will (humbly) consider it.", ctx: "Reply when a client asks for a decision.", plain: "考える", sonkeigo: "ご検討くださる", kenjougo: "検討させていただく", teineigo: "検討します", tag: "keigo" },
  { id: 2, front: "Apology opener (formal)", back: "深くお詫び申し上げます", reading: "ふかくおわびもうしあげます", en: "I deeply apologize.", ctx: "Open a written apology after a delivery issue.", plain: "謝る", sonkeigo: "お詫びになる", kenjougo: "お詫び申し上げる", teineigo: "謝ります", tag: "email" },
  { id: 3, front: "Receive a report (passive frame)", back: "〜との報告を受けております", reading: "〜とのほうこくをうけております", en: "We have received the report that …", ctx: "Used in status updates to clients.", plain: "報告を聞く", sonkeigo: "ご報告を受けられる", kenjougo: "報告を受けております", teineigo: "報告を受けています", tag: "email" },
  { id: 4, front: "Hand the floor over", back: "○○さん、お願いできますでしょうか", reading: "おねがいできますでしょうか", en: "Mr./Ms. ○○, would you mind taking over?", ctx: "Used by the chair in a meeting.", plain: "頼む", sonkeigo: "お願いいただく", kenjougo: "お願い申し上げる", teineigo: "お願いします", tag: "meeting" },
  { id: 5, front: "Clarify a stated fact", back: "失礼ですが、〜でお間違いないでしょうか", reading: "おまちがいないでしょうか", en: "Pardon me — would I be correct that …?", ctx: "Confirm a client's exact request without bluntness.", plain: "合っていますか", sonkeigo: "お間違いない", kenjougo: "確認させていただく", teineigo: "間違いないですか", tag: "meeting" },
];

export const ACTIVITY = [
  { jp: "単語スプリント", en: "Vocab Sprint", at: "今朝 07:42", score: "92%", delta: "+180" },
  { jp: "敬語方向", en: "Keigo Direction", at: "昨日 21:10", score: "81%", delta: "+120" },
  { jp: "N3 文法", en: "N3 Grammar", at: "昨日 19:25", score: "77%", delta: "+95" },
  { jp: "BJT 図表", en: "BJT Chart", at: "2日前", score: "68%", delta: "+150" },
];

export const ACHIEVEMENTS = [
  { jp: "連続三十日", en: "30-Day Streak", got: true, glyph: "火", color: "#ff7a5c" },
  { jp: "一千語", en: "1,000 Words", got: true, glyph: "千", color: "#f5c453" },
  { jp: "敬語師範", en: "Keigo Master", got: false, glyph: "敬", color: "#a87bff" },
  { jp: "早撃ち", en: "Quick Draw", got: true, glyph: "早", color: "#7ad3a3" },
  { jp: "商務黒帯", en: "Business Black Belt", got: false, glyph: "黒", color: "#e0463a" },
  { jp: "百時間", en: "100 Hours", got: true, glyph: "百", color: "#5a6cff" },
];

export const CHART_TASK = {
  jp: "次のグラフを見て、適切な発言を選んでください。",
  en: "Look at the chart and choose the appropriate statement.",
  context: "Q3 sales by region presented at an internal review.",
  data: [
    { label: "関東", value: 42 },
    { label: "関西", value: 28 },
    { label: "中部", value: 15 },
    { label: "九州", value: 9 },
    { label: "その他", value: 6 },
  ],
  options: [
    { id: "a", text: "関西の売上は全体の半分を占めております。", correct: false, why: "関西は28% — 半分ではありません。" },
    { id: "b", text: "関東が最も大きく、全体の四割強を占めております。", correct: true, why: "関東42% — 「四割強」と一致。" },
    { id: "c", text: "九州が二番目に大きい市場でございます。", correct: false, why: "九州は4位、9%。" },
  ],
};
