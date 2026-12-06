import { LevelLessonHub } from "@/components/LevelLessonHub";
import { loadLessonHubData } from "@/lib/lessonData";

export const dynamic = 'force-dynamic';

export default async function N4Page() {
  const data = await loadLessonHubData("N4");
  return (
    <LevelLessonHub
      level="N4"
      ja="N4 初級後期"
      jaReading="エヌよん しょきゅうこうき"
      vocab={data.vocab}
      grammar={data.grammar}
      reading={data.reading}
      description="The bridge between absolute-beginner and intermediate. Add ~270 N4 words covering daily life, transport, workplace basics, and emotions. Master 33 grammar patterns including potential/passive/causative forms, all four conditionals, and giving/receiving verbs. Read short multi-paragraph passages."
    />
  );
}
