import type { Metadata, Viewport } from "next";
import { Noto_Sans_Thai } from "next/font/google";
import Nav from "@/components/Nav";
import "./globals.css";

const thai = Noto_Sans_Thai({ subsets: ["thai", "latin"], variable: "--font-thai", display: "swap" });

export const metadata: Metadata = {
  title: "TOEIC 60 Days · เตรียมสอบโทอิค 2 เดือน",
  description: "แผนเตรียมสอบ TOEIC 8 สัปดาห์ พร้อมคำศัพท์ แบบฝึก Part 2/5/6/7 เทคนิค และตัวติดตามคะแนน",
};

export const viewport: Viewport = { themeColor: "#4f46e5" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className={thai.variable}>
      <body className="min-h-screen font-sans antialiased">
        <Nav />
        <main className="mx-auto max-w-5xl px-4 pt-6 pb-16">{children}</main>
        <footer className="pb-8 text-center text-xs text-slate-400">
          ข้อมูลความคืบหน้าเก็บไว้ในเบราว์เซอร์นี้เท่านั้น · TOEIC® เป็นเครื่องหมายการค้าของ ETS
        </footer>
      </body>
    </html>
  );
}
