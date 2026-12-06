"use client";

import { useRef, useState } from "react";

type Tab = "cards" | "dictionary" | "kanji" | "sentences";

const SAMPLES: Record<Tab, string> = {
  cards: JSON.stringify(
    {
      cards: [
        {
          type: "VOCAB",
          front: "例",
          back: "example",
          reading: "れい",
          english: "example",
          level: "N4",
          phase: "JLPT_N4_VOCAB",
          difficulty: "N4_MID",
          tags: ["n4", "noun"],
        },
      ],
    },
    null,
    2,
  ),
  dictionary: JSON.stringify(
    {
      dictionary: [
        {
          kanji: "例",
          kana: "れい",
          english: "example; instance",
          partOfSpeech: "noun",
          common: true,
          jlptLevel: "N4",
        },
      ],
    },
    null,
    2,
  ),
  kanji: JSON.stringify(
    {
      kanji: [
        {
          kanji: "例",
          onyomi: "レイ",
          kunyomi: "たと.える",
          meanings: "example; instance; illustration",
          strokeCount: 8,
          jlptLevel: "N4",
          grade: 4,
          frequency: 500,
        },
      ],
    },
    null,
    2,
  ),
  sentences: JSON.stringify(
    {
      sentences: [
        {
          japanese: "例を挙げてください。",
          english: "Please give an example.",
          tags: ["n4", "imperative"],
          difficulty: "N4",
        },
      ],
    },
    null,
    2,
  ),
};

const TAB_META: Record<Tab, { label: string; desc: string }> = {
  cards: { label: "Flashcards", desc: "Card model — front/back/reading + phase tagging" },
  dictionary: { label: "Dictionary", desc: "DictionaryEntry rows for JMdict-style lookup" },
  kanji: { label: "Kanji", desc: "KanjiEntry rows (upserted on the kanji field)" },
  sentences: { label: "Sentences", desc: "ExampleSentence rows for Tatoeba-style corpus" },
};

type Msg = { kind: "success" | "error"; text: string } | null;

