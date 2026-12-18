"use client";

import Link from "next/link";
import { PageTitle, ProgressBar } from "@/components/ui";
import { GROUPS, LESSONS, lessonQuestions } from "@/lib/lessons";
import { KEYS, useLocalStorage } from "@/lib/storage";

export default function LearnPage() {
  const [done] = useLocalStorage<Record<string, boolean>>(KEYS.lessons, {});
  const finished = LESSONS.filter((l) => done[l.slug]).length;

  return (
    <div>
      <PageTitle title="บทเรียน" subtitle={`${LESSONS.length} บท · อธิบายเป็นภาษาไทย มีตารางสรุป กับดัก และแบบฝึกหัดท้ายบท`} />

      <div className="card mb-8 flex items-center gap-4">
        <div className="flex-1">
          <p className="mb-1 text-sm font-medium text-slate-700">ความคืบหน้า</p>
          <ProgressBar value={(finished / LESSONS.length) * 100} color="bg-emerald-500" />
        </div>
        <span className="text-sm text-slate-500 tabular-nums">
          {finished}/{LESSONS.length} บท
        </span>
      </div>

      <div className="space-y-10">
        {GROUPS.map((g) => (
          <section key={g.id}>
            <h2 className="text-lg font-bold text-slate-900">{g.label}</h2>
            <p className="mb-4 text-sm text-slate-500">{g.desc}</p>
            <div className="grid gap-4 sm:grid-cols-2">
              {LESSONS.filter((l) => l.group === g.id).map((l) => {
                const n = lessonQuestions(l).length;
                return (
                  <Link key={l.slug} href={`/learn/${l.slug}`} className="card block transition hover:-translate-y-0.5 hover:border-indigo-300">
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-xs font-semibold text-indigo-600">{l.en}</p>
                      {done[l.slug] && <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs text-emerald-700">เรียนแล้ว ✓</span>}
                    </div>
                    <p className="mt-1 font-semibold text-slate-900">{l.title}</p>
                    <p className="mt-1 text-sm text-slate-500">{l.summary}</p>
                    <p className="mt-3 text-xs text-slate-400">
                      แนะนำสัปดาห์ที่ {l.week}
                      {n > 0 && ` · แบบฝึกหัด ${n} ข้อ`}
                    </p>
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
