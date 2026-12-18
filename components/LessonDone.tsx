"use client";

import { KEYS, logActivity, useLocalStorage } from "@/lib/storage";

export default function LessonDone({ slug }: { slug: string }) {
  const [done, setDone] = useLocalStorage<Record<string, boolean>>(KEYS.lessons, {});
  const isDone = !!done[slug];
  return (
    <button
      onClick={() => {
        if (!isDone) logActivity();
        setDone((p) => ({ ...p, [slug]: !isDone }));
      }}
      className={isDone ? "btn border border-emerald-300 bg-emerald-50 text-emerald-700" : "btn-primary"}
    >
      {isDone ? "✓ เรียนบทนี้แล้ว (กดเพื่อยกเลิก)" : "ทำเครื่องหมายว่าเรียนจบแล้ว"}
    </button>
  );
}
