import { mix } from "../mix";
import { GRAMMAR_A } from "./grammar-a";
import { GRAMMAR_B } from "./grammar-b";
import { SKILLS } from "./skills";
import type { Lesson } from "./types";

export type { Block, Lesson } from "./types";

export const LESSONS: Lesson[] = [...GRAMMAR_A, ...GRAMMAR_B, ...SKILLS];

export const GROUPS = [
  { id: "grammar", label: "ไวยากรณ์สำหรับ Part 5–6", desc: "เรียนทีละหัวข้อ แล้วทำแบบฝึกหัดท้ายบททันที" },
  { id: "listening", label: "ทักษะการฟัง Part 1–4", desc: "เทคนิคและกับดักของแต่ละ Part" },
  { id: "reading", label: "ทักษะการอ่าน Part 6–7", desc: "ขั้นตอนการอ่านและจัดการเวลา" },
] as const;

export const lessonBySlug = (slug: string) => LESSONS.find((l) => l.slug === slug);
export const lessonsForWeek = (week: number) => LESSONS.filter((l) => l.week === week);

export interface LessonQuestion {
  id: string;
  part: 1 | 2 | 5;
  prompt: string;
  scene?: string;
  choices: string[];
  answer: number;
  explain: string;
  tag: string;
}

/** Exercises of a lesson as practice questions (answer positions shuffled deterministically). */
export function lessonQuestions(l: Lesson): LessonQuestion[] {
  if (!l.exercises) return [];
  const { part, items } = l.exercises;
  return items.map(([p, choices, answer, explain], i) => {
    const id = `ls-${l.slug}-${i + 1}`;
    const m = mix(id, choices, answer);
    return part === 1
      ? { id, part, prompt: "เลือกประโยคที่บรรยายภาพได้ถูกต้องที่สุด", scene: p, tag: l.title, explain, ...m }
      : { id, part, prompt: p, tag: l.title, explain, ...m };
  });
}

export const LESSON_QUESTIONS: LessonQuestion[] = LESSONS.flatMap(lessonQuestions);
