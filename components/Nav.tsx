"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Furigana } from "@/components/Furigana";

/* ─────────────────────────────────────────────────────────────────
   Dojo Navigation — glass morphism top bar with Japanese branding
   ───────────────────────────────────────────────────────────────── */

const navGroups: {
  label: string;
  ja: string;
  reading: string;
  accent: string;
  links: { label: string; href: string; ja?: string; reading?: string; sub?: string }[];
}[] = [
  {
    label: "Learn",
    ja: "学ぶ",
    reading: "まなぶ",
    accent: "#5a6cff",
    links: [
      { label: "Course Track", href: "/course", ja: "コース", reading: "コース", sub: "Roadmap" },
      { label: "Kana", href: "/kana", ja: "仮名", reading: "かな", sub: "Hiragana / Katakana" },
      { label: "N5 Lessons", href: "/n5", ja: "N5", sub: "Beginner" },
      { label: "N4 Lessons", href: "/n4", ja: "N4", sub: "Elementary" },
      { label: "N3 Lessons", href: "/n3", ja: "N3", sub: "Intermediate" },
      { label: "N2 Lessons", href: "/n2", ja: "N2", sub: "Upper-Intermediate" },
      { label: "Bridge", href: "/bridge", ja: "橋渡し", reading: "はしわたし", sub: "N4 → N3" },
    ],
  },
  {
    label: "Practice",
    ja: "練習",
    reading: "れんしゅう",
    accent: "#7ad3a3",
    links: [
      { label: "SRS Review", href: "/review", ja: "復習", reading: "ふくしゅう", sub: "Due cards" },
      { label: "Vocab Sprint", href: "/study", ja: "スプリント", reading: "スプリント", sub: "45-sec drill" },
      { label: "Particle Quiz", href: "/particles", ja: "助詞", reading: "じょし", sub: "Cloze drills" },
      { label: "Reading", href: "/reading", ja: "読解", reading: "どっかい", sub: "Comprehension" },
      { label: "Listening", href: "/listening", ja: "聴解", reading: "ちょうかい", sub: "Audio drills" },
      { label: "Shadowing", href: "/shadowing", ja: "シャドー", reading: "シャドーイング", sub: "Repeat after" },
    ],
  },
  {
    label: "Business",
    ja: "実務",
    reading: "じつむ",
    accent: "#f5c453",
    links: [
      { label: "Keigo Drill", href: "/keigo", ja: "敬語", reading: "けいご", sub: "Honorifics" },
      { label: "Email & Reply", href: "/business-response", ja: "応答", reading: "おうとう", sub: "Written reply" },
      { label: "Pitch Coach", href: "/pitch", ja: "プレゼン", reading: "プレゼンテーション", sub: "Founder pitch" },
      { label: "Charts", href: "/charts", ja: "図表", reading: "ずひょう", sub: "Data interpretation" },
    ],
  },
  {
    label: "BJT",
    ja: "試験",
    reading: "しけん",
    accent: "#e0463a",
    links: [
      { label: "Part I — Listening", href: "/bjt/listening", ja: "聴解", reading: "ちょうかい", sub: "Audio MC" },
      { label: "Part II — Listen+Read", href: "/bjt/listening-reading", ja: "聴読", reading: "ちょうどく", sub: "Chart + audio" },
      { label: "Part III — Reading", href: "/bjt/reading", ja: "読解", reading: "どっかい", sub: "Reading MC" },
      { label: "Diagnostic", href: "/diagnostic", ja: "診断", reading: "しんだん", sub: "Adaptive test" },
    ],
  },
  {
    label: "Tools",
    ja: "道具",
    reading: "どうぐ",
    accent: "#a87bff",
    links: [
      { label: "Dictionary", href: "/dictionary", ja: "辞書", reading: "じしょ", sub: "JMdict" },
      { label: "Timer", href: "/timer", ja: "タイマー", reading: "タイマー", sub: "Pomodoro / kanban" },
      { label: "Analytics", href: "/analytics", ja: "分析", reading: "ぶんせき", sub: "Stats" },
      { label: "Import", href: "/import", ja: "読込", reading: "よみこみ", sub: "JSON cards" },
    ],
  },
];

