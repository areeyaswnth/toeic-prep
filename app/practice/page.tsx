"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import QuestionCard from "@/components/QuestionCard";
import { Loading, PageTitle, ProgressBar } from "@/components/ui";
import { type PassageSet, PART1, PART2, PART3, PART4, PART5, PART6, PART7, type Question, QUESTION_INDEX } from "@/lib/questions";
import { canSpeak, speakScript, stopSpeaking } from "@/lib/speak";
import { KEYS, readLS, type Stats, useLocalStorage } from "@/lib/storage";

type Tab = "1" | "2" | "3" | "4" | "5" | "6" | "7" | "wrong";

const TABS: { id: Tab; label: string }[] = [
  { id: "1", label: "Part 1 🎧" },
  { id: "2", label: "Part 2 🎧" },
  { id: "3", label: "Part 3 🎧" },
  { id: "4", label: "Part 4 🎧" },
  { id: "5", label: "Part 5" },
  { id: "6", label: "Part 6" },
  { id: "7", label: "Part 7" },
  { id: "wrong", label: "ข้อที่ผิด" },
];

const COUNT =
  PART1.length + PART2.length + PART5.length + [...PART3, ...PART4, ...PART6, ...PART7].reduce((n, s) => n + s.questions.length, 0);

export default function PracticePage() {
  return (
    <Suspense fallback={<Loading />}>
      <Practice />
    </Suspense>
  );
}