export function ImportJsonPanel() {
  const [tab, setTab] = useState<Tab>("cards");
  const [text, setText] = useState(SAMPLES.cards);
  const [msg, setMsg] = useState<Msg>(null);
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function switchTab(next: Tab) {
    setTab(next);
    setText(SAMPLES[next]);
    setMsg(null);
  }

  async function submit() {
    setLoading(true);
    setMsg(null);
    try {
      const parsed = JSON.parse(text);

      // Auto-wrap a bare array according to tab
      const body =
        Array.isArray(parsed)
          ? { [tab]: parsed }
          : typeof parsed === "object" && parsed !== null
          ? parsed
          : null;

      if (!body) throw new Error("Body must be an array or object");

      const res = await fetch("/api/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = (await res.json()) as { inserted?: number; breakdown?: Record<string, number>; error?: string };
      if (!res.ok) {
        setMsg({ kind: "error", text: data.error ?? "Import failed" });
        return;
      }

      const total = data.inserted ?? 0;
      const br = data.breakdown ?? {};
      const parts = Object.entries(br)
        .filter(([, v]) => (v as number) > 0)
        .map(([k, v]) => `${k}: ${v}`)
        .join(", ");
      setMsg({
        kind: "success",
        text: parts ? `Inserted ${total} rows — ${parts}` : `Inserted ${total} rows`,
      });
    } catch (e) {
      setMsg({ kind: "error", text: `Invalid JSON — ${e}` });
    } finally {
      setLoading(false);
    }
  }

  function readFile(file: File) {
    const reader = new FileReader();
    reader.onload = e => {
      const content = e.target?.result as string;
      setText(content);
    };
    reader.readAsText(file);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file) readFile(file);
  }

  return (
    <div className="space-y-5">
      {/* Tabs */}
      <div className="flex gap-1 border-b border-[#2d2a26] overflow-x-auto">
        {(Object.keys(TAB_META) as Tab[]).map(t => (
          <button
            key={t}
            type="button"
            onClick={() => switchTab(t)}
            className={`shrink-0 px-4 py-2.5 text-sm font-medium transition-colors ${
              tab === t
                ? "text-[#c84a3e] border-b-2 border-[#c84a3e]"
                : "text-[#5a5650] hover:text-[#9e9a90]"
            }`}
          >
            {TAB_META[t].label}
          </button>
        ))}
      </div>

      <p className="text-xs text-[#9e9a90]">
        {TAB_META[tab].desc}. The sample below is pre-filled — replace it with your own JSON. Bare arrays
        are auto-wrapped into <code className="rounded bg-[#201e1b] px-1 text-[#c9a96e]">{`{ ${tab}: [...] }`}</code>.
      </p>

      {/* Drop zone */}
      <div
        onDragEnter={e => { e.preventDefault(); setDragActive(true); }}
        onDragLeave={e => { e.preventDefault(); setDragActive(false); }}
        onDragOver={e => e.preventDefault()}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`cursor-pointer rounded-3xl border-2 border-dashed p-6 text-center transition-all ${
          dragActive
            ? "border-[#4a6fa5]/50 bg-[#4a6fa5]/5"
            : "border-[#2d2a26] bg-[#161513] hover:border-[#3a3632] hover:bg-[#201e1b]"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".json,application/json"
          className="hidden"
          onChange={e => {
            const file = e.target.files?.[0];
            if (file) readFile(file);
          }}
        />
        <svg className="mx-auto h-8 w-8 text-[#5a5650] mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0l-3 3m3-3l3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.83 4.5 4.5 0 018.83-1.41 4.5 4.5 0 011.41 8.83 4.5 4.5 0 01-8.83 1.41z" />
        </svg>
        <p className="text-sm font-medium text-[#f5f0e6]">Drop a JSON file or click to browse</p>
        <p className="mt-1 text-[10px] text-[#5a5650]">Accepts .json files</p>
      </div>

      <textarea
        value={text}
        onChange={e => setText(e.target.value)}
        rows={16}
        spellCheck={false}
        className="w-full rounded-2xl border border-[#2d2a26] bg-[#0c0b0a] px-4 py-3 font-mono text-xs text-[#f5f0e6] placeholder-[#5a5650] hover:border-[#3a3632] focus:border-[#4a6fa5]/50 transition-colors resize-none"
      />

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={submit}
          disabled={loading}
          className="rounded-xl bg-[#c84a3e] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#d4533e] disabled:opacity-40 transition-colors inline-flex items-center gap-2"
        >
          {loading ? (
            <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
          ) : (
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
            </svg>
          )}
          Import {TAB_META[tab].label.toLowerCase()}
        </button>
        <button
          type="button"
          onClick={() => setText(SAMPLES[tab])}
          className="rounded-xl border border-[#2d2a26] bg-[#201e1b] px-4 py-2 text-xs text-[#9e9a90] hover:border-[#3a3632]"
        >
          Reset to sample
        </button>
        {msg && (
          <span
            className={`text-sm ${
              msg.kind === "error" ? "text-[#e07060]" : "text-[#8fb87c]"
            }`}
          >
            {msg.text}
          </span>
        )}
      </div>

      <div className="rounded-2xl border border-[#2d2a26] bg-[#201e1b] p-4 space-y-2 text-xs text-[#9e9a90]">
        <p className="text-[10px] uppercase tracking-widest text-[#5a5650] font-bold">Payload shapes</p>
        <ul className="space-y-1 ml-4 list-disc">
          <li><strong className="text-[#f5f0e6]">Cards</strong>: type, front, back, reading, english, level, phase, difficulty, tags[]</li>
          <li><strong className="text-[#f5f0e6]">Dictionary</strong>: kanji, kana, romaji, english, partOfSpeech, common, jlptLevel</li>
          <li><strong className="text-[#f5f0e6]">Kanji</strong>: kanji (unique), onyomi, kunyomi, meanings, strokeCount, grade, frequency</li>
          <li><strong className="text-[#f5f0e6]">Sentences</strong>: japanese, english, tags[], difficulty</li>
        </ul>
      </div>
    </div>
  );
}
