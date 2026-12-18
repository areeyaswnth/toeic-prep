"use client";

import { useEffect, useMemo, useState } from "react";
import { PageTitle, ProgressBar } from "@/components/ui";
import { speak } from "@/lib/speak";
import { logActivity, MASTERY, useVocabProgress } from "@/lib/storage";
import { CATEGORIES, type CategoryId, VOCAB, type Word } from "@/lib/vocab";

type Filter = "all" | "unknown" | "known";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Mix words already in progress (so they reach 6) with brand-new ones. */
function buildDeck(pool: Word[], size: number, n: (w: Word) => number): Word[] {
  if (size <= 0) return shuffle(pool);
  const started = shuffle(pool.filter((w) => n(w) > 0 && n(w) < MASTERY));
  const fresh = shuffle(pool.filter((w) => n(w) === 0));
  const done = shuffle(pool.filter((w) => n(w) >= MASTERY));
  const takeStarted = Math.min(started.length, Math.ceil(size * 0.6));
  let picked = [...started.slice(0, takeStarted), ...fresh.slice(0, size - takeStarted)];
  if (picked.length < size) picked = [...picked, ...started.slice(takeStarted), ...done].slice(0, size);
  return shuffle(picked);
}

export default function VocabPage() {
  const [counts, setCounts, ready] = useVocabProgress();
  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [filter, setFilter] = useState<Filter>("unknown");
  const [mode, setMode] = useState<"cards" | "list">("cards");
  const [deck, setDeck] = useState<Word[]>([]);
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [round, setRound] = useState(0);
  const [query, setQuery] = useState("");
  const [size, setSize] = useState<number>(20);
  const [flash, setFlash] = useState("");

  const n = (w: Word) => counts[w.word] ?? 0;
  const matches = (w: Word) =>
    (cat === "all" || w.cat === cat) && (filter === "all" || (filter === "known" ? n(w) >= MASTERY : n(w) < MASTERY));

  // Freeze the deck when filters change, so marking a card doesn't reshuffle mid-session.
  useEffect(() => {
    if (!ready) return;
    setDeck(buildDeck(VOCAB.filter(matches), size, n));
    setIdx(0);
    setFlipped(false);
    setFlash("");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, cat, filter, round, size]);

  const scoped = VOCAB.filter((w) => cat === "all" || w.cat === cat);
  const masteredInScope = scoped.filter((w) => n(w) >= MASTERY).length;
  const progress = scoped.reduce((t, w) => t + Math.min(MASTERY, n(w)), 0) / (scoped.length * MASTERY);
  const card = deck[idx];

  const mark = (know: boolean) => {
    if (!card) return;
    const cur = n(card);
    const next = know ? Math.min(MASTERY, cur + 1) : Math.max(0, cur - 2);
    setCounts((prev) => ({ ...prev, [card.word]: next }));
    logActivity();
    setFlash(
      know
        ? next >= MASTERY
          ? `🎉 “${card.word}” จำได้ครบ ${MASTERY} ครั้งแล้ว!`
          : `“${card.word}” จำได้ ${next}/${MASTERY} ครั้ง`
        : `“${card.word}” ลดเหลือ ${next}/${MASTERY} ครั้ง จะวนกลับมาให้ทบทวนอีก`,
    );
    setFlipped(false);
    setIdx((i) => i + 1);
  };

  const listItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VOCAB.filter(matches).filter((w) => !q || w.word.toLowerCase().includes(q) || w.th.includes(q));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, cat, filter, counts]);

  return (
    <div>
      <PageTitle
        title="คำศัพท์ TOEIC"
        subtitle={`${VOCAB.length} คำที่ออกบ่อย แบ่ง ${CATEGORIES.length} หมวด · ต้องกด “จำได้” ให้ครบ ${MASTERY} ครั้งถึงนับว่าจำแล้ว`}
      />

      <div className="card mb-6 space-y-4">
        <div className="flex flex-wrap gap-2">
          <Chip active={cat === "all"} onClick={() => setCat("all")}>
            ทั้งหมด <span className="opacity-60">{VOCAB.length}</span>
          </Chip>
          {CATEGORIES.map((c) => (
            <Chip key={c.id} active={cat === c.id} onClick={() => setCat(c.id)}>
              {c.label} <span className="opacity-60">{VOCAB.filter((w) => w.cat === c.id).length}</span>
            </Chip>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Segmented
            value={filter}
            onChange={(v) => setFilter(v as Filter)}
            options={[
              ["unknown", `ยังไม่ครบ ${MASTERY}`],
              ["known", "จำครบแล้ว"],
              ["all", "ทั้งหมด"],
            ]}
          />
          {mode === "cards" && (
            <Segmented
              value={String(size)}
              onChange={(v) => setSize(Number(v))}
              options={[
                ["20", "ชุดละ 20"],
                ["50", "ชุดละ 50"],
                ["0", "ทั้งหมด"],
              ]}
            />
          )}
          <Segmented
            value={mode}
            onChange={(v) => setMode(v as "cards" | "list")}
            options={[
              ["cards", "Flashcards"],
              ["list", "รายการ"],
            ]}
          />
          <div className="ml-auto flex min-w-48 flex-1 items-center gap-3 sm:max-w-xs">
            <ProgressBar value={progress * 100} color="bg-emerald-500" />
            <span className="shrink-0 text-sm text-slate-500 tabular-nums">
              {masteredInScope}/{scoped.length}
            </span>
          </div>
        </div>
      </div>

      {mode === "cards" ? (
        card ? (
          <div className="mx-auto max-w-xl">
            <p className="mb-2 text-center text-sm text-slate-500 tabular-nums">
              {idx + 1} / {deck.length}
            </p>
            <div
              role="button"
              tabIndex={0}
              onClick={() => setFlipped((f) => !f)}
              onKeyDown={(e) => (e.key === " " || e.key === "Enter") && (e.preventDefault(), setFlipped((f) => !f))}
              className="card relative flex min-h-72 cursor-pointer flex-col items-center justify-center gap-3 text-center select-none"
            >
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  speak(flipped ? card.ex : card.word, 0.9);
                }}
                className="absolute top-4 right-4 rounded-full p-2 text-xl hover:bg-slate-100"
                aria-label="ฟังเสียง"
              >
                🔊
              </button>
              <span className="text-xs tracking-wide text-slate-400 uppercase">
                {CATEGORIES.find((c) => c.id === card.cat)?.label}
              </span>
              <p className="text-4xl font-bold text-slate-900">{card.word}</p>
              <p className="text-slate-500 italic">{card.pos}</p>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Dots n={n(card)} />
                <span className="tabular-nums">
                  {n(card)}/{MASTERY}
                </span>
              </div>
              {flipped ? (
                <div className="mt-2 space-y-3">
                  <p className="text-2xl font-semibold text-indigo-700">{card.th}</p>
                  <p className="text-slate-600">&ldquo;{card.ex}&rdquo;</p>
                </div>
              ) : (
                <p className="mt-2 text-sm text-slate-400">แตะเพื่อดูความหมาย</p>
              )}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <button onClick={() => mark(false)} className="btn border border-amber-300 bg-amber-50 py-3 text-amber-800 hover:bg-amber-100">
                🔁 ยังไม่แม่น (−2)
              </button>
              <button onClick={() => mark(true)} className="btn bg-emerald-600 py-3 text-white hover:bg-emerald-700">
                ✅ จำได้ (+1)
              </button>
            </div>
            {flash && <p className="mt-3 text-center text-sm text-slate-500">{flash}</p>}
          </div>
        ) : (
          <div className="card mx-auto max-w-xl text-center">
            <p className="text-4xl">🎉</p>
            <p className="mt-2 font-semibold">{deck.length ? `ทบทวนครบ ${deck.length} คำแล้ว` : "ไม่มีคำในตัวกรองนี้"}</p>
            {flash && <p className="mt-1 text-sm text-slate-500">{flash}</p>}
            <p className="mt-1 text-sm text-slate-500">
              {filter === "unknown" && !deck.length
                ? `จำได้ครบ ${MASTERY} ครั้งทุกคำในหมวดนี้แล้ว ลองเลือกหมวดอื่นดู`
                : "กดเริ่มชุดใหม่เพื่อสุ่มคำชุดถัดไป คำที่ยังไม่ครบจะวนกลับมาจนกว่าจะจำได้ครบ"}
            </p>
            <button onClick={() => setRound((r) => r + 1)} className="btn-primary mt-4">
              เริ่มชุดใหม่
            </button>
          </div>
        )
      ) : (
        <div className="card p-0">
          <div className="border-b border-slate-100 p-4">
            <input className="input w-full" placeholder="ค้นหาคำศัพท์หรือความหมาย…" value={query} onChange={(e) => setQuery(e.target.value)} />
            <p className="mt-2 text-xs text-slate-500">พบ {listItems.length} คำ</p>
          </div>
          <ul className="divide-y divide-slate-100">
            {listItems.slice(0, 300).map((w) => (
              <li key={w.word} className="flex items-start gap-3 p-4">
                <button onClick={() => speak(w.word, 0.9)} className="rounded-full p-1 hover:bg-slate-100" aria-label={`ฟังเสียง ${w.word}`}>
                  🔊
                </button>
                <div className="min-w-0 flex-1">
                  <p>
                    <span className="font-semibold text-slate-900">{w.word}</span>{" "}
                    <span className="text-sm text-slate-400 italic">{w.pos}</span>{" "}
                    <span className="text-indigo-700">{w.th}</span>
                  </p>
                  <p className="text-sm text-slate-500">{w.ex}</p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1.5">
                  <Dots n={n(w)} />
                  <button
                    onClick={() => setCounts((p) => ({ ...p, [w.word]: n(w) >= MASTERY ? 0 : MASTERY }))}
                    className={`chip text-xs ${
                      n(w) >= MASTERY ? "border-emerald-300 bg-emerald-50 text-emerald-700" : "border-slate-200 text-slate-500"
                    }`}
                  >
                    {n(w) >= MASTERY ? "จำครบแล้ว ✓" : "ข้าม: จำได้แล้ว"}
                  </button>
                </div>
              </li>
            ))}
            {!listItems.length && <li className="p-8 text-center text-slate-400">ไม่พบคำศัพท์</li>}
            {listItems.length > 300 && <li className="p-4 text-center text-sm text-slate-400">แสดง 300 คำแรก ใช้ช่องค้นหาหรือเลือกหมวดเพื่อดูที่เหลือ</li>}
          </ul>
        </div>
      )}
    </div>
  );
}

function Dots({ n }: { n: number }) {
  return (
    <span className="inline-flex gap-1" aria-label={`จำได้ ${n} จาก ${MASTERY} ครั้ง`}>
      {Array.from({ length: MASTERY }, (_, i) => (
        <span key={i} className={`h-2 w-2 rounded-full ${i < n ? "bg-emerald-500" : "bg-slate-200"}`} />
      ))}
    </span>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`chip ${active ? "border-indigo-600 bg-indigo-600 text-white" : "border-slate-200 text-slate-600 hover:border-slate-300"}`}
    >
      {children}
    </button>
  );
}

function Segmented({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: [string, string][] }) {
  return (
    <div className="inline-flex rounded-xl bg-slate-100 p-1 text-sm">
      {options.map(([v, label]) => (
        <button
          key={v}
          onClick={() => onChange(v)}
          className={`rounded-lg px-3 py-1.5 transition ${value === v ? "bg-white font-medium text-slate-900 shadow-sm" : "text-slate-500"}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
