"use client";

import { useMemo, useState } from "react";
import { SessionMode } from "@/lib/domain";

type QuestionRow = {
  id: string;
  promptJa: string;
  choicesJa: string;
  correctIndex: number;
  explanation: string | null;
};

type AudioRow = {
  id: string;
  title: string;
  transcriptJa: string;
  scenario: string | null;
};

type ChartRow = {
  id: string;
  title: string;
  descriptionJa: string;
};

type PassageRow = {
  id: string;
  title: string;
  bodyJa: string;
  bodyEn: string | null;
};

function ChoiceButton({
  choice,
  idx,
  answered,
  isCorrect,
  isSelected,
  onClick,
}: {
  choice: string;
  idx: number;
  answered: boolean;
  isCorrect: boolean;
  isSelected: boolean;
  onClick: () => void;
}) {
  const base = "w-full rounded-xl border px-4 py-3.5 text-left text-sm transition-all duration-200 btn-press";

  if (answered) {
    if (isCorrect) {
      return (
        <div className={`${base} border-[#6b8e5a]/40 bg-[#6b8e5a]/10 text-[#8fb87c]`}>
          <span className="mr-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#6b8e5a] text-[10px] font-bold text-[#0c0b0a]">
            {String.fromCharCode(65 + idx)}
          </span>
          {choice}
        </div>
      );
    }
    if (isSelected) {
      return (
        <div className={`${base} border-[#c84a3e]/40 bg-[#c84a3e]/10 text-[#e07060]`}>
          <span className="mr-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#c84a3e] text-[10px] font-bold text-white">
            {String.fromCharCode(65 + idx)}
          </span>
          {choice}
        </div>
      );
    }
    return (
      <div className={`${base} border-[#2d2a26]/50 bg-[#161513]/50 text-[#5a5650]`}>
        <span className="mr-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#201e1b] text-[10px] font-bold text-[#5a5650]">
          {String.fromCharCode(65 + idx)}
        </span>
        {choice}
      </div>
    );
  }

  return (
    <button type="button" onClick={onClick} className={`${base} border-[#2d2a26] bg-[#201e1b] text-[#f5f0e6] hover:border-[#4a6fa5]/40 hover:bg-[#4a6fa5]/5`}>
      <span className="mr-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#161513] border border-[#2d2a26] text-[10px] font-bold text-[#9e9a90]">
        {String.fromCharCode(65 + idx)}
      </span>
      {choice}
    </button>
  );
}

