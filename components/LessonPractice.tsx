"use client";

import { useState } from "react";
import QuestionCard from "@/components/QuestionCard";
import type { LessonQuestion } from "@/lib/lessons";

export default function LessonPractice({ questions }: { questions: LessonQuestion[] }) {
  const [results, setResults] = useState<Record<string, boolean>>({});
  const [round, setRound] = useState(0);
  const answered = Object.keys(results).length;
  const correct = Object.values(results).filter(Boolean).length;
  const listening = questions[0]?.part !== 5;

  return (
    <section className="mt-10">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-lg font-bold text-slate-900">แบบฝึกหัดท้ายบท ({questions.length} ข้อ)</h2>
        <span className="text-sm text-slate-500 tabular-nums">
          ตอบแล้ว {answered}/{questions.length} · ถูก {correct}
        </span>
      </div>
      <div className="mt-4 space-y-4" key={round}>
        {questions.map((q, i) => (
          <div key={q.id} className="card">
            <QuestionCard
              q={q}
              label={`ข้อ ${i + 1}`}
              listening={listening}
              onAnswered={(ok) => setResults((r) => ({ ...r, [q.id]: ok }))}
            />
          </div>
        ))}
      </div>
      {answered === questions.length && (
        <div className="card mt-4 text-center">
          <p className="text-3xl">{correct === questions.length ? "🏆" : correct / questions.length >= 0.7 ? "👍" : "💪"}</p>
          <p className="mt-1 text-xl font-bold tabular-nums">
            {correct}/{questions.length}
          </p>
          <p className="text-sm text-slate-500">
            {correct / questions.length >= 0.8 ? "เยี่ยม พร้อมไปบทต่อไปได้" : "ลองอ่านบทเรียนอีกรอบ แล้วทำข้อที่ผิดซ้ำจากแท็บ 'ข้อที่ผิด'"}
          </p>
          <button
            onClick={() => {
              setResults({});
              setRound((r) => r + 1);
            }}
            className="btn-ghost mt-3"
          >
            ทำใหม่
          </button>
        </div>
      )}
    </section>
  );
}
