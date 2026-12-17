"use client";

import { useEffect, useState } from "react";
import type { Question } from "@/lib/questions";
import { recordAnswer } from "@/lib/storage";
import { speak } from "@/lib/speak";

const LETTERS = ["A", "B", "C", "D"];

interface Props {
  q: Question;
  label?: string;
  /** Parts 1–2: choices are spoken; text stays hidden until answered (or revealed on request) */
  listening?: boolean;
  autoPlay?: boolean;
  onAnswered?: (correct: boolean) => void;
}

export default function QuestionCard({ q, label, listening, autoPlay, onAnswered }: Props) {
  const [picked, setPicked] = useState<number | null>(null);
  const [showText, setShowText] = useState(false);
  const answered = picked !== null;
  const revealed = !listening || answered || showText;

  const lettered = q.choices.map((c, i) => `${LETTERS[i]}. ${c}`);
  const play = () => speak(q.scene ? lettered : [q.prompt, ...lettered]);

  useEffect(() => {
    if (listening && autoPlay) play();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q.id]);

  const choose = (i: number) => {
    if (answered) return;
    setPicked(i);
    const correct = i === q.answer;
    recordAnswer(q.id, q.part, correct);
    onAnswered?.(correct);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start gap-3">
        {label && <span className="shrink-0 rounded-lg bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600">{label}</span>}
        {q.tag && <span className="shrink-0 rounded-lg bg-indigo-50 px-2 py-1 text-xs text-indigo-700">{q.tag}</span>}
      </div>

      {q.scene && (
        <div className="rounded-xl border border-dashed border-indigo-300 bg-indigo-50/60 p-4 text-sm">
          <p className="mb-1 text-xs font-semibold text-indigo-600">🖼️ ภาพ (คำอธิบายแทนรูปภาพ)</p>
          <p className="text-slate-800">{q.scene}</p>
        </div>
      )}

      {listening ? (
        <div className="flex flex-wrap items-center gap-3">
          <button onClick={play} className="btn-primary">
            ▶ {q.scene ? "ฟังประโยค A–D" : "ฟังโจทย์"}
          </button>
          {!revealed && (
            <button onClick={() => setShowText(true)} className="btn-ghost">
              👁 แสดงข้อความ
            </button>
          )}
          <span className="text-sm text-slate-500">
            {q.scene || revealed ? q.prompt : "ฟังคำถามและตัวเลือก A, B, C แล้วเลือกคำตอบที่เหมาะสมที่สุด"}
          </span>
        </div>
      ) : (
        <p className="text-lg leading-relaxed text-slate-900">{q.prompt}</p>
      )}

      <div className="grid gap-2">
        {q.choices.map((c, i) => {
          const isAnswer = i === q.answer;
          const isPicked = i === picked;
          let style = "border-slate-200 bg-white hover:border-indigo-400 hover:bg-indigo-50";
          if (answered && isAnswer) style = "border-emerald-500 bg-emerald-50";
          else if (answered && isPicked) style = "border-rose-500 bg-rose-50";
          else if (answered) style = "border-slate-200 bg-white opacity-60";
          return (
            <button
              key={i}
              onClick={() => choose(i)}
              disabled={answered}
              className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-left transition ${style}`}
            >
              <span className="font-semibold text-slate-500">({LETTERS[i]})</span>
              <span className="text-slate-800">{revealed ? c : ""}</span>
              {answered && isAnswer && <span className="ml-auto text-emerald-600">✓</span>}
              {answered && isPicked && !isAnswer && <span className="ml-auto text-rose-600">✗</span>}
            </button>
          );
        })}
      </div>

      {answered && (
        <div className={`rounded-xl px-4 py-3 text-sm ${picked === q.answer ? "bg-emerald-50 text-emerald-900" : "bg-amber-50 text-amber-900"}`}>
          <p className="font-semibold">{picked === q.answer ? "ถูกต้อง! 🎉" : `ยังไม่ถูก คำตอบคือ (${LETTERS[q.answer]})`}</p>
          <p className="mt-1 leading-relaxed">{q.explain}</p>
        </div>
      )}
    </div>
  );
}
