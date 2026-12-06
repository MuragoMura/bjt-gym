import Link from "next/link";
import { EnglishSpeakerGuide } from "@/components/learning/EnglishSpeakerGuide";

export const metadata = {
  title: "English Speaker Coach Guide | BJT Gym",
  description:
    "An 800-hour Japanese learning guide specialized for native U.S. English speakers.",
};

export default function CourseCoachPage() {
  return (
    <main className="min-h-screen bg-[#07080d] text-white">
      <section className="mx-auto max-w-7xl px-6 py-10">
        <Link
          href="/course"
          className="inline-flex rounded-full border border-white/10 px-4 py-2 text-sm text-zinc-300 transition hover:border-cyan-300/40 hover:text-cyan-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
        >
          Back to course
        </Link>
        <div className="mt-8">
          <EnglishSpeakerGuide />
        </div>
      </section>
    </main>
  );
}
