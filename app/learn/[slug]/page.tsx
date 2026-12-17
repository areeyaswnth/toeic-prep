import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import LessonDone from "@/components/LessonDone";
import LessonPractice from "@/components/LessonPractice";
import { rich } from "@/components/RichText";
import { type Block, LESSONS, lessonBySlug, lessonQuestions } from "@/lib/lessons";

export const dynamicParams = false;

export function generateStaticParams() {
  return LESSONS.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const lesson = lessonBySlug(slug);
  return { title: lesson ? `${lesson.title} · TOEIC 60 Days` : "บทเรียน" };
}

function BlockView({ b }: { b: Block }) {
  switch (b.type) {
    case "h":
      return <h2 className="mt-8 mb-3 text-lg font-bold text-slate-900">{b.text}</h2>;
    case "p":
      return <p className="leading-relaxed whitespace-pre-line text-slate-700">{rich(b.text)}</p>;
    case "list":
      return (
        <ul className="list-disc space-y-1.5 pl-5 leading-relaxed text-slate-700">
          {b.items.map((it, i) => (
            <li key={i}>{rich(it)}</li>
          ))}
        </ul>
      );
    case "table":
      return (
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full min-w-120 text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                {b.head.map((h) => (
                  <th key={h} className="px-3 py-2 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r, i) => (
                <tr key={i} className="border-t border-slate-100 align-top">
                  {r.map((c, j) => (
                    <td key={j} className={`px-3 py-2 leading-relaxed ${j === 0 ? "font-medium text-slate-900" : "text-slate-700"}`}>
                      {rich(c)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "tip":
      return (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm leading-relaxed text-emerald-900">
          <span className="font-semibold">💡 เคล็ดลับ · </span>
          {rich(b.text)}
        </div>
      );
    case "trap":
      return (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-900">
          <span className="font-semibold">⚠️ ระวัง · </span>
          {rich(b.text)}
        </div>
      );
  }
}

export default async function LessonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const lesson = lessonBySlug(slug);
  if (!lesson) notFound();

  const idx = LESSONS.findIndex((l) => l.slug === slug);
  const prev = LESSONS[idx - 1];
  const next = LESSONS[idx + 1];
  const questions = lessonQuestions(lesson);

  return (
    <article className="mx-auto max-w-3xl">
      <Link href="/learn" className="text-sm text-indigo-600 hover:underline">
        ← บทเรียนทั้งหมด
      </Link>
      <p className="mt-4 text-sm font-medium text-indigo-600">
        บทที่ {idx + 1}/{LESSONS.length} · {lesson.en} · แนะนำเรียนสัปดาห์ที่ {lesson.week}
      </p>
      <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">{lesson.title}</h1>
      <p className="mt-2 text-slate-500">{lesson.summary}</p>

      <div className="mt-6 space-y-4">
        {lesson.blocks.map((b, i) => (
          <BlockView key={i} b={b} />
        ))}
      </div>

      {questions.length > 0 && <LessonPractice questions={questions} />}

      {lesson.practice && (
        <Link href={lesson.practice.href} className="btn-ghost mt-6">
          {lesson.practice.label} →
        </Link>
      )}

      <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-6">
        <LessonDone slug={lesson.slug} />
      </div>

      <nav className="mt-6 grid gap-3 sm:grid-cols-2">
        {prev ? (
          <Link href={`/learn/${prev.slug}`} className="card block hover:border-indigo-300">
            <p className="text-xs text-slate-500">← บทก่อนหน้า</p>
            <p className="font-medium text-slate-900">{prev.title}</p>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/learn/${next.slug}`} className="card block text-right hover:border-indigo-300">
            <p className="text-xs text-slate-500">บทถัดไป →</p>
            <p className="font-medium text-slate-900">{next.title}</p>
          </Link>
        )}
      </nav>
    </article>
  );
}
