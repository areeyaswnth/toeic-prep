import type { Metadata } from "next";
import { safeNext } from "@/lib/session";
import LoginForm from "./LoginForm";

export const metadata: Metadata = { title: "เข้าสู่ระบบ · TOEIC 60 Days", robots: { index: false } };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return (
    <div className="mx-auto mt-10 max-w-sm">
      <div className="card">
        <div className="flex items-center gap-2 font-bold text-indigo-700">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-indigo-600 text-sm text-white">T</span>
          TOEIC 60 Days
        </div>
        <h1 className="mt-4 text-lg font-semibold">เข้าสู่ระบบ</h1>
        <LoginForm next={safeNext(next)} />
      </div>
    </div>
  );
}
