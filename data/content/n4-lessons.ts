import type { N5Lesson } from "./n5-lessons";
export type N4Lesson = N5Lesson;
export type { LessonExample, LessonPoint, LessonExercise } from "./n5-lessons";
export const N4_LESSONS: N4Lesson[] = [
  {
    "id": "n4-lesson-1",
    "number": 1,
    "title": "Preparing in advance",
    "subtitle": "Use ておく for preparation",
    "points": [
      {
        "title": "Preparation with ておく",
        "explanation": "Use the て form plus おく to say you will do something ahead of time.",
        "pattern": "[て form] おきます",
        "examples": [
          {
            "ja": "午後の面談の前に、質問を三つ書いておきます。",
            "en": "I’ll write down three questions before the afternoon meeting."
          }
        ]
      }
    ],
    "exercises": [
      {
        "kind": "translate",
        "en": "I’ll open the meeting room window beforehand.",
        "answerJa": "会議室の窓を開けておきます。"
      }
    ]
  }
];
export function getN4LessonByNumber(n: number) {return N4_LESSONS.find(lesson => lesson.number === n);}
