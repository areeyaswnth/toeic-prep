/**
 * Server-only access to Supabase as a plain data store (via its REST API, no SDK).
 * Never import this from a client component: it uses the secret key.
 *
 *   SUPABASE_URL         https://<project>.supabase.co
 *   SUPABASE_SECRET_KEY  the secret (or legacy service_role) key. Server env only.
 */
import type { SyncMap } from "./sync-shared";

const TABLE = "progress";
const ROW_ID = "main"; // single user, single row

function config(): { url: string; key: string } | null {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  return url && key ? { url: url.replace(/\/+$/, ""), key } : null;
}

export function supabaseConfigured(): boolean {
  return config() !== null;
}

function headers(key: string): Record<string, string> {
  const h: Record<string, string> = { apikey: key, "Content-Type": "application/json" };
  // Legacy service_role keys are JWTs and go in Authorization too; new sb_secret_ keys are apikey-only.
  if (key.startsWith("eyJ")) h.Authorization = `Bearer ${key}`;
  return h;
}

export async function loadProgress(): Promise<SyncMap> {
  const c = config();
  if (!c) throw new Error("supabase not configured");
  const res = await fetch(`${c.url}/rest/v1/${TABLE}?id=eq.${ROW_ID}&select=data`, {
    headers: headers(c.key),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`supabase read failed: ${res.status}`);
  const rows = (await res.json()) as { data?: SyncMap }[];
  return rows[0]?.data ?? {};
}

export async function saveProgress(data: SyncMap): Promise<void> {
  const c = config();
  if (!c) throw new Error("supabase not configured");
  const res = await fetch(`${c.url}/rest/v1/${TABLE}?on_conflict=id`, {
    method: "POST",
    headers: { ...headers(c.key), Prefer: "resolution=merge-duplicates,return=minimal" },
    body: JSON.stringify({ id: ROW_ID, data, updated_at: new Date().toISOString() }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`supabase write failed: ${res.status}`);
}
