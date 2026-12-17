"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Loading, PageTitle, ProgressBar } from "@/components/ui";
import { addDays, diffDays, formatThai, todayISO } from "@/lib/date";
import { lessonsForWeek } from "@/lib/lessons";
import { PLAN, tasksFor } from "@/lib/plan";
import { KEYS, logActivity, useLocalStorage, useSettings } from "@/lib/storage";

export default function PlanPage() {
  const [settings] = useSettings();
  const [done, setDone] = useLocalStorage<Record<string, boolean>>(KEYS.plan, {});
  const [open, setOpen] = useState<Set<number>>(new Set());

  const todayIdx = settings ? diffDays(settings.startDate, todayISO()) : -1;
  const currentWeek = Math.min(PLAN.length, Math.max(1, Math.floor(todayIdx / 7) + 1));

  useEffect(() => {
    if (settings) setOpen(new Set([currentWeek]));
  }, [settings?.startDate, currentWeek]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!settings) return <Loading />;

  const toggleWeek = (w: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(w)) next.delete(w);
      else next.add(w);
      return next;
    });

  const toggleTask = (id: string) => {
    if (!done[id]) logActivity();
    setDone((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div>
      <PageTitle
        title="แผนเตรียมสอบ 8 สัปดาห์"
        subtitle={`${formatThai(settings.startDate, true)} – ${formatThai(addDays(settings.startDate, 55), true)} · วันละ 1–2 ชั่วโมง`}
      />

      <div className="space-y-4">
        {PLAN.map((week) => {
          const ids = week.days.flatMap((_, d) => tasksFor(week, d).map((t) => t.id));
          const finished = ids.filter((id) => done[id]).length;
          const isOpen = open.has(week.week);
          const isCurrent = week.week === currentWeek && todayIdx >= 0 && todayIdx < 56;
          return (
            <section key={week.week} className={`card p-0 ${isCurrent ? "ring-2 ring-indigo-500" : ""}`}>
              <button onClick={() => toggleWeek(week.week)} className="flex w-full items-center gap-4 p-5 text-left">
                <span
                  className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl text-lg font-bold ${
                    finished === ids.length ? "bg-emerald-100 text-emerald-700" : "bg-indigo-50 text-indigo-700"
                  }`}
                >
                  {finished === ids.length ? "✓" : week.week}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-bold text-slate-900">
                      สัปดาห์ {week.week}: {week.title}
                    </h2>
                    {isCurrent && <span className="rounded-full bg-indigo-600 px-2 py-0.5 text-xs text-white">สัปดาห์นี้</span>}
                  </div>
                  <p className="truncate text-sm text-slate-500">{week.goal}</p>
                  <div className="mt-2 flex items-center gap-3">
                    <ProgressBar value={(finished / ids.length) * 100} color={finished === ids.length ? "bg-emerald-500" : "bg-indigo-600"} />
                    <span className="shrink-0 text-xs text-slate-500 tabular-nums">
                      {finished}/{ids.length}
                    </span>
                  </div>
                </div>
                <span className={`text-slate-400 transition ${isOpen ? "rotate-180" : ""}`}>▾</span>
              </button>

              {isOpen && lessonsForWeek(week.week).length > 0 && (
                <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 px-5 pt-4 text-sm">
                  <span className="text-slate-500">📘 บทเรียนสัปดาห์นี้:</span>
                  {lessonsForWeek(week.week).map((l) => (
                    <Link key={l.slug} href={`/learn/${l.slug}`} className="chip border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100">
                      {l.en}
                    </Link>
                  ))}
                </div>
              )}

              {isOpen && (
                <div className="grid gap-3 border-t border-slate-100 p-5 sm:grid-cols-2">
                  {week.days.map((_, d) => {
                    const idx = (week.week - 1) * 7 + d;
                    const isToday = idx === todayIdx;
                    return (
                      <div
                        key={d}
                        className={`rounded-xl border p-4 ${isToday ? "border-indigo-400 bg-indigo-50/50" : "border-slate-200"}`}
                      >
                        <p className="mb-2 flex items-center justify-between text-sm">
                          <span className="font-semibold text-slate-800">
                            Day {idx + 1}
                            {isToday && <span className="ml-2 text-indigo-600">· วันนี้</span>}
                          </span>
                          <span className="text-slate-400">{formatThai(addDays(settings.startDate, idx))}</span>
                        </p>
                        <ul className="space-y-1.5">
                          {tasksFor(week, d).map((t) => (
                            <li key={t.id}>
                              <label className="flex cursor-pointer items-start gap-2 text-sm">
                                <input
                                  type="checkbox"
                                  checked={!!done[t.id]}
                                  onChange={() => toggleTask(t.id)}
                                  className="mt-0.5 h-4 w-4 shrink-0 accent-indigo-600"
                                />
                                <span className={done[t.id] ? "text-slate-400 line-through" : "text-slate-700"}>{t.text}</span>
                              </label>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}
      </div>

      <section className="card mt-6 text-sm text-slate-600">
        <h2 className="mb-2 font-semibold text-slate-900">แหล่งข้อสอบเต็มชุดสำหรับ Mock Test</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>ข้อสอบตัวอย่างฟรีบนเว็บไซต์ทางการของ ETS / ศูนย์สอบ TOEIC ในประเทศไทย</li>
          <li>หนังสือ ETS TOEIC Official Test Preparation (มีไฟล์เสียงครบทุก Part)</li>
          <li>ทำ Mock ให้ครบ 4 ครั้ง: Day 1, Day 27, Day 48, Day 52 แล้วบันทึกในหน้า &quot;คะแนน&quot;</li>
        </ul>
      </section>
    </div>
  );
}
