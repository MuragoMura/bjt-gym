import { LevelLessonHub } from "@/components/LevelLessonHub";
import { loadLessonHubData } from "@/lib/lessonData";

export const dynamic = 'force-dynamic';

export default async function N3Page() {
  const data = await loadLessonHubData("N3");
  return (
    <LevelLessonHub
      level="N3"
      ja="N3 中級"
      jaReading="エヌさん ちゅうきゅう"
      vocab={data.vocab}
      grammar={data.grammar}
      reading={data.reading}
      description="True intermediate level — the doorway to BJT business Japanese. Add ~240 N3 words covering work, abstract concepts, communication, and evaluation. Master 35 grammar patterns including について, によって, わけだ, ものの, and other discourse markers. Read longer articles with nuanced opinions."
    />
  );
}
