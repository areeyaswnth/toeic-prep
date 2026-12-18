"use client";

import { useEffect } from "react";
import { startSync, syncNow } from "@/lib/sync";
import { useSyncStatus } from "@/lib/sync-state";

export default function SyncStatus() {
  const status = useSyncStatus();
  useEffect(() => startSync(), []);

  if (status === "off" || status === "idle") return null;
  if (status === "error") {
    return (
      <button onClick={() => void syncNow()} className="shrink-0 text-xs text-rose-600 hover:underline">
        ซิงค์ไม่สำเร็จ · ลองใหม่
      </button>
    );
  }
  return <span className="shrink-0 text-xs text-slate-400">{status === "syncing" ? "กำลังซิงค์…" : "ซิงค์แล้ว ✓"}</span>;
}
