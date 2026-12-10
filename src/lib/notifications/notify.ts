import { Capacitor } from "@capacitor/core";
import { LocalNotifications } from "@capacitor/local-notifications";
import type { ReminderPlan } from "@/lib/domain/reminders";

/**
 * M7 — the ONLY platform boundary for notifications (FR-090).
 * Native builds schedule real local notifications; web is a no-op for
 * scheduling (and documents why). Everything degrades silently — a reminder
 * must never be able to break the forge.
 */

export type PermissionState = "granted" | "denied" | "undecided" | "unsupported";

function isNative(): boolean {
  return typeof Capacitor !== "undefined" && Capacitor.isNativePlatform();
}

export async function currentPermission(): Promise<PermissionState> {
  if (isNative()) {
    try {
      const r = await LocalNotifications.checkPermissions();
      return r.display === "granted" ? "granted" : "denied";
    } catch {
      return "undecided";
    }
  }
  if (typeof Notification === "undefined") return "unsupported";
  return Notification.permission === "granted"
    ? "granted"
    : Notification.permission === "denied"
      ? "denied"
      : "undecided";
}

export async function requestPermission(): Promise<PermissionState> {
  if (isNative()) {
    try {
      const r = await LocalNotifications.requestPermissions();
      return r.display === "granted" ? "granted" : "denied";
    } catch {
      return "undecided";
    }
  }
  if (typeof Notification === "undefined") return "unsupported";
  try {
    const st = await Notification.requestPermission();
    return st === "granted" ? "granted" : "denied";
  } catch {
    return "undecided";
  }
}

export interface SyncReminderResult {
  scheduled: number;
  native: boolean;
}

/**
 * Cancel + reschedule deterministically. Web cannot persist scheduling, so it
 * reports the plan it would have scheduled (documented no-op) — eligibility
 * still flows through the same permission gate.
 * Never throws: failures are swallowed and reported as 0.
 */
export async function syncReminders(
  plan: ReminderPlan[],
): Promise<SyncReminderResult> {
  const permission = await currentPermission();
  if (permission !== "granted") return { scheduled: 0, native: false };
  if (!isNative()) return { scheduled: plan.length, native: false };

  try {
    const ids = [9001, 9002];
    await LocalNotifications.cancel({ notifications: ids.map((id) => ({ id })) });
    if (plan.length === 0) return { scheduled: 0, native: true };
    await LocalNotifications.schedule({
      notifications: plan.map((p) => ({
        id: p.id,
        title: p.title,
        body: p.body,
        schedule: { at: new Date(p.at) },
      })),
    });
    return { scheduled: plan.length, native: true };
  } catch {
    return { scheduled: 0, native: true };
  }
}