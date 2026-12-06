export type VocabEntry = {
  ja: string;
  reading: string;
  en: string;
  type?: string;
  tags?: string[];
  sentences?: { ja: string; reading: string; en: string }[];
  example?: string | { ja: string; reading: string; en: string };
  exampleEn?: string;
  theme?: string;
  pos?: string;
  level?: number | string;
};

export const N5_VOCAB: VocabEntry[] = [
  {
    "ja": "朝",
    "reading": "あさ",
    "en": "morning",
    "tags": [
      "N5"
    ],
    "theme": "workday"
  },
  {
    "ja": "電車",
    "reading": "でんしゃ",
    "en": "train",
    "tags": [
      "N5"
    ],
    "theme": "workday"
  },
  {
    "ja": "働く",
    "reading": "はたらく",
    "en": "to work",
    "tags": [
      "N5"
    ],
    "theme": "workday"
  },
  {
    "ja": "今週",
    "reading": "こんしゅう",
    "en": "this week",
    "tags": [
      "N5"
    ],
    "theme": "workday"
  },
  {
    "ja": "早い",
    "reading": "はやい",
    "en": "early",
    "tags": [
      "N5"
    ],
    "theme": "workday"
  }
];
