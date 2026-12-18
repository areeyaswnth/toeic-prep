"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  SESSION_COOKIE,
  SESSION_MAX_AGE,
  createSessionToken,
  getAuthConfig,
  safeEqual,
  safeNext,
} from "@/lib/session";

export type LoginState = { error?: string } | undefined;

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const cfg = getAuthConfig();
  if (!cfg) {
    return { error: "ยังไม่ได้ตั้งค่า AUTH_USERNAME / AUTH_PASSWORD / AUTH_SECRET (อย่างน้อย 16 ตัวอักษร)" };
  }

  const username = String(formData.get("username") ?? "");
  const password = String(formData.get("password") ?? "");
  const [okUser, okPass] = await Promise.all([
    safeEqual(username, cfg.username, cfg.key),
    safeEqual(password, cfg.password, cfg.key),
  ]);

  if (!okUser || !okPass) {
    await new Promise((r) => setTimeout(r, 800)); // slow down guessing
    return { error: "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง" };
  }

  (await cookies()).set(SESSION_COOKIE, await createSessionToken(cfg), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
  redirect(safeNext(String(formData.get("next") ?? "")));
}

export async function logout(): Promise<void> {
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/login");
}