export function BjtListeningTrainer({
  modeLabel,
  audio,
  questions,
  reviewMode,
  reviewAnchorId,
}: {
  modeLabel: string;
  audio: AudioRow;
  questions: QuestionRow[];
  reviewMode: SessionMode;
  reviewAnchorId: string | null;
}) {
  const [step, setStep] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [transcriptHidden, setTranscriptHidden] = useState(true);

  const q = questions[step];

  const choices: string[] = useMemo(() => {
    if (!q) return [];
    try {
      const parsed = JSON.parse(q.choicesJa);
      return Array.isArray(parsed) ? parsed.map(String) : [];
    } catch {
      return [];
    }
  }, [q]);

  const answered = choice !== null;
  const correct = answered && choice === q?.correctIndex;

  async function submit(nextChoice: number) {
    if (!q) return;
    setChoice(nextChoice);
    setTranscriptHidden(false);
    if (reviewAnchorId) {
      await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cardId: reviewAnchorId,
          correct: nextChoice === q.correctIndex,
          responseMs: 2500,
          mode: reviewMode,
        }),
      }).catch(() => {});
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section className="rounded-3xl border border-[#2d2a26] bg-[#161513] p-6 sm:p-8 ink-wash">
        <p className="text-[10px] font-bold uppercase tracking-widest text-[#5a5650]">{modeLabel}</p>
        <h2 className="mt-2 text-2xl font-bold text-[#f5f0e6]">{audio.title}</h2>
        {audio.scenario && <p className="mt-2 text-sm text-[#9e9a90]">{audio.scenario}</p>}

        <div className="mt-6 rounded-2xl border border-dashed border-[#2d2a26] bg-[#201e1b] p-8 text-center">
          <svg className="mx-auto h-8 w-8 text-[#5a5650] mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
          </svg>
          <p className="text-sm text-[#5a5650]">Audio placeholder — read transcript aloud or shadow the line</p>
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-semibold text-[#9e9a90]">Transcript</p>
            <button
              type="button"
              className="text-xs text-[#4a6fa5] hover:text-[#7aa3d1] transition-colors flex items-center gap-1"
              onClick={() => setTranscriptHidden(h => !h)}
            >
              {transcriptHidden ? "Show (practice mode)" : "Hide"}
            </button>
          </div>
          <p className={`mt-3 whitespace-pre-wrap text-[#f5f0e6] text-lg leading-relaxed ${transcriptHidden && !answered ? "blur-md select-none" : ""}`}>
            {audio.transcriptJa}
          </p>
          <p className="mt-3 text-xs text-[#5a5650]">
            Training mode: transcript stays blurred until you answer
          </p>
        </div>
      </section>

      <section className="rounded-3xl border border-[#2d2a26] bg-[#161513] p-6 sm:p-8 ink-wash">
        {!q ? (
          <p className="text-[#9e9a90]">No demo question seeded.</p>
        ) : (
          <>
            <div className="flex items-center justify-between">
              <p className="text-xs text-[#5a5650]">
                Question {step + 1} / {questions.length}
              </p>
              <div className="h-1 w-24 rounded-full bg-[#201e1b] border border-[#2d2a26]/50 overflow-hidden">
                <div className="h-full rounded-full bg-[#4a6fa5]" style={{ width: `${((step + 1) / questions.length) * 100}%` }} />
              </div>
            </div>
            <h3 className="mt-4 text-xl font-semibold text-[#f5f0e6]">{q.promptJa}</h3>
            <div className="mt-6 space-y-2.5">
              {choices.map((c, idx) => (
                <ChoiceButton
                  key={c}
                  choice={c}
                  idx={idx}
                  answered={answered}
                  isCorrect={idx === q.correctIndex}
                  isSelected={idx === choice}
                  onClick={() => submit(idx)}
                />
              ))}
            </div>
            {answered && (
              <div className="mt-6 space-y-4">
                <p className={`text-sm font-semibold ${correct ? "text-[#8fb87c]" : "text-[#e07060]"}`}>
                  {correct ? "Correct!" : "Review the explanation and shadow the transcript."}
                </p>
                {q.explanation && <p className="text-sm text-[#9e9a90]">{q.explanation}</p>}
                {step < questions.length - 1 ? (
                  <button
                    type="button"
                    className="btn-press inline-flex items-center gap-2 rounded-xl bg-[#c84a3e] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#d4533e] transition-colors"
                    onClick={() => {
                      setStep(s => s + 1);
                      setChoice(null);
                      setTranscriptHidden(true);
                    }}
                  >
                    Next question
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                    </svg>
                  </button>
                ) : (
                  <p className="text-sm text-[#5a5650]">End of demo chain.</p>
                )}
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}

export function BjtListeningReadingTrainer({
  audio,
  chart,
  audioQuestions,
  chartQuestions,
  reviewAnchorId,
}: {
  audio: AudioRow;
  chart: ChartRow;
  audioQuestions: QuestionRow[];
  chartQuestions: QuestionRow[];
  reviewAnchorId: string | null;
}) {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-[#2d2a26] bg-[#161513] p-6 sm:p-8 ink-wash">
        <p className="text-[10px] font-bold uppercase tracking-widest text-[#5a5650]">Visual pane — chart placeholder</p>
        <h3 className="mt-2 text-xl font-semibold text-[#f5f0e6]">{chart.title}</h3>
        <p className="mt-4 whitespace-pre-wrap text-sm text-[#9e9a90]">{chart.descriptionJa}</p>
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[65, 58, 52, 48].map((v, i) => (
            <div key={i} className="rounded-xl bg-[#4a6fa5]/10 border border-[#4a6fa5]/20 px-3 py-5 text-center">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#7aa3d1]">M{i + 1}</p>
              <p className="mt-1 text-2xl font-bold text-[#f5f0e6]">{v}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-[#5a5650]">Styled placeholder until chart assets are ingested.</p>
      </div>

      <BjtListeningTrainer
        modeLabel="BJT Part II — Listening + Reading (demo)"
        audio={audio}
        questions={[...audioQuestions, ...chartQuestions]}
        reviewMode={SessionMode.BJT_LISTENING_READING}
        reviewAnchorId={reviewAnchorId}
      />
    </div>
  );
}

export function BjtReadingTrainer({
  passage,
  questions,
  reviewAnchorId,
}: {
  passage: PassageRow;
  questions: QuestionRow[];
  reviewAnchorId: string | null;
}) {
  const [step, setStep] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);

  const q = questions[step];

  const choices: string[] = useMemo(() => {
    if (!q) return [];
    try {
      const parsed = JSON.parse(q.choicesJa);
      return Array.isArray(parsed) ? parsed.map(String) : [];
    } catch {
      return [];
    }
  }, [q]);

  const answered = choice !== null;
  const correct = answered && choice === q?.correctIndex;

  async function submit(nextChoice: number) {
    if (!q) return;
    setChoice(nextChoice);
    if (reviewAnchorId) {
      await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cardId: reviewAnchorId,
          correct: nextChoice === q.correctIndex,
          responseMs: 4000,
          mode: SessionMode.BJT_READING,
        }),
      }).catch(() => {});
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section className="rounded-3xl border border-[#2d2a26] bg-[#161513] p-6 sm:p-8 ink-wash">
        <p className="text-[10px] font-bold uppercase tracking-widest text-[#5a5650]">Passage</p>
        <h2 className="mt-2 text-2xl font-bold text-[#f5f0e6]">{passage.title}</h2>
        <p className="mt-4 whitespace-pre-wrap text-[#f5f0e6] leading-relaxed">{passage.bodyJa}</p>
        {passage.bodyEn && (
          <details className="mt-6 rounded-xl border border-[#2d2a26] bg-[#201e1b] p-4 group">
            <summary className="cursor-pointer text-sm font-semibold text-[#c9a96e] flex items-center gap-2">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
              </svg>
              English reference
            </summary>
            <p className="mt-3 text-sm text-[#9e9a90]">{passage.bodyEn}</p>
          </details>
        )}
      </section>

      <section className="rounded-3xl border border-[#2d2a26] bg-[#161513] p-6 sm:p-8 ink-wash">
        {!q ? (
          <p className="text-[#9e9a90]">No demo question seeded.</p>
        ) : (
          <>
            <div className="flex items-center justify-between">
              <p className="text-xs text-[#5a5650]">
                Question {step + 1} / {questions.length}
              </p>
              <div className="h-1 w-24 rounded-full bg-[#201e1b] border border-[#2d2a26]/50 overflow-hidden">
                <div className="h-full rounded-full bg-[#4a6fa5]" style={{ width: `${((step + 1) / questions.length) * 100}%` }} />
              </div>
            </div>
            <h3 className="mt-4 text-xl font-semibold text-[#f5f0e6]">{q.promptJa}</h3>
            <div className="mt-6 space-y-2.5">
              {choices.map((c, idx) => (
                <ChoiceButton
                  key={c}
                  choice={c}
                  idx={idx}
                  answered={answered}
                  isCorrect={idx === q.correctIndex}
                  isSelected={idx === choice}
                  onClick={() => submit(idx)}
                />
              ))}
            </div>
            {answered && (
              <div className="mt-6 space-y-4">
                <p className={`text-sm font-semibold ${correct ? "text-[#8fb87c]" : "text-[#e07060]"}`}>
                  {correct ? "Correct!" : "Review the explanation."}
                </p>
                {q.explanation && <p className="text-sm text-[#9e9a90]">{q.explanation}</p>}
                {step < questions.length - 1 ? (
                  <button
                    type="button"
                    className="btn-press inline-flex items-center gap-2 rounded-xl bg-[#c84a3e] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#d4533e] transition-colors"
                    onClick={() => {
                      setStep(s => s + 1);
                      setChoice(null);
                    }}
                  >
                    Next question
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                    </svg>
                  </button>
                ) : (
                  <p className="text-sm text-[#5a5650]">End of passage questions.</p>
                )}
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
