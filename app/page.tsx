"use client";

import Link from "next/link";
import { useState } from "react";
import { Loading, ProgressBar } from "@/components/ui";
import { addDays, diffDays, formatThai, todayISO } from "@/lib/date";
import { lessonsForWeek } from "@/lib/lessons";
import { ALL_TASK_IDS, getDay } from "@/lib/plan";
import { PART1, PART2, PART3, PART4, PART5, PART6, PART7 } from "@/lib/questions";
import {
  computeStreak,
  KEYS,
  logActivity,
  PLAN_DAYS,
  type Score,
  type Settings,
  type Stats,
  useLocalStorage,
  useSettings,
  MASTERY,
  useVocabProgress,
} from "@/lib/storage";
import { bandFor } from "@/lib/tips";
import { VOCAB } from "@/lib/vocab";

const TOTAL_QUESTIONS = PART1.length + PART2.length + PART5.length + [...PART3, ...PART4, ...PART6, ...PART7].reduce((n, s) => n + s.questions.length, 0);

export default function Home() {
  const [settings, setSettings] = useSettings();
  const [done, setDone] = useLocalStorage<Record<string, boolean>>(KEYS.plan, {});
  const [vocab] = useVocabProgress();
  const [stats] = useLocalStorage<Stats>(KEYS.stats, {});
  const [scores] = useLocalStorage<Score[]>(KEYS.scores, []);
  const [activity] = useLocalStorage<string[]>(KEYS.activity, []);
  const [editing, setEditing] = useState(false);

  if (!settings) return <Loading />;

  const today = todayISO();
  const dayIndex = diffDays(settings.startDate, today);
  const daysLeft = diffDays(today, settings.examDate);
  const day = getDay(dayIndex);

  const doneCount = ALL_TASK_IDS.filter((id) => done[id]).length;
  const overdue = ALL_TASK_IDS.filter((id) => {
    const m = /^w(\d+)-d(\d+)-/.exec(id)!;
    const idx = (Number(m[1]) - 1) * 7 + Number(m[2]) - 1;
    return idx < Math.min(dayIndex, PLAN_DAYS) && !done[id];
  }).length;

  const known = VOCAB.filter((w) => (vocab[w.word] ?? 0) >= MASTERY).length;
  const recalls = VOCAB.reduce((n, w) => n + Math.min(MASTERY, vocab[w.word] ?? 0), 0);
  const recallsLeft = VOCAB.length * MASTERY - recalls;
  const cardsPerDay = Math.ceil(recallsLeft / Math.max(1, daysLeft));
  const totals = Object.values(stats).reduce(
    (a, s) => ({ answered: a.answered + s.answered, correct: a.correct + s.correct }),
    { answered: 0, correct: 0 },
  );
  const accuracy = totals.answered ? Math.round((totals.correct / totals.answered) * 100) : null;

  const latest = [...scores].sort((a, b) => a.date.localeCompare(b.date)).at(-1);
  const latestTotal = latest ? latest.listening + latest.reading : null;
  const streak = computeStreak(activity);

  const toggle = (id: string) => {
    setDone((prev) => ({ ...prev, [id]: !prev[id] }));
    if (!done[id]) logActivity();
  };

  return (
    <div className="space-y-6">
      {/* Hero */}
      <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-600 p-6 text-white shadow-lg sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-indigo-100">
              {daysLeft > 0 ? "เหลือเวลาอีก" : daysLeft === 0 ? "วันนี้คือวันสอบ!" : "สอบผ่านไปแล้ว"}
            </p>
            {daysLeft > 0 && (
              <p className="mt-1 text-6xl font-bold tabular-nums">
                {daysLeft}
                <span className="ml-2 text-2xl font-medium">วัน</span>
              </p>
            )}
            <p className="mt-2 text-indigo-100">
              วันสอบ {formatThai(settings.examDate, true)} · เป้าหมาย {settings.targetScore} คะแนน
            </p>
          </div>
          <div className="flex gap-3">
            <Stat label="ต่อเนื่อง" value={`${streak} วัน`} />
            <Stat label="คะแนนล่าสุด" value={latestTotal != null ? String(latestTotal) : "–"} />
          </div>
        </div>
        <button onClick={() => setEditing((e) => !e)} className="mt-5 text-sm text-indigo-100 underline underline-offset-4 hover:text-white">
          {editing ? "ปิดการตั้งค่า" : "ตั้งค่าวันสอบ / เป้าหมาย"}
        </button>
      </section>

      {editing && <SettingsForm settings={settings} onSave={(s) => { setSettings(s); setEditing(false); }} />}

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Today */}
        <section className="card lg:col-span-2">
          {day ? (
            <>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-lg font-bold">
                  วันนี้ · Day {dayIndex + 1}/{PLAN_DAYS}
                </h2>
                <span className="text-sm text-slate-500">
                  สัปดาห์ {day.week.week}: {day.week.title}
                </span>
              </div>
              <p className="mt-1 text-sm text-slate-500">🎯 {day.week.goal}</p>
              <ul className="mt-4 space-y-2">
                {day.tasks.map((t) => (
                  <li key={t.id}>
                    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 px-4 py-3 hover:bg-slate-50">
                      <input
                        type="checkbox"
                        checked={!!done[t.id]}
                        onChange={() => toggle(t.id)}
                        className="mt-1 h-4 w-4 accent-indigo-600"
                      />
                      <span className={done[t.id] ? "text-slate-400 line-through" : "text-slate-800"}>{t.text}</span>
                    </label>
                  </li>
                ))}
              </ul>
              {lessonsForWeek(day.week.week).length > 0 && (
                <p className="mt-4 flex flex-wrap items-center gap-2 text-sm text-slate-500">
                  📘 บทเรียนสัปดาห์นี้:
                  {lessonsForWeek(day.week.week).map((l) => (
                    <Link key={l.slug} href={`/learn/${l.slug}`} className="chip border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100">
                      {l.en}
                    </Link>
                  ))}
                </p>
              )}
              {overdue > 0 && (
                <p className="mt-4 text-sm text-amber-700">
                  ⚠️ มีงานค้างจากวันก่อน ๆ {overdue} รายการ ·{" "}
                  <Link href="/plan" className="underline">
                    ดูในแผน
                  </Link>
                </p>
              )}
            </>
          ) : dayIndex < 0 ? (
            <p className="text-slate-600">แผนจะเริ่มวันที่ {formatThai(settings.startDate, true)} อีก {-dayIndex} วัน</p>
          ) : (
            <div>
              <h2 className="text-lg font-bold">ครบแผน 8 สัปดาห์แล้ว 🎉</h2>
              <p className="mt-1 text-slate-600">ทบทวนข้อที่ผิดและคำศัพท์ที่ยังไม่จำต่อได้ หรือเริ่มแผนรอบใหม่ในการตั้งค่า</p>
            </div>
          )}
        </section>

        {/* Progress */}
        <section className="card space-y-5">
          <h2 className="text-lg font-bold">ความคืบหน้า</h2>
          <Meter label="แผนการเรียน" detail={`${doneCount}/${ALL_TASK_IDS.length} งาน`} value={(doneCount / ALL_TASK_IDS.length) * 100} href="/plan" />
          <Meter label="คำศัพท์ที่จำได้" detail={`ครบ ${MASTERY} ครั้ง ${known}/${VOCAB.length} คำ`} value={(recalls / (VOCAB.length * MASTERY)) * 100} color="bg-emerald-500" href="/vocab" />
          <Meter
            label="ความแม่นยำแบบฝึก"
            detail={accuracy != null ? `${accuracy}% จาก ${totals.answered} ข้อ` : `ยังไม่เริ่ม (มี ${TOTAL_QUESTIONS} ข้อ)`}
            value={accuracy ?? 0}
            color="bg-sky-500"
            href="/practice"
          />
          {recallsLeft > 0 && daysLeft > 0 && (
            <p className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-900">
              🗂️ ต้องทบทวนวันละ <b>{cardsPerDay} การ์ด</b> ถึงจะจำได้ครบ {MASTERY} ครั้งทุกคำก่อนวันสอบ
            </p>
          )}
          {latestTotal != null && (
            <div className="rounded-xl bg-slate-50 p-3 text-sm">
              <p className="text-slate-500">ห่างจากเป้าหมาย</p>
              <p className="text-lg font-semibold text-slate-900">
                {latestTotal >= settings.targetScore ? "ถึงเป้าแล้ว ✅" : `อีก ${settings.targetScore - latestTotal} คะแนน`}
              </p>
              <p className="text-slate-500">ระดับใบประกาศ: {bandFor(latestTotal).label}</p>
            </div>
          )}
        </section>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <QuickLink href="/learn" title="เรียนบทเรียน" desc="19 บท พร้อมแบบฝึกหัด" emoji="📘" />
        <QuickLink href="/vocab" title="ท่องศัพท์" desc={`Flashcards ${VOCAB.length} คำ พร้อมเสียง`} emoji="🗂️" />
        <QuickLink href="/practice" title="ฝึก Part 5" desc={`${PART5.length} ข้อ สุ่มทีละ 10 ข้อ จับเวลา`} emoji="✏️" />
        <QuickLink href="/practice?part=3" title="ฝึกฟัง Part 2–4" desc="ถาม-ตอบ บทสนทนา และ talks" emoji="🎧" />
        <QuickLink href="/scores" title="บันทึกคะแนน" desc="ดูพัฒนาการจาก Mock Test" emoji="📈" />
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-white/15 px-4 py-3 text-center backdrop-blur">
      <p className="text-xs text-indigo-100">{label}</p>
      <p className="text-xl font-bold tabular-nums">{value}</p>
    </div>
  );
}

