import type { NextRequest } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/session";
import { loadProgress, saveProgress, supabaseConfigured } from "@/lib/supabase";
import { SYNC_KEYS, mergeEntry, type SyncMap } from "@/lib/sync-shared";

const MAX_BODY = 1_000_000; // bytes of JSON text
const MAX_CLOCK_SKEW = 5 * 60 * 1000;
const noStore = { "Cache-Control": "no-store" };

/** Proxy already gates this route; check again here so the API never depends on it alone. */
async function guard(req: NextRequest): Promise<Response | null> {
  if (!(await verifySessionToken(req.cookies.get(SESSION_COOKIE)?.value))) {
    return Response.json({ error: "unauthorized" }, { status: 401, headers: noStore });
  }
  if (!supabaseConfigured()) {
    return Response.json({ error: "not_configured" }, { status: 503, headers: noStore });
  }
  return null;
}

/** Keep only known keys with a well-formed { v, t }; clamp t so a wrong clock can't win forever. */
function sanitize(input: unknown): SyncMap {
  const out: SyncMap = {};
  if (!input || typeof input !== "object") return out;
  const limit = Date.now() + MAX_CLOCK_SKEW;
  for (const key of SYNC_KEYS) {
    const e = (input as Record<string, unknown>)[key] as { v?: unknown; t?: unknown } | undefined;
    if (!e || typeof e !== "object" || !("v" in e) || typeof e.t !== "number" || !Number.isFinite(e.t)) continue;
    out[key] = { v: e.v, t: Math.min(Math.max(0, Math.floor(e.t)), limit) };
  }
  return out;
}

export async function GET(req: NextRequest) {
  const denied = await guard(req);
  if (denied) return denied;
  try {
    return Response.json({ entries: sanitize(await loadProgress()) }, { headers: noStore });
  } catch {
    return Response.json({ error: "upstream" }, { status: 502, headers: noStore });
  }
}

export async function PUT(req: NextRequest) {
  const denied = await guard(req);
  if (denied) return denied;

  const text = await req.text();
  if (text.length > MAX_BODY) return Response.json({ error: "too_large" }, { status: 413, headers: noStore });
  let body: { entries?: unknown };
  try {
    body = JSON.parse(text);
  } catch {
    return Response.json({ error: "bad_json" }, { status: 400, headers: noStore });
  }

  try {
    const stored = sanitize(await loadProgress());
    const merged: SyncMap = { ...stored };
    for (const [key, entry] of Object.entries(sanitize(body.entries))) {
      merged[key] = mergeEntry(key, stored[key], entry) ?? entry;
    }
    await saveProgress(merged);
    return Response.json({ entries: merged }, { headers: noStore });
  } catch {
    return Response.json({ error: "upstream" }, { status: 502, headers: noStore });
  }
}
