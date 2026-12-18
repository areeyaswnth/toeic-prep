"use client";

import { useSyncExternalStore } from "react";

export type SyncStatus = "idle" | "syncing" | "ok" | "error" | "off";

let status: SyncStatus = "idle";
let settled = false;
const subs = new Set<() => void>();
const emit = () => subs.forEach((fn) => fn());

export const subscribe = (fn: () => void) => {
  subs.add(fn);
  return () => void subs.delete(fn);
};
export const getStatus = () => status;
export const getSettled = () => settled;

export function setStatus(next: SyncStatus): void {
  if (status === next) return;
  status = next;
  emit();
}

/** The first sync attempt finished (or timed out). Gates creating default settings. */
export function markSettled(): void {
  if (settled) return;
  settled = true;
  emit();
}

export function useSyncSettled(): boolean {
  return useSyncExternalStore(subscribe, getSettled, () => false);
}
export function useSyncStatus(): SyncStatus {
  return useSyncExternalStore(subscribe, getStatus, () => "idle" as SyncStatus);
}