function Meter(props: { label: string; detail: string; value: number; color?: string; href: string }) {
  return (
    <Link href={props.href} className="block">
      <div className="mb-1 flex justify-between text-sm">
        <span className="font-medium text-slate-700">{props.label}</span>
        <span className="text-slate-500">{props.detail}</span>
      </div>
      <ProgressBar value={props.value} color={props.color} />
    </Link>
  );
}

function QuickLink({ href, title, desc, emoji }: { href: string; title: string; desc: string; emoji: string }) {
  return (
    <Link href={href} className="card block transition hover:-translate-y-0.5 hover:border-indigo-300">
      <p className="text-2xl">{emoji}</p>
      <p className="mt-2 font-semibold text-slate-900">{title}</p>
      <p className="text-sm text-slate-500">{desc}</p>
    </Link>
  );
}

function SettingsForm({ settings, onSave }: { settings: Settings; onSave: (s: Settings) => void }) {
  const [form, setForm] = useState(settings);
  return (
    <section className="card">
      <h2 className="font-bold">ตั้งค่า</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <label className="grid gap-1 text-sm">
          <span className="text-slate-600">วันเริ่มแผน (Day 1)</span>
          <input type="date" className="input" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
        </label>
        <label className="grid gap-1 text-sm">
          <span className="text-slate-600">วันสอบ</span>
          <input type="date" className="input" value={form.examDate} onChange={(e) => setForm({ ...form, examDate: e.target.value })} />
        </label>
        <label className="grid gap-1 text-sm">
          <span className="text-slate-600">คะแนนเป้าหมาย</span>
          <input
            type="number"
            min={10}
            max={990}
            step={5}
            className="input"
            value={form.targetScore}
            onChange={(e) => setForm({ ...form, targetScore: Number(e.target.value) })}
          />
        </label>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          className="btn-primary"
          disabled={!form.startDate || !form.examDate}
          onClick={() => onSave({ ...form, targetScore: Math.min(990, Math.max(10, form.targetScore || 750)) })}
        >
          บันทึก
        </button>
        <button
          className="btn-ghost"
          disabled={!form.examDate}
          onClick={() => setForm({ ...form, startDate: addDays(form.examDate, -(PLAN_DAYS - 1)) })}
          title="ตั้งวันเริ่มให้ Day 56 ตรงกับวันสอบพอดี"
        >
          ให้แผนจบตรงวันสอบ
        </button>
      </div>
      <p className="mt-3 text-xs text-slate-500">
        แผนมี {PLAN_DAYS} วัน (8 สัปดาห์) · กด &quot;ให้แผนจบตรงวันสอบ&quot; เพื่อคำนวณวันเริ่มย้อนจากวันสอบอัตโนมัติ
      </p>
    </section>
  );
}