function NavLink({
  href,
  label,
  ja,
  reading,
  sub,
  active,
}: {
  href: string;
  label: string;
  ja?: string;
  reading?: string;
  sub?: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      onClick={(e) => e.stopPropagation()}
      className={`group flex items-start gap-2 rounded-xl px-3 py-2.5 text-sm transition-all duration-200 ${
        active
          ? "bg-white/10 text-white border border-white/10"
          : "text-white/40 hover:bg-white/[0.04] hover:text-white border border-transparent"
      }`}
    >
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="flex items-center gap-2">
          <span className={active ? "text-white" : ""}>{label}</span>
          {ja && (
            <span className="text-[10px] font-medium text-white/30 group-hover:text-[#f5c453]">
              {reading ? <Furigana ja={ja} reading={reading} className="inline" /> : ja}
            </span>
          )}
        </span>
        {sub && (
          <span className="text-[10px] text-white/25">{sub}</span>
        )}
      </div>
    </Link>
  );
}

export function Nav() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>(
    Object.fromEntries(navGroups.map(g => [g.label, true])),
  );

  function toggleGroup(label: string) {
    setExpandedGroups(prev => ({ ...prev, [label]: !prev[label] }));
  }

  const homeActive = pathname === "/";

  return (
    <nav className="sticky top-0 z-40">
      <div className="mx-auto max-w-[1640px] px-4 sm:px-6 lg:px-8 py-5">
        <div className="flex items-center justify-between">
          {/* Brand */}
          <Link href="/" className="group flex items-center gap-3.5">
            <div
              className="relative flex h-[50px] w-[50px] items-center justify-center rounded-[14px]"
              style={{
                background: "radial-gradient(circle at 30% 30%, #e0463a, #06070d 80%)",
                boxShadow: "0 8px 24px -6px #e0463aaa, 0 0 0 1px rgba(255,255,255,.10) inset",
              }}
            >
              <Furigana
                ja="道"
                reading="みち"
                className="jp text-[26px] text-white"
                rubyClass="text-[8px] text-white/60"
              />
              <div
                className="absolute -inset-0.5 rounded-2xl -z-10"
                style={{
                  background: "conic-gradient(from 0deg, #e0463a88, transparent 30%, transparent 70%, #e0463a88)",
                  opacity: 0.4,
                  filter: "blur(6px)",
                }}
              />
            </div>
            <div className="flex flex-col leading-none">
              <div className="jp text-[22px] tracking-wide text-[#f4f1ea]">
                <Furigana ja="道場" reading="どうじょう" className="inline" rubyClass="text-[9px] text-white/50" />{" "}
                <span className="text-sm text-white/30 tracking-widest">· BJT TRAINER</span>
              </div>
              <span className="mono mt-1 text-[10px] uppercase tracking-[0.22em] text-white/20">
                BUSINESS JAPANESE · ZERO → 400+
              </span>
            </div>
          </Link>

          {/* Desktop nav — glass pill */}
          <div className="hidden lg:flex items-center">
            <div className="glass flex items-center gap-0.5 p-1.5 rounded-[18px]">
              <Link
                href="/"
                className={`relative flex items-center gap-2 rounded-[14px] px-4 py-2.5 text-sm transition-all ${
                  homeActive
                    ? "text-white"
                    : "text-white/50 hover:text-white"
                }`}
              >
                {homeActive && (
                  <span className="absolute inset-0 rounded-[14px] bg-white/10 border border-white/16 -z-10" />
                )}
                <span className="font-medium">Home</span>
              </Link>
              {navGroups.map(group => {
                const groupActive = group.links.some(
                  link => pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href))
                );
                return (
                  <div key={group.label} className="relative group/nav">
                    <button
                      type="button"
                      className={`relative flex items-center gap-1.5 rounded-[14px] px-4 py-2.5 text-sm transition-all ${
                        groupActive
                          ? "text-white"
                          : "text-white/50 hover:text-white"
                      }`}
                    >
                      {groupActive && (
                        <span className="absolute inset-0 rounded-[14px] bg-white/10 border border-white/16 -z-10" />
                      )}
                      <span className="font-medium">{group.label}</span>
                      <Furigana ja={group.ja} reading={group.reading} className="text-[10px] text-white/25" rubyClass="text-[7px] text-white/40" />
                      <svg
                        className="h-3.5 w-3.5 opacity-40"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                        />
                      </svg>
                    </button>
                    <div className="absolute right-0 top-full pt-2 hidden group-hover/nav:block">
                      <div className="w-80 rounded-[22px] glass-strong p-3 shadow-2xl animate-fade-in-up z-50">
                        <div className="grid grid-cols-2 gap-1">
                          {group.links.map(link => {
                            const active =
                              pathname === link.href ||
                              (link.href !== "/" && pathname.startsWith(link.href));
                            return (
                              <NavLink
                                key={link.href}
                                href={link.href}
                                label={link.label}
                                ja={link.ja}
                                reading={link.reading}
                                sub={link.sub}
                                active={active}
                              />
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right cluster */}
          <div className="hidden lg:flex items-center gap-2.5">
            <button className="btn btn-ghost text-sm" title="Search">
              <Furigana ja="検索" reading="けんさく" className="jp text-sm" rubyClass="text-[7px] text-white/40" />
            </button>
            <div className="glass flex items-center gap-2.5 pl-3.5 pr-1.5 py-1.5 rounded-[14px]">
              <div className="flex flex-col items-end">
                <Furigana ja="ミカ" reading="みか" className="jp text-[13px]" rubyClass="text-[7px] text-white/40" />
                <span className="mono text-[9px] uppercase tracking-[0.16em] text-white/20">
                  SECTION CHIEF
                </span>
              </div>
              <div
                className="flex h-9 w-9 items-center justify-center rounded-[10px] text-white font-bold text-base jp"
                style={{
                  background: "linear-gradient(135deg, #e0463a, #a87bff)",
                }}
              >
                <Furigana ja="美" reading="み" className="inline" rubyClass="text-[6px] text-white/60" />
              </div>
            </div>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(o => !o)}
            className="lg:hidden flex items-center justify-center h-10 w-10 rounded-xl text-white/50 hover:bg-white/[0.06] hover:text-white transition-colors"
            aria-label="Toggle menu"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden glass-strong mx-4 mb-4 p-4 rounded-[22px] animate-fade-in-up">
          <div className="space-y-1.5">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className={`block rounded-xl border px-4 py-3 text-sm font-semibold transition-colors ${
                homeActive
                  ? "bg-[#e0463a]/10 border-[#e0463a]/30 text-white"
                  : "bg-white/[0.03] border-white/5 text-white/50"
              }`}
            >
              Home
            </Link>
            {navGroups.map(group => (
              <div key={group.label} className="rounded-xl border border-white/5 bg-white/[0.03] overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleGroup(group.label)}
                  className="flex w-full items-center justify-between px-4 py-3 text-sm font-semibold text-white"
                >
                  <span className="flex items-center gap-2">
                    {group.label}
                    <Furigana ja={group.ja} reading={group.reading} className="text-[10px] text-white/25" rubyClass="text-[7px] text-white/40" />
                  </span>
                  <svg
                    className={`h-4 w-4 text-white/25 transition-transform ${
                      expandedGroups[group.label] ? "rotate-180" : ""
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                  </svg>
                </button>
                {expandedGroups[group.label] && (
                  <div className="p-2 space-y-1">
                    {group.links.map(link => {
                      const active =
                        pathname === link.href ||
                        (link.href !== "/" && pathname.startsWith(link.href));
                      return (
                        <NavLink
                          key={link.href}
                          href={link.href}
                          label={link.label}
                          ja={link.ja}
                          reading={link.reading}
                          sub={link.sub}
                          active={active}
                        />
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