function Practice() {
  const params = useSearchParams();
  const initial = params.get("part");
  const [tab, setTab] = useState<Tab>(TABS.some((t) => t.id === initial) ? (initial as Tab) : "5");
  const [stats] = useLocalStorage<Stats>(KEYS.stats, {});
  const [wrong] = useLocalStorage<string[]>(KEYS.wrong, []);

  useEffect(() => stopSpeaking, [tab]);

  return (
    <div>
      <PageTitle title="ฝึกทำข้อสอบ" subtitle={`${COUNT} ข้อ แต่งใหม่ตามรูปแบบ TOEIC พร้อมคำอธิบายภาษาไทยทุกข้อ`} />

      <div className="mb-6 flex gap-1 overflow-x-auto rounded-2xl bg-slate-100 p-1">
        {TABS.map((t) => {
          const s = t.id !== "wrong" ? stats[t.id] : undefined;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`min-w-20 flex-1 rounded-xl px-3 py-2 text-sm transition ${
                tab === t.id ? "bg-white font-semibold text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {t.label}
              {t.id === "wrong" && wrong.length > 0 && (
                <span className="ml-1 rounded-full bg-rose-500 px-1.5 text-xs text-white">{wrong.length}</span>
              )}
              {s && s.answered > 0 && (
                <span className="block text-xs font-normal text-slate-400">{Math.round((s.correct / s.answered) * 100)}% ถูก</span>
              )}
            </button>
          );
        })}
      </div>

      {tab === "1" && <Drill key="1" pool={PART1} title="Part 1 · Photographs (คำอธิบายภาพแทนรูป)" listening />}
      {tab === "5" && <Drill key="5" pool={PART5} title="Part 5 · Incomplete Sentences" target={20} />}
      {tab === "2" && <Drill key="2" pool={PART2} title="Part 2 · Question–Response" listening />}
      {tab === "3" && <SetBrowser key="3" sets={PART3} />}
      {tab === "4" && <SetBrowser key="4" sets={PART4} />}
      {tab === "6" && <SetBrowser key="6" sets={PART6} />}
      {tab === "7" && <SetBrowser key="7" sets={PART7} />}
      {tab === "wrong" && <WrongReview />}
    </div>
  );
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function fmt(sec: number) {
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
}

function Drill({ pool, title, listening, target }: { pool: Question[]; title: string; listening?: boolean; target?: number }) {
  const [size, setSize] = useState(10);
  const [queue, setQueue] = useState<Question[] | null>(null);
  const [idx, setIdx] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [start, setStart] = useState(0);
  const [now, setNow] = useState(0);
  const [end, setEnd] = useState<number | null>(null);

  const running = queue !== null && end === null;
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [running]);

  const begin = () => {
    setQueue(shuffle(pool).slice(0, size));
    setIdx(0);
    setCorrect(0);
    setAnswered(false);
    setStart(Date.now());
    setNow(Date.now());
    setEnd(null);
  };

  const next = () => {
    if (!queue) return;
    if (idx + 1 >= queue.length) {
      stopSpeaking();
      setEnd(Date.now());
    } else {
      setIdx(idx + 1);
      setAnswered(false);
    }
  };

  if (!queue) {
    return (
      <div className="card mx-auto max-w-xl text-center">
        <h2 className="text-lg font-bold">{title}</h2>
        <p className="mt-1 text-sm text-slate-500">
          มีทั้งหมด {pool.length} ข้อ · {listening ? "เสียงอ่านใช้ระบบเสียงของเบราว์เซอร์ (แนะนำ Chrome/Safari)" : `เป้าหมายข้อละไม่เกิน ${target} วินาที`}
        </p>
        {listening && !canSpeak() && <p className="mt-2 text-sm text-rose-600">เบราว์เซอร์นี้ไม่รองรับการอ่านออกเสียง</p>}
        <div className="mt-5 flex justify-center gap-2">
          {[...new Set([10, 20, pool.length].filter((n) => n <= pool.length))].map((n) => (
            <button
              key={n}
              onClick={() => setSize(n)}
              className={`chip ${size === n ? "border-indigo-600 bg-indigo-600 text-white" : "border-slate-200 text-slate-600"}`}
            >
              {n === pool.length ? `ทั้งหมด (${n})` : `${n} ข้อ`}
            </button>
          ))}
        </div>
        <button onClick={begin} className="btn-primary mt-5 px-8 py-3">
          เริ่มทำ
        </button>
      </div>
    );
  }

  const elapsed = Math.max(0, Math.round(((end ?? now) - start) / 1000));

  if (end !== null) {
    const pct = Math.round((correct / queue.length) * 100);
    const avg = Math.round(elapsed / queue.length);
    return (
      <div className="card mx-auto max-w-xl text-center">
        <p className="text-5xl">{pct >= 80 ? "🏆" : pct >= 60 ? "👍" : "💪"}</p>
        <p className="mt-3 text-3xl font-bold tabular-nums">
          {correct}/{queue.length}
        </p>
        <p className="text-slate-500">ถูก {pct}%</p>
        <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-xl bg-slate-50 p-3">
            <p className="text-slate-500">เวลารวม</p>
            <p className="text-lg font-semibold tabular-nums">{fmt(elapsed)}</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-3">
            <p className="text-slate-500">เฉลี่ยต่อข้อ</p>
            <p className={`text-lg font-semibold tabular-nums ${target && avg > target ? "text-amber-600" : ""}`}>{avg} วินาที</p>
          </div>
        </div>
        {target && avg > target && (
          <p className="mt-3 text-sm text-amber-700">ช้ากว่าเป้า {target} วินาที/ข้อ ลองดูแค่ตำแหน่งช่องว่างก่อนแปลทั้งประโยค</p>
        )}
        <div className="mt-5 flex justify-center gap-2">
          <button onClick={begin} className="btn-primary">
            ทำชุดใหม่
          </button>
          <button onClick={() => setQueue(null)} className="btn-ghost">
            เปลี่ยนจำนวนข้อ
          </button>
        </div>
      </div>
    );
  }

  const q = queue[idx];
  return (
    <div className="card mx-auto max-w-2xl">
      <div className="mb-4 flex items-center gap-3 text-sm text-slate-500">
        <span className="shrink-0 whitespace-nowrap tabular-nums">
          ข้อ {idx + 1}/{queue.length}
        </span>
        <ProgressBar value={(idx / queue.length) * 100} />
        <span className="shrink-0 whitespace-nowrap tabular-nums">⏱ {fmt(elapsed)}</span>
      </div>
      <QuestionCard
        key={q.id}
        q={q}
        listening={listening}
        autoPlay
        onAnswered={(ok) => {
          setAnswered(true);
          if (ok) setCorrect((c) => c + 1);
        }}
      />
      <div className="mt-5 flex justify-end">
        <button onClick={next} disabled={!answered} className="btn-primary">
          {idx + 1 >= queue.length ? "ดูผลลัพธ์" : "ข้อถัดไป →"}
        </button>
      </div>
    </div>
  );
}

function Passage({ set }: { set: PassageSet }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-[15px] leading-relaxed whitespace-pre-line text-slate-800">
      {set.passage}
    </div>
  );
}

function ListeningPanel({ set }: { set: PassageSet }) {
  const [showScript, setShowScript] = useState(false);
  useEffect(() => stopSpeaking, []);
  return (
    <div className="space-y-3">
      <div className="card space-y-3">
        <p className="text-sm text-slate-600">
          อ่านคำถามทางขวาก่อน แล้วกดฟัง {set.part === 3 ? "บทสนทนา" : "talk"} (เหมือนข้อสอบจริง: ฟังได้ครั้งเดียว ลองไม่เปิด transcript)
        </p>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => set.script && speakScript(set.script)} className="btn-primary" disabled={!canSpeak()}>
            ▶ ฟัง
          </button>
          <button onClick={stopSpeaking} className="btn-ghost">
            ■ หยุด
          </button>
          <button onClick={() => setShowScript((v) => !v)} className="btn-ghost">
            {showScript ? "ซ่อน transcript" : "ดู transcript"}
          </button>
        </div>
        {!canSpeak() && <p className="text-sm text-rose-600">เบราว์เซอร์นี้ไม่รองรับการอ่านออกเสียง</p>}
      </div>
      {showScript && <Passage set={set} />}
    </div>
  );
}

function SetStatus({ set }: { set: PassageSet }) {
  const [wrong] = useLocalStorage<string[]>(KEYS.wrong, []);
  const misses = set.questions.filter((q) => wrong.includes(q.id)).length;
  return misses ? <p className="mt-1 text-xs text-rose-600">ผิดค้างอยู่ {misses} ข้อ</p> : null;
}

function SetBrowser({ sets }: { sets: PassageSet[] }) {
  const [active, setActive] = useState<PassageSet | null>(null);
  const [round, setRound] = useState(0);

  if (!active) {
    return (
      <div className="grid gap-4 sm:grid-cols-2">
        {sets.map((s) => (
          <button key={s.id} onClick={() => setActive(s)} className="card text-left transition hover:border-indigo-300">
            <p className="text-xs font-semibold text-indigo-600">Part {s.part}</p>
            <p className="mt-1 font-semibold text-slate-900">{s.title}</p>
            <p className="text-sm text-slate-500">{s.questions.length} ข้อ</p>
            <SetStatus set={s} />
          </button>
        ))}
        <p className="text-sm text-slate-500 sm:col-span-2">
          {sets.length} ชุด · {sets.reduce((n, s) => n + s.questions.length, 0)} ข้อ · ควรฝึกเพิ่มจากข้อสอบเต็มชุดตามแผนแต่ละสัปดาห์ด้วย
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <button onClick={() => setActive(null)} className="btn-ghost">
        ← กลับ
      </button>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="lg:sticky lg:top-20 lg:self-start">
          <h2 className="mb-3 font-bold">{active.title}</h2>
          {active.script ? <ListeningPanel key={active.id} set={active} /> : <Passage set={active} />}
        </div>
        <div className="space-y-4" key={round}>
          {active.questions.map((q, i) => (
            <div key={q.id} className="card">
              <QuestionCard q={q} label={`ข้อ ${i + 1}`} />
            </div>
          ))}
          <button onClick={() => setRound((r) => r + 1)} className="btn-ghost">
            ทำชุดนี้ใหม่
          </button>
        </div>
      </div>
    </div>
  );
}

function WrongReview() {
  // Snapshot so that cards don't vanish as soon as they're answered correctly.
  const [ids, setIds] = useState<string[] | null>(null);
  useEffect(() => setIds(readLS<string[]>(KEYS.wrong, [])), []);

  if (!ids) return <Loading />;
  const items = ids.map((id) => QUESTION_INDEX[id]).filter(Boolean);

  if (!items.length) {
    return (
      <div className="card mx-auto max-w-xl text-center">
        <p className="text-4xl">✨</p>
        <p className="mt-2 font-semibold">ยังไม่มีข้อที่ผิด</p>
        <p className="text-sm text-slate-500">ข้อที่ตอบผิดจะถูกเก็บไว้ที่นี่ และจะหายไปเมื่อตอบถูกในรอบทบทวน</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">{items.length} ข้อ · ตอบถูกแล้วจะถูกนำออกจากรายการ</p>
        <button onClick={() => setIds(readLS<string[]>(KEYS.wrong, []))} className="btn-ghost">
          รีเฟรชรายการ
        </button>
      </div>
      {items.map(({ q, set }) => (
        <div key={q.id} className="card space-y-3">
          {set && (
            <details className="text-sm">
              <summary className="cursor-pointer text-indigo-600">
                {set.script ? "ดู transcript" : "ดูบทความ"}: {set.title}
              </summary>
              <div className="mt-2">
                <Passage set={set} />
              </div>
            </details>
          )}
          <QuestionCard q={q} label={`Part ${q.part}`} listening={q.part === 1 || q.part === 2} />
        </div>
      ))}
    </div>
  );
}
