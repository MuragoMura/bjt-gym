"use client";

import { useState } from "react";
import { KanaTable } from "./KanaTable";
import { KanaQuiz } from "./KanaQuiz";
import { Furigana } from "./Furigana";

type Item = {
  id: string;
  script: string;
  kana: string;
  romaji: string;
  groupName: string;
  exampleWord: string | null;
  mastery: number;
};

export function KanaTabs({ items }: { items: Item[] }) {
  const [tab, setTab] = useState<"quiz" | "reference">("quiz");

  return (
    <div className="space-y-5">
      <div className="flex gap-2 border-b border-[#2d2a26]">
        <Tab active={tab === "quiz"} onClick={() => setTab("quiz")} label="Quiz" sub="クイズ" />
        <Tab active={tab === "reference"} onClick={() => setTab("reference")} label="Reference" sub="一覧表" />
      </div>

      {tab === "quiz" && <KanaQuiz items={items} />}
      {tab === "reference" && <KanaTable items={items} />}
    </div>
  );
}

function Tab({ active, onClick, label, sub }: { active: boolean; onClick: () => void; label: string; sub: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-4 py-2 text-sm font-medium transition-colors flex items-center gap-2 ${
        active
          ? "text-[#c84a3e] border-b-2 border-[#c84a3e]"
          : "text-[#5a5650] hover:text-[#9e9a90]"
      }`}
    >
      {label}
      <span className="text-[10px] text-[#5a5650]">
        <Furigana ja={sub} reading={sub === "クイズ" ? "クイズ" : "いちらんひょう"} rubyClass="text-[8px] text-[#5a5650]/60" />
      </span>
    </button>
  );
}
