import type { VocabEntry } from "./n5-vocab";

type Row = [ja: string, reading: string, en: string, example: string, exampleEn: string];

const pack = (level: string, rows: Row[]): VocabEntry[] =>
  rows.map(([ja, reading, en, example, exampleEn]) =>
    ({ ja, reading, en, example, exampleEn, theme: "conversation", level }));

export const CASUAL_VOCAB_N5 = pack("N5", [
  ["あとで", "あとで", "later", "あとで電話するね。", "I’ll call you later."],
  ["いっしょに", "いっしょに", "together", "駅までいっしょに行こう。", "Let’s go to the station together."],
]);
export const CASUAL_VOCAB_N4 = pack("N4", [
  ["ついでに", "ついでに", "while you’re at it", "郵便局に行くついでに、切手も買ってくれる？", "Could you pick up stamps while you’re at the post office?"],
  ["間に合う", "まにあう", "to make it in time", "今出れば、七時の電車に間に合うよ。", "If we leave now, we’ll make the seven o’clock train."],
]);
export const CASUAL_VOCAB_N3 = pack("N3", [
  ["念のため", "ねんのため", "just in case", "念のため、地図を写真に撮っておいた。", "I took a picture of the map just in case."],
  ["見送る", "みおくる", "to pass on something for now", "今月は出費が多いから、旅行は見送ることにした。", "I decided to skip the trip because I’ve had a lot of expenses this month."],
]);
export const CASUAL_VOCAB_N2 = pack("N2", [
  ["折り合いをつける", "おりあいをつける", "to find a compromise", "二人の予定が合わないなら、時間だけでも折り合いをつけよう。", "If our schedules don’t line up, let’s at least compromise on a time."],
  ["あらかじめ", "あらかじめ", "in advance", "席が少ないから、あらかじめ予約しておこう。", "There aren’t many seats, so let’s book in advance."],
]);
export const CASUAL_VOCAB_BJT = pack("BJT_J3", [
  ["差し支えなければ", "さしつかえなければ", "if you don’t mind", "差し支えなければ、到着予定時刻をお知らせください。", "If you don’t mind, please let us know your expected arrival time."],
  ["持ち帰る", "もちかえる", "to take a matter back for internal review", "その条件については、一度社内に持ち帰って検討します。", "We’ll take those terms back for internal review."],
]);

export const ALL_CASUAL_VOCAB: VocabEntry[] = [
  ...CASUAL_VOCAB_N5, ...CASUAL_VOCAB_N4, ...CASUAL_VOCAB_N3,
  ...CASUAL_VOCAB_N2, ...CASUAL_VOCAB_BJT,
];
