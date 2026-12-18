import type { Metadata } from "next";
import { PageTitle } from "@/components/ui";
import { CERT_BANDS, FORMAT, TIPS } from "@/lib/tips";

export const metadata: Metadata = { title: "เทคนิคทำข้อสอบ TOEIC ทุก Part" };

export default function TipsPage() {
  return (
    <div>
      <PageTitle title="เทคนิคทำข้อสอบ" subtitle="รู้จักโครงสร้างข้อสอบ TOEIC Listening & Reading และกลยุทธ์ของแต่ละ Part" />

      <section id="overview" className="card mb-6 scroll-mt-20">
        <h2 className="text-lg font-bold">ภาพรวมข้อสอบ</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          <Fact label="จำนวนข้อ" value="200 ข้อ" />
          <Fact label="เวลา" value="ประมาณ 2 ชั่วโมง" sub="Listening 45 นาที · Reading 75 นาที" />
          <Fact label="คะแนน" value="10 – 990" sub="Listening 5–495 · Reading 5–495" />
        </div>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-slate-500">
              <tr className="border-b border-slate-200">
                <th className="py-2 pr-4 font-medium">Section</th>
                <th className="py-2 pr-4 font-medium">Part</th>
                <th className="py-2 pr-4 font-medium">รูปแบบ</th>
                <th className="py-2 text-right font-medium">ข้อ</th>
              </tr>
            </thead>
            <tbody>
              {FORMAT.map((f) => (
                <tr key={f.part} className="border-b border-slate-100">
                  <td className="py-2 pr-4 text-slate-500">{f.section}</td>
                  <td className="py-2 pr-4 font-medium">{f.part}</td>
                  <td className="py-2 pr-4">{f.name}</td>
                  <td className="py-2 text-right tabular-nums">{f.count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-5">
          <p className="text-sm font-medium text-slate-700">สีใบประกาศตามช่วงคะแนนรวม</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {CERT_BANDS.map((b) => (
              <span key={b.label} className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-3 py-1 text-sm">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: b.dot }} />
                {b.label} <span className="text-slate-400">{b.range}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      <nav className="mb-6 flex flex-wrap gap-2">
        {TIPS.map((t) => (
          <a key={t.id} href={`#${t.id}`} className="chip border-slate-200 bg-white text-slate-600 hover:border-indigo-300">
            {t.title.split(" · ")[0]}
          </a>
        ))}
      </nav>

      <div className="grid gap-4 md:grid-cols-2">
        {TIPS.map((t) => (
          <section key={t.id} id={t.id} className="card scroll-mt-20">
            <h2 className="text-lg font-bold text-slate-900">{t.title}</h2>
            <p className="mt-1 text-sm text-slate-500">{t.subtitle}</p>
            <ul className="mt-4 space-y-2.5">
              {t.tips.map((tip, i) => (
                <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-slate-700">
                  <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-indigo-50 text-xs font-semibold text-indigo-700">
                    {i + 1}
                  </span>
                  {tip}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

function Fact({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-xl bg-slate-50 p-4">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="text-xl font-bold text-slate-900">{value}</p>
      {sub && <p className="text-xs text-slate-500">{sub}</p>}
    </div>
  );
}
