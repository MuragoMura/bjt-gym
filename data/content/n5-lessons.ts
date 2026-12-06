export type LessonExample = {
  ja: string;
  reading?: string;
  en: string;
  note?: string;
};

export type LessonPoint = {
  title: string;
  explanation: string;
  pattern?: string;
  examples: LessonExample[];
};

export type LessonExercise =
  | {
      kind: "fill-blank";
      promptJa: string;
      promptEn: string;
      answer: string;
      hints?: string[];
      explanationEn?: string;
    }
  | {
      kind: "translate";
      en: string;
      answerJa: string;
      answerReading?: string;
      explanationEn?: string;
    }
  | {
      kind: "choice";
      promptJa: string;
      promptEn: string;
      choices: string[];
      correctIndex: number;
      explanationEn?: string;
    };

export type N5Lesson = {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  sourceBookPage?: string;
  points: LessonPoint[];
  exercises: LessonExercise[];
};

export const N5_LESSONS: N5Lesson[] = [
  {
    "id": "n5-lesson-1",
    "number": 1,
    "title": "Saying where you are going",
    "subtitle": "Use に for a destination",
    "points": [
      {
        "title": "Destination に",
        "explanation": "Put に after the destination before a motion verb such as 行く.",
        "pattern": "[place] に 行きます",
        "examples": [
          {
            "ja": "木曜日に駅の近くの郵便局に行きます。",
            "en": "On Thursday I’m going to the post office near the station."
          }
        ]
      }
    ],
    "exercises": [
      {
        "kind": "fill-blank",
        "promptJa": "来週、図書館___行きます。",
        "promptEn": "I’m going to the library next week.",
        "answer": "に",
        "hints": [
          "に",
          "を",
          "で"
        ]
      }
    ]
  }
];
export function getLessonByNumber(n: number) {return N5_LESSONS.find(lesson => lesson.number === n);}
