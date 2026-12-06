/**
 * Primary drill hub for each course phase (user expectation: row opens the right workspace).
 */
import { CoursePhase } from "./domain";

export const PHASE_PRIMARY_HREF: Record<CoursePhase, string> = {
  [CoursePhase.BEGINNER_DIAGNOSTIC]: "/diagnostic",
  [CoursePhase.KANA_BOOTCAMP]: "/kana",
  [CoursePhase.SURVIVAL_A1]: "/particles",
  [CoursePhase.JLPT_N5_VOCAB]: "/n5",
  [CoursePhase.JLPT_N5_GRAMMAR]: "/n5",
  [CoursePhase.JLPT_N5_LISTENING_READING]: "/n5",
  [CoursePhase.JLPT_N4_VOCAB]: "/n4",
  [CoursePhase.JLPT_N4_GRAMMAR]: "/n4",
  [CoursePhase.JLPT_N4_LISTENING_READING]: "/n4",
  [CoursePhase.N4_TO_N3_BRIDGE]: "/bridge",
  [CoursePhase.JLPT_N3_VOCAB]: "/n3",
  [CoursePhase.JLPT_N3_GRAMMAR]: "/n3",
  [CoursePhase.JLPT_N3_LISTENING_READING]: "/n3",
  [CoursePhase.BUSINESS_FOUNDATION]: "/business-response",
  [CoursePhase.KEIGO_DIRECTION]: "/keigo",
  [CoursePhase.JLPT_N2_VOCAB]: "/n2",
  [CoursePhase.JLPT_N2_GRAMMAR]: "/n2",
  [CoursePhase.JLPT_N2_LISTENING_READING]: "/n2",
  [CoursePhase.BJT_400_TRAINING]: "/bjt/listening",
  [CoursePhase.BUSINESS_OUTPUT]: "/pitch",
  [CoursePhase.SPRINT_1000_HOURS]: "/study",
};

/** Extra shortcuts shown under BJT-heavy phases */
export const PHASE_EXTRA_HREF: Partial<Record<CoursePhase, { label: string; href: string }[]>> = {
  [CoursePhase.JLPT_N2_VOCAB]: [
    { label: "N2 Lessons", href: "/n2" },
    { label: "Card Review", href: "/review" },
    { label: "Import N2 vocab", href: "/import" },
  ],
  [CoursePhase.JLPT_N2_GRAMMAR]: [
    { label: "N2 Lessons", href: "/n2" },
    { label: "Particle Drills", href: "/particles" },
  ],
  [CoursePhase.JLPT_N2_LISTENING_READING]: [
    { label: "BJT Listening", href: "/bjt/listening" },
    { label: "Reading", href: "/reading" },
    { label: "N2 Lessons", href: "/n2" },
  ],
  [CoursePhase.BJT_400_TRAINING]: [
    { label: "Part I Listening", href: "/bjt/listening" },
    { label: "Part II Listen+Read", href: "/bjt/listening-reading" },
    { label: "Part III Reading", href: "/bjt/reading" },
    { label: "Charts", href: "/charts" },
  ],
  [CoursePhase.BUSINESS_OUTPUT]: [
    { label: "Pitch", href: "/pitch" },
    { label: "Shadowing", href: "/shadowing" },
    { label: "Sprint", href: "/study" },
  ],
  [CoursePhase.SPRINT_1000_HOURS]: [
    { label: "Sprint", href: "/study" },
    { label: "Timer board", href: "/timer" },
    { label: "Analytics", href: "/analytics" },
    { label: "Import cards", href: "/import" },
  ],
  [CoursePhase.BUSINESS_FOUNDATION]: [
    { label: "Keigo", href: "/keigo" },
    { label: "Business response", href: "/business-response" },
  ],
};
