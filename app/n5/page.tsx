import { LevelLessonHub } from "@/components/LevelLessonHub";
import { loadLessonHubData } from "@/lib/lessonData";

export const dynamic = 'force-dynamic';

export default async function N5Page() {
  const data = await loadLessonHubData("N5");
  return (
    <LevelLessonHub
      level="N5"
      ja="N5 入門"
      jaReading="エヌご にゅうもん"
      vocab={data.vocab}
      grammar={data.grammar}
      reading={data.reading}
      description="The first JLPT level. Master ~250 high-frequency words, the 25 core grammar patterns, basic particles, and short reading passages. Goal: understand simple greetings, daily-life sentences, and read short notices in hiragana/katakana with basic kanji."
    />
  );
}
