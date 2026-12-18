/**
 * Single-user login gate. Credentials live in environment variables:
 *   AUTH_USERNAME, AUTH_PASSWORD, AUTH_SECRET (>= 16 chars, signs the session cookie)
 * If any of them is missing the gate fails closed: nobody can log in.
 *
 * Uses only Web Crypto so it runs in both the proxy and server actions.
 */

export const SESSION_COOKIE = "toeic_session";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 30; // 30 days, in seconds

export interface AuthConfig {
  username: string;
  password: string;
  /** HMAC key. Includes the password so changing it signs everyone out. */
  key: string;
}

export function getAuthConfig(): AuthConfig | null {
  const username = process.env.AUTH_USERNAME;
  const password = process.env.AUTH_PASSWORD;
  const secret = process.env.AUTH_SECRET;
  if (!username || !password || !secret || secret.length < 16) return null;
  return { username, password, key: `${secret}\n${password}` };
}

const enc = new TextEncoder();

async function hmacHex(message: string, key: string): Promise<string> {
  const k = await crypto.subtle.importKey("raw", enc.encode(key), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", k, enc.encode(message)));
  return Array.from(sig, (b) => b.toString(16).padStart(2, "0")).join("");
}

/** Constant-time compare of two equal-length strings. */
function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/** Compares secrets via their HMACs so length and content don't leak through timing. */
export async function safeEqual(a: string, b: string, key: string): Promise<boolean> {
  const [ha, hb] = await Promise.all([hmacHex(a, key), hmacHex(b, key)]);
  return constantTimeEqual(ha, hb);
}

export async function createSessionToken(cfg: AuthConfig): Promise<string> {
  const expires = String(Date.now() + SESSION_MAX_AGE * 1000);
  return `${expires}.${await hmacHex(expires, cfg.key)}`;
}

export async function verifySessionToken(token: string | undefined): Promise<boolean> {
  const cfg = getAuthConfig();
  if (!cfg || !token) return false;
  const [expires, sig] = token.split(".");
  if (!expires || !sig) return false;
  const exp = Number(expires);
  if (!Number.isFinite(exp) || exp < Date.now()) return false;
  return constantTimeEqual(sig, await hmacHex(expires, cfg.key));
}

/** Only allow same-site relative paths as a post-login redirect target. */
export function safeNext(next: string | null | undefined): string {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\") || next.startsWith("/login")) {
    return "/";
  }
  return next;
}
