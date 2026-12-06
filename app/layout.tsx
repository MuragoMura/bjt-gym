import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Furigana } from "@/components/Furigana";
import { ShibuyaBackground } from "@/components/dojo/ShibuyaBackground";
import { SideRail } from "@/components/dojo/SideRail";
import { PomodoroTimer } from "@/components/PomodoroTimer";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
  title: "道場 — BJT Trainer",
  description: "Local-first Japanese study workspace for JLPT N5 through N2, BJT-style drills, keigo, and business Japanese.",
};

export const viewport: Viewport = {
  themeColor: "#06070d",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" style={{ background: "#06070d" }}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Shippori+Mincho+B1:wght@500;700;800&family=Noto+Sans+JP:wght@400;500;700;900&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen text-[#f4f1ea] antialiased overflow-x-hidden" style={{ background: "transparent" }}>
        <ShibuyaBackground accent="#e0463a" showKanji={true} />
        <div className="relative z-10">
          <Nav />
          <main className="relative mx-auto max-w-[1400px] px-4 py-8 sm:px-6 lg:px-8 xl:pr-[280px]">
            {children}
          </main>
          <div className="hidden xl:block">
            <SideRail accent="#e0463a" />
          </div>
          <PomodoroTimer />
          <footer className="relative mt-20 border-t border-white/5 py-8 text-center text-xs text-white/20">
            <p className="mono tracking-widest">BJT GYM — LOCALHOST TRAINING WORKSPACE</p>
            <p className="mt-1 jp text-sm">
              <Furigana ja="日本語ビジネス能力試験対策" reading="にほんご ビジネス のうりょく しけん たいさく" rubyClass="text-[8px] text-white/20" />
            </p>
          </footer>
        </div>
      </body>
    </html>
  );
}
