export type KanjiExample = {
  ja: string;
  reading: string;
  en: string;
};

export type KanjiEntry = {
  kanji: string;
  meaning: string;
  readings: string[];
  example: KanjiExample | null;
  compounds: KanjiExample[];
  cohort: number;
};

export const N5_KANJI: KanjiEntry[] = [
  {
    "kanji": "電",
    "meaning": "electricity",
    "readings": [
      "でん"
    ],
    "example": {
      "ja": "電車",
      "reading": "でんしゃ",
      "en": "train"
    },
    "compounds": [],
    "cohort": 1
  }
];
