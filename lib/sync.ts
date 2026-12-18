"use client";

import { EVENT, onLocalWrite } from "./storage";
import { markSettled, setStatus } from "./sync-state";
import { SYNC_KEYS, adoptLegacy, isSyncKey, mergeEntry, sameEntry, type SyncEntry, type SyncMap } from "./sync-shared";

const META_KEY = "toeic.sync.meta"; // per-key last-write time; local only, never synced
const PUSH_DELAY = 1500;
const SETTLE_TIMEOUT = 4000;

type Meta = Record<string, number>;

function readMeta(): Meta {
  try {
    return JSON.parse(localStorage.getItem(META_KEY) ?? "{}") as Meta;
  } catch {
    return {};
  }
}
const writeMeta = (m: Meta) => localStorage.setItem(META_KEY, JSON.stringify(m));

function readLocal(key: string, meta: Meta): SyncEntry | undefined {
  const raw = localStorage.getItem(key);
  if (raw === null) return undefined;
  try {
    return { v: JSON.parse(raw), t: meta[key] ?? 0 };
  } catch {
    return undefined;
  }
}

/** Merge what the server has into localStorage; returns the entries the server still needs. */
function reconcile(remote: SyncMap): SyncMap {
  const meta = readMeta();
  const push: SyncMap = {};
  const now = Date.now();

  for (const key of SYNC_KEYS) {
    const stored = readLocal(key, meta); // what localStorage holds right now
    const r = remote[key];
    let local = stored;
    // Data from before syncing existed has no timestamp: adopt it once instead of losing it.
    if (local && local.t === 0) local = { v: r ? adoptLegacy(key, local.v, r.v) : local.v, t: now };

    const merged = mergeEntry(key, local, r);
    if (!merged) continue;

    if (!stored || JSON.stringify(stored.v) !== JSON.stringify(merged.v)) {
      localStorage.setItem(key, JSON.stringify(merged.v));
      window.dispatchEvent(new CustomEvent(EVENT, { detail: key }));
    }
    meta[key] = merged.t;
    if (!sameEntry(merged, r)) push[key] = merged;
  }
  writeMeta(meta);
  return push;
}

/** null means sync is switched off (server not configured). */
async function request(method: "GET" | "PUT", entries?: SyncMap): Promise<SyncMap | null> {
  const res = await fetch("/api/progress", {
    method,
    headers: entries ? { "Content-Type": "application/json" } : undefined,
    body: entries ? JSON.stringify({ entries }) : undefined,
    cache: "no-store",
  });
  if (res.redirected || res.status === 401) {
    window.location.href = "/login"; // session expired
    throw new Error("unauthorized");
  }
  if (res.status === 503) {
    setStatus("off");
    return null;
  }
  if (!res.ok) throw new Error(`sync ${method} failed: ${res.status}`);
  return ((await res.json()) as { entries: SyncMap }).entries;
}

let running = false;
let queued = false;

export async function syncNow(): Promise<void> {
  if (running) {
    queued = true;
    return;
  }
  running = true;
  setStatus("syncing");
  try {
    const remote = await request("GET");
    if (!remote) return;
    const push = reconcile(remote);
    if (Object.keys(push).length) {
      const merged = await request("PUT", push);
      if (merged) reconcile(merged);
    }
    setStatus("ok");
  } catch {
    setStatus("error");
  } finally {
    running = false;
    markSettled();
    if (queued) {
      queued = false;
      void syncNow();
    }
  }
}

/** Start syncing: pull on load/focus, push shortly after any local change. Returns a cleanup. */
export function startSync(): () => void {
  let timer: ReturnType<typeof setTimeout> | undefined;

  const stopListening = onLocalWrite((key) => {
    if (!isSyncKey(key)) return;
    const meta = readMeta();
    meta[key] = Date.now();
    writeMeta(meta);
    clearTimeout(timer);
    timer = setTimeout(() => void syncNow(), PUSH_DELAY);
  });
  const onVisible = () => {
    if (document.visibilityState === "visible") void syncNow();
  };
  document.addEventListener("visibilitychange", onVisible);
  window.addEventListener("online", onVisible);

  const settleTimer = setTimeout(markSettled, SETTLE_TIMEOUT);
  void syncNow();

  return () => {
    stopListening();
    clearTimeout(timer);
    clearTimeout(settleTimer);
    document.removeEventListener("visibilitychange", onVisible);
    window.removeEventListener("online", onVisible);
  };
}
