import type { TrackId } from "@/types";
import { MASTERY_FLOOR, passedCheckpoint } from "./xp.ts";

export interface ProgressSnapshot {
  completedLessons: string[];
  passedCheckpoints: string[];
}

/**
 * TEST-ONLY FLAG — when true, ALL gating is disabled: every lesson,
 * practice, lab and checkpoint is reachable from the first screen and
 * no track or module is ever locked. Flip to `false` to restore
 * mastery-based progression (module order + 75% checkpoint gates).
 */
export let UNLOCK_ALL = true;

export function setUnlockAll(value: boolean): void {
  UNLOCK_ALL = value;
}

export interface ModuleLike {
  id: string;
  trackId: TrackId;
  lessons: Array<{ id: string }>;
  checkpoint: { id: string };
}

export interface TrackLike {
  id: TrackId;
  prereqs: TrackId[];
  modules: string[];
}

export type ModuleGateState = "locked" | "ready" | "active" | "done";

export function isModuleDone(mod: ModuleLike, snap: ProgressSnapshot): boolean {
  const lessonsDone = mod.lessons.every((l) => snap.completedLessons.includes(l.id));
  const passed = snap.passedCheckpoints.includes(mod.checkpoint.id);
  return lessonsDone && passed;
}

export function isTrackDone(
  track: TrackLike,
  modules: ModuleLike[],
  snap: ProgressSnapshot,
): boolean {
  const mods = modules.filter((m) => m.trackId === track.id);
  return mods.length > 0 && mods.every((m) => isModuleDone(m, snap));
}

export function isTrackUnlocked(
  track: TrackLike,
  tracks: TrackLike[],
  modules: ModuleLike[],
  snap: ProgressSnapshot,
): boolean {
  if (UNLOCK_ALL) return true;
  return track.prereqs.every((p) => {
    const prereq = tracks.find((t) => t.id === p);
    return prereq ? isTrackDone(prereq, modules, snap) : false;
  });
}

export function moduleState(
  mod: ModuleLike,
  track: TrackLike,
  tracks: TrackLike[],
  modules: ModuleLike[],
  snap: ProgressSnapshot,
): ModuleGateState {
  if (isModuleDone(mod, snap)) return "done";
  if (UNLOCK_ALL) {
    const anyLessonDone = mod.lessons.some((l) => snap.completedLessons.includes(l.id));
    return anyLessonDone ? "active" : "ready";
  }
  const trackMods = modules.filter((m) => m.trackId === track.id);
  const idx = trackMods.findIndex((m) => m.id === mod.id);
  const prev = idx > 0 ? trackMods[idx - 1] : undefined;
  const previousGatePassed = prev ? isModuleDone(prev, snap) : true;
  if (!isTrackUnlocked(track, tracks, modules, snap) || !previousGatePassed) return "locked";
  const anyLessonDone = mod.lessons.some((l) => snap.completedLessons.includes(l.id));
  return anyLessonDone ? "active" : "ready";
}

export function canAccessModule(
  mod: ModuleLike,
  track: TrackLike,
  tracks: TrackLike[],
  modules: ModuleLike[],
  snap: ProgressSnapshot,
): boolean {
  return moduleState(mod, track, tracks, modules, snap) !== "locked";
}

export function passedBestOf(scores: number[], floor: number = MASTERY_FLOOR): boolean {
  return scores.length > 0 && passedCheckpoint(Math.max(...scores), floor);
}