"use client";

import { useState } from "react";
import { Loading, PageTitle } from "@/components/ui";
import { formatThai, todayISO } from "@/lib/date";
import { KEYS, logActivity, type Score, useLocalStorage, useSettings } from "@/lib/storage";
import { bandFor } from "@/lib/tips";

const roundTo5 = (n: number) => Math.min(495, Math.max(5, Math.round(n / 5) * 5));

export default function ScoresPage() {
  const [settings] = useSettings();
  const [scores, setScores, ready] = useLocalStorage<Score[]>(KEYS.scores, []);
  const [form, setForm] = useState({ date: "", listening: "", reading: "", note: "" });

  if (!settings || !ready) return <Loading />;

  const sorted = [...scores].sort((a, b) => a.date.localeCompare(b.date));
  const date = form.date || todayISO();
  const valid = form.listening !== "" && form.reading !== "";

  const add = () => {
    if (!valid) return;
    const entry: Score = {
      id: crypto.randomUUID(),
      date,
      listening: roundTo5(Number(form.listening)),
      reading: roundTo5(Number(form.reading)),
      note: form.note.trim() || undefined,
    };
    setScores((prev) => [...prev, entry]);
    logActivity();
    setForm({ date: "", listening: "", reading: "", note: "" });
  };

  const remove = (id: string) => {
    if (confirm("ลบคะแนนนี้?")) setScores((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <div className="space-y-6">
      <PageTitle title="บันทึกคะแนน" subtitle="บันทึกผล Mock Test ทุกครั้ง เพื่อดูพัฒนาการเทียบกับเป้าหมาย" />

      <section className="card">
        <h2 className="font-bold">เพิ่มคะแนน</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-5">
          <label className="grid gap-1 text-sm">
            <span className="text-slate-600">วันที่</span>
            <input type="date" className="input" value={date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
          </label>
          <label className="grid gap-1 text-sm">
            <span className="text-slate-600">Listening (5–495)</span>
            <input type="number" min={5} max={495} step={5} className="input" value={form.listening} onChange={(e) => setForm({ ...form, listening: e.target.value })} />
          </label>
          <label className="grid gap-1 text-sm">
            <span className="text-slate-600">Reading (5–495)</span>
            <input type="number" min={5} max={495} step={5} className="input" value={form.reading} onChange={(e) => setForm({ ...form, reading: e.target.value })} />
          </label>
          <label className="grid gap-1 text-sm sm:col-span-2">
            <span className="text-slate-600">หมายเหตุ (เช่น ชื่อชุดข้อสอบ)</span>
            <input className="input" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} placeholder="ETS Test 1" />
          </label>
        </div>
        <button onClick={add} disabled={!valid} className="btn-primary mt-4">
          บันทึก
        </button>
      </section>

      <section className="card">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-bold">คะแนนรวม</h2>
          <span className="text-sm text-slate-500">เส้นประ = เป้าหมาย {settings.targetScore}</span>
        </div>
        {sorted.length ? (
          <ScoreChart scores={sorted} target={settings.targetScore} />
        ) : (
          <p className="py-10 text-center text-slate-400">ยังไม่มีคะแนน เริ่มจาก Mock Test ครั้งแรก (Day 1)</p>
        )}
      </section>

      {sorted.length > 0 && (
        <section className="card overflow-x-auto p-0">
          <table className="w-full text-left text-sm">
            <thead className="text-slate-500">
              <tr className="border-b border-slate-200">
                <th className="px-5 py-3 font-medium">วันที่</th>
                <th className="px-3 py-3 text-right font-medium">Listening</th>
                <th className="px-3 py-3 text-right font-medium">Reading</th>
                <th className="px-3 py-3 text-right font-medium">รวม</th>
                <th className="px-3 py-3 font-medium">ระดับ</th>
                <th className="px-3 py-3 font-medium">หมายเหตุ</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody>
              {[...sorted].reverse().map((s) => {
                const total = s.listening + s.reading;
                return (
                  <tr key={s.id} className="border-b border-slate-100 last:border-0">
                    <td className="px-5 py-3">{formatThai(s.date, true)}</td>
                    <td className="px-3 py-3 text-right tabular-nums">{s.listening}</td>
                    <td className="px-3 py-3 text-right tabular-nums">{s.reading}</td>
                    <td className="px-3 py-3 text-right font-semibold tabular-nums">{total}</td>
                    <td className="px-3 py-3">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full" style={{ background: bandFor(total).dot }} />
                        {bandFor(total).label}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-slate-500">{s.note}</td>
                    <td className="px-5 py-3 text-right">
                      <button onClick={() => remove(s.id)} className="text-slate-400 hover:text-rose-600" aria-label="ลบ">
                        ✕
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
}

function ScoreChart({ scores, target }: { scores: Score[]; target: number }) {
  const [hover, setHover] = useState<number | null>(null);
  const W = 640;
  const H = 260;
  const pad = { l: 40, r: 16, t: 16, b: 32 };
  const totals = scores.map((s) => s.listening + s.reading);
  const lo = Math.max(0, Math.floor((Math.min(...totals, target) - 60) / 100) * 100);
  const hi = Math.min(1000, Math.ceil((Math.max(...totals, target) + 40) / 100) * 100);
  const x = (i: number) => (scores.length === 1 ? (pad.l + W - pad.r) / 2 : pad.l + (i * (W - pad.l - pad.r)) / (scores.length - 1));
  const y = (v: number) => pad.t + (1 - (v - lo) / (hi - lo)) * (H - pad.t - pad.b);
  const ticks: number[] = [];
  for (let v = lo; v <= hi; v += hi - lo > 400 ? 200 : 100) ticks.push(v);
  const path = totals.map((t, i) => `${i ? "L" : "M"}${x(i)},${y(t)}`).join(" ");
  const h = hover != null ? scores[hover] : null;

  return (
    <div className="relative mt-4">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="กราฟคะแนนรวมตามวันที่">
        {ticks.map((v) => (
          <g key={v}>
            <line x1={pad.l} x2={W - pad.r} y1={y(v)} y2={y(v)} stroke="#e2e8f0" strokeWidth={1} />
            <text x={pad.l - 8} y={y(v) + 4} textAnchor="end" fontSize={11} fill="#64748b">
              {v}
            </text>
          </g>
        ))}
        <line x1={pad.l} x2={W - pad.r} y1={y(target)} y2={y(target)} stroke="#64748b" strokeWidth={1.5} strokeDasharray="5 5" />
        {hover != null && <line x1={x(hover)} x2={x(hover)} y1={pad.t} y2={H - pad.b} stroke="#cbd5e1" strokeWidth={1} />}
        <path d={path} fill="none" stroke="#2a78d6" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
        {scores.map((s, i) => (
          <g key={s.id}>
            <circle cx={x(i)} cy={y(totals[i])} r={hover === i ? 6 : 4.5} fill="#2a78d6" stroke="#fff" strokeWidth={2} />
            <text x={x(i)} y={H - 10} textAnchor="middle" fontSize={11} fill="#64748b">
              {formatThai(s.date)}
            </text>
            <rect
              x={x(i) - 24}
              y={pad.t}
              width={48}
              height={H - pad.t - pad.b}
              fill="transparent"
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              onTouchStart={() => setHover(i)}
            />
          </g>
        ))}
        {totals.length > 0 && (
          <text x={x(totals.length - 1)} y={y(totals.at(-1)!) - 12} textAnchor="middle" fontSize={12} fontWeight={600} fill="#0f172a">
            {totals.at(-1)}
          </text>
        )}
      </svg>
      {h && hover != null && (
        <div
          className="pointer-events-none absolute z-10 -translate-x-1/2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs shadow-lg"
          style={{ left: `${(x(hover) / W) * 100}%`, top: 0 }}
        >
          <p className="font-semibold text-slate-900">{formatThai(h.date, true)}</p>
          <p className="text-slate-600">รวม {h.listening + h.reading}</p>
          <p className="text-slate-500">
            L {h.listening} · R {h.reading}
          </p>
        </div>
      )}
    </div>
  );
}
