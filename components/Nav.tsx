"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logout } from "@/app/login/actions";
import SyncStatus from "./SyncStatus";

const LINKS = [
  { href: "/", label: "หน้าหลัก" },
  { href: "/learn", label: "บทเรียน" },
  { href: "/plan", label: "แผน 8 สัปดาห์" },
  { href: "/vocab", label: "คำศัพท์" },
  { href: "/practice", label: "ฝึกทำข้อสอบ" },
  { href: "/tips", label: "เทคนิค" },
  { href: "/scores", label: "คะแนน" },
];

export default function Nav() {
  const path = usePathname();
  if (path === "/login") return null;
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center gap-4 px-4">
        <Link href="/" className="flex shrink-0 items-center gap-2 py-3 font-bold text-indigo-700">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-indigo-600 text-sm text-white">T</span>
          <span className="hidden sm:inline">TOEIC 60 Days</span>
        </Link>
        <nav className="no-scrollbar -mb-px flex gap-1 overflow-x-auto text-sm">
          {LINKS.map((l) => {
            const active = l.href === "/" ? path === "/" : path.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`shrink-0 border-b-2 px-3 py-4 transition ${
                  active
                    ? "border-indigo-600 font-semibold text-indigo-700"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
        <div className="ml-auto flex shrink-0 items-center gap-2">
          <SyncStatus />
          <form action={logout}>
            <button type="submit" className="px-2 py-4 text-sm text-slate-400 transition hover:text-slate-700">
              ออกจากระบบ
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
