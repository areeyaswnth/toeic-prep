/**
 * Pure merge rules shared by the browser (lib/sync.ts) and the server (app/api/progress).
 * Every synced localStorage key is stored as { v: value, t: last-write time in ms }.
 */

export const SYNC_KEYS = [
  "toeic.settings",
  "toeic.plan",
  "toeic.vocab6",
  "toeic.stats",
  "toeic.wrong",
  "toeic.scores",
  "toeic.activity",
  "toeic.lessons",
] as const;

export interface SyncEntry {
  v: unknown;
  t: number;
}
export type SyncMap = Record<string, SyncEntry>;

const ACTIVITY = "toeic.activity";

export function isSyncKey(key: string): boolean {
  return (SYNC_KEYS as readonly string[]).includes(key);
}

const isObj = (x: unknown): x is Record<string, unknown> => !!x && typeof x === "object" && !Array.isArray(x);
const strs = (x: unknown): string[] => (Array.isArray(x) ? x.filter((s): s is string => typeof s === "string") : []);

function unionDays(a: unknown, b: unknown): string[] {
  return [...new Set([...strs(a), ...strs(b)])].sort().slice(-400);
}

/**
 * Newest write wins, per key. `activity` (an append-only list of study days) is unioned
 * instead so a streak is never lost. On a tie the first argument wins.
 */
export function mergeEntry(key: string, a?: SyncEntry, b?: SyncEntry): SyncEntry | undefined {
  if (!a || !b) return a ?? b;
  if (key === ACTIVITY) return { v: unionDays(a.v, b.v), t: Math.max(a.t, b.t) };
  return b.t > a.t ? b : a;
}

export function sameEntry(a?: SyncEntry, b?: SyncEntry): boolean {
  return !!a && !!b && a.t === b.t && JSON.stringify(a.v) === JSON.stringify(b.v);
}

/**
 * One-time merge for a device whose local data predates syncing (no timestamp) when the
 * server already has data. Keeps as much progress from both sides as possible.
 */
export function adoptLegacy(key: string, local: unknown, remote: unknown): unknown {
  switch (key) {
    case "toeic.plan":
    case "toeic.lessons": {
      if (!isObj(local) || !isObj(remote)) return remote;
      const out: Record<string, unknown> = { ...remote };
      for (const [k, done] of Object.entries(local)) if (done) out[k] = true;
      return out;
    }
    case "toeic.vocab6": {
      if (!isObj(local) || !isObj(remote)) return remote;
      const out: Record<string, unknown> = { ...remote };
      for (const [w, n] of Object.entries(local)) {
        if (typeof n === "number" && (typeof out[w] !== "number" || n > (out[w] as number))) out[w] = n;
      }
      return out;
    }
    case "toeic.stats": {
      if (!isObj(local) || !isObj(remote)) return remote;
      const out: Record<string, unknown> = { ...remote };
      for (const [part, s] of Object.entries(local)) {
        const r = out[part];
        if (!isObj(r) || (isObj(s) && Number(s.answered) > Number(r.answered))) out[part] = s;
      }
      return out;
    }
    case "toeic.scores": {
      if (!Array.isArray(local) || !Array.isArray(remote)) return remote;
      const ids = new Set(remote.map((s) => (isObj(s) ? s.id : undefined)));
      return [...remote, ...local.filter((s) => isObj(s) && !ids.has(s.id))];
    }
    case "toeic.wrong":
    case ACTIVITY:
      return unionDays(local, remote);
    default:
      return remote;
  }
}
