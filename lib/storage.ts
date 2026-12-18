"use client";

import { useCallback, useEffect, useState } from "react";
import { addDays, todayISO } from "./date";
import { useSyncSettled } from "./sync-state";

export const KEYS = {
  settings: "toeic.settings",
  plan: "toeic.plan",
  vocab: "toeic.vocab",
  stats: "toeic.stats",
  wrong: "toeic.wrong",
  scores: "toeic.scores",
  activity: "toeic.activity",
  vocabCount: "toeic.vocab6",
  lessons: "toeic.lessons",
} as const;

/** A word counts as learned after this many successful recalls. */
export const MASTERY = 6;

export interface Settings {
  startDate: string;
  examDate: string;
  targetScore: number;
}

export type VocabStatus = "known" | "learning";
export type Stats = Record<string, { answered: number; correct: number }>;
export interface Score {
  id: string;
  date: string;
  listening: number;
  reading: number;
  note?: string;
}

export const EVENT = "toeic-storage";

const writeListeners = new Set<(key: string) => void>();
/** Called after every successful writeLS; lib/sync.ts uses it to push changes. */
export function onLocalWrite(fn: (key: string) => void): () => void {
  writeListeners.add(fn);
  return () => void writeListeners.delete(fn);
}

export function readLS<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function writeLS<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent(EVENT, { detail: key }));
    writeListeners.forEach((fn) => fn(key));
  } catch {
    /* storage full or disabled */
  }
}

/** localStorage-backed state that stays in sync across components on the page. */
export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setValue(readLS(key, initial));
    setReady(true);
    const onChange = (e: Event) => {
      if ((e as CustomEvent).detail === key) setValue(readLS(key, initial));
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === key) setValue(readLS(key, initial));
    };
    window.addEventListener(EVENT, onChange);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(EVENT, onChange);
      window.removeEventListener("storage", onStorage);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const update = useCallback(
    (v: T | ((prev: T) => T)) => {
      const prev = readLS(key, initial);
      const next = typeof v === "function" ? (v as (p: T) => T)(prev) : v;
      setValue(next);
      writeLS(key, next);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key],
  );

  return [value, update, ready] as const;
}

export const PLAN_DAYS = 56;

export function defaultSettings(): Settings {
  const start = todayISO();
  return { startDate: start, examDate: addDays(start, PLAN_DAYS - 1), targetScore: 750 };
}

/**
 * Settings are created on the client the first time, so "today" is the visitor's today.
 * Wait for the first sync so a new device pulls the saved settings instead of overwriting them.
 */
export function useSettings() {
  const [settings, setSettings, ready] = useLocalStorage<Settings | null>(KEYS.settings, null);
  const synced = useSyncSettled();
  useEffect(() => {
    if (ready && synced && !settings) setSettings(defaultSettings());
  }, [ready, synced, settings, setSettings]);
  return [settings, setSettings as (s: Settings) => void] as const;
}

/** Recall count per word (0..MASTERY). Migrates the old known/learning flags once. */
export function useVocabProgress() {
  const [counts, setCounts, ready] = useLocalStorage<Record<string, number>>(KEYS.vocabCount, {});
  useEffect(() => {
    if (!ready || localStorage.getItem(KEYS.vocabCount) !== null) return;
    const old = readLS<Record<string, string>>(KEYS.vocab, {});
    const migrated: Record<string, number> = {};
    for (const [w, st] of Object.entries(old)) if (st === "known") migrated[w] = 1;
    if (Object.keys(migrated).length) setCounts(migrated);
  }, [ready, setCounts]);
  return [counts, setCounts, ready] as const;
}

export function logActivity(): void {
  const today = todayISO();
  const days = readLS<string[]>(KEYS.activity, []);
  if (!days.includes(today)) writeLS(KEYS.activity, [...days, today].slice(-400));
}

/** Consecutive study days ending today (or yesterday, if today isn't logged yet). */
export function computeStreak(days: string[]): number {
  const set = new Set(days);
  let cursor = todayISO();
  if (!set.has(cursor)) cursor = addDays(cursor, -1);
  let streak = 0;
  while (set.has(cursor)) {
    streak++;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

export function recordAnswer(id: string, part: number, correct: boolean): void {
  const stats = readLS<Stats>(KEYS.stats, {});
  const p = stats[part] ?? { answered: 0, correct: 0 };
  writeLS(KEYS.stats, {
    ...stats,
    [part]: { answered: p.answered + 1, correct: p.correct + (correct ? 1 : 0) },
  });
  const wrong = readLS<string[]>(KEYS.wrong, []);
  const next = correct ? wrong.filter((w) => w !== id) : wrong.includes(id) ? wrong : [...wrong, id];
  writeLS(KEYS.wrong, next);
  logActivity();
}

