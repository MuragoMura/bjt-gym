"use client";

import React, { useEffect } from "react";
import { Furigana } from "@/components/Furigana";

export default function DojoShell({
  view,
  setView,
  children,
}: {
  view: string;
  setView: (v: string) => void;
  children: React.ReactNode;
}) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === "1") setView("dashboard");
      if (e.key === "2") setView("sprint");
      if (e.key === "3") setView("path");
      if (e.key === "4") setView("exam");
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setView]);

  return (
    <div style={{ minHeight: "100vh", position: "relative", paddingBottom: 40 }}>
      <div style={{ position: "relative", zIndex: 1, height: "100vh", overflow: "auto" }}>
        <TopNav view={view} setView={setView} />
        <div style={{ marginTop: 18 }}>{children}</div>
      </div>
    </div>
  );
}

function TopNav({ view, setView }: { view: string; setView: (v: string) => void }) {
  const links = [
    { id: "dashboard", jp: "道場", en: "Dojo", key: "1" },
    { id: "sprint", jp: "修行", en: "Sprint", key: "2" },
    { id: "path", jp: "道", en: "Path", key: "3" },
    { id: "exam", jp: "試験", en: "Mock", key: "4" },
  ];

  return (
    <div style={{ padding: "24px 32px 28px", display: "flex", alignItems: "center", justifyContent: "space-between", maxWidth: 1640, margin: "0 auto" }}>
      {/* Brand */}
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div
          style={{
            position: "relative",
            width: 50,
            height: 50,
            borderRadius: 14,
            background: "radial-gradient(circle at 30% 30%, #e0463a, #06070d 80%)",
            boxShadow: "0 8px 24px -6px #e0463aaa, 0 0 0 1px rgba(255,255,255,.10) inset",
            display: "grid",
            placeItems: "center",
          }}
        >
          <Furigana ja="道" reading="みち" className="jp text-[26px] text-white" rubyClass="text-[8px] text-white/60" />
          <div
            style={{
              position: "absolute",
              inset: -2,
              borderRadius: 16,
              background: "conic-gradient(from 0deg, #e0463a88, transparent 30%, transparent 70%, #e0463a88)",
              opacity: 0.4,
              filter: "blur(6px)",
              zIndex: -1,
            }}
          />
        </div>
        <div>
          <div className="jp" style={{ fontSize: 22, letterSpacing: ".05em" }}>
            <Furigana ja="道場" reading="どうじょう" className="inline" rubyClass="text-[9px] text-white/50" />{" "}
            <span style={{ fontSize: 14, color: "var(--text-faint)", letterSpacing: ".1em" }}>· BJT TRAINER</span>
          </div>
          <div className="mono" style={{ fontSize: 10, color: "var(--text-faint)", letterSpacing: ".22em", marginTop: 2 }}>
            BUSINESS JAPANESE · ZERO → 400+
          </div>
        </div>
      </div>

      {/* Tabs */}
      <nav className="glass" style={{ padding: 6, borderRadius: 18, display: "flex", gap: 2 }}>
        {links.map((l) => (
          <button
            key={l.id}
            onClick={() => setView(l.id)}
            className={"nav-pill " + (view === l.id ? "active" : "")}
            style={{
              position: "relative",
              padding: "10px 18px",
              borderRadius: 14,
              border: "none",
              background: "transparent",
              color: view === l.id ? "#fff" : "rgba(255,255,255,.55)",
              cursor: "pointer",
              display: "flex",
              gap: 8,
              alignItems: "center",
              fontFamily: "inherit",
            }}
          >
            {view === l.id && <span className="ink" />}
            <span className="jp" style={{ fontSize: 18 }}>{l.jp}</span>
            <span style={{ fontSize: 11, letterSpacing: ".16em", textTransform: "uppercase" }} className="mono">
              {l.en}
            </span>
            <span style={{ fontSize: 10, color: "var(--text-faint)", marginLeft: 4 }} className="mono">
              {l.key}
            </span>
          </button>
        ))}
      </nav>

      {/* Right cluster */}
      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        <button className="btn btn-ghost" title="Search">
          <Furigana ja="検索" reading="けんさく" className="jp text-sm" rubyClass="text-[7px] text-white/40" />
        </button>
        <div className="glass" style={{ padding: "6px 6px 6px 14px", display: "flex", alignItems: "center", gap: 10, borderRadius: 14 }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
            <Furigana ja="ミカ" reading="みか" className="jp text-[13px]" rubyClass="text-[7px] text-white/40" />
            <div className="mono" style={{ fontSize: 9, color: "var(--text-faint)", letterSpacing: ".16em" }}>SECTION CHIEF</div>
          </div>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: "linear-gradient(135deg, #e0463a, #a87bff)",
              display: "grid",
              placeItems: "center",
              color: "white",
              fontWeight: 700,
              fontFamily: "'Shippori Mincho B1', serif",
              fontSize: 16,
            }}
          >
            <Furigana ja="美" reading="み" className="inline" rubyClass="text-[6px] text-white/60" />
          </div>
        </div>
      </div>
    </div>
  );
}
