import assert from "node:assert/strict";
import { test } from "node:test";
import {
  canAccessModule,
  isModuleDone,
  isTrackDone,
  isTrackUnlocked,
  moduleState,
  passedBestOf,
  setUnlockAll,
  type ModuleLike,
  type ProgressSnapshot,
  type TrackLike,
} from "../lib/domain/unlock.ts";

setUnlockAll(false);

const m1: ModuleLike = { id: "t1-m1", trackId: "T1", lessons: [{ id: "l1" }, { id: "l2" }], checkpoint: { id: "c1" } };
const m2: ModuleLike = { id: "t1-m2", trackId: "T1", lessons: [{ id: "l3" }], checkpoint: { id: "c2" } };
const m3: ModuleLike = { id: "t1-m3", trackId: "T1", lessons: [{ id: "l4" }], checkpoint: { id: "c3" } };
const m4: ModuleLike = { id: "t2-m1", trackId: "T2", lessons: [{ id: "l5" }], checkpoint: { id: "c4" } };

const modules: ModuleLike[] = [m1, m2, m3, m4];
const tracks: TrackLike[] = [
  { id: "T1", prereqs: [], modules: ["t1-m1", "t1-m2", "t1-m3"] },
  { id: "T2", prereqs: ["T1"], modules: ["t2-m1"] },
];

const empty: ProgressSnapshot = { completedLessons: [], passedCheckpoints: [] };

test("first module is ready with no checkpoint dependency", () => {
  assert.equal(moduleState(m1, tracks[0], tracks, modules, empty), "ready");
});

test("later modules stay locked until the previous checkpoint gate passes", () => {
  assert.equal(moduleState(m2, tracks[0], tracks, modules, empty), "locked");
});

test("all lessons done but gate open marks the module active (gate suggestion target)", () => {
  const snap: ProgressSnapshot = { completedLessons: ["l1", "l2"], passedCheckpoints: [] };
  assert.equal(moduleState(m1, tracks[0], tracks, modules, snap), "active");
});

test("lessons done and checkpoint passed marks the module done", () => {
  const snap: ProgressSnapshot = { completedLessons: ["l1", "l2"], passedCheckpoints: ["c1"] };
  assert.equal(moduleState(m1, tracks[0], tracks, modules, snap), "done");
  assert.ok(isModuleDone(m1, snap));
});

test("passing a module's checkpoint unlocks the next module", () => {
  const snap: ProgressSnapshot = { completedLessons: ["l1", "l2"], passedCheckpoints: ["c1"] };
  assert.equal(moduleState(m2, tracks[0], tracks, modules, snap), "ready");
  assert.ok(canAccessModule(m2, tracks[0], tracks, modules, snap));
});

test("track is unlocked when all prereq tracks are done", () => {
  assert.equal(isTrackUnlocked(tracks[1], tracks, modules, empty), false);
  const snap: ProgressSnapshot = {
    completedLessons: ["l1", "l2", "l3", "l4"],
    passedCheckpoints: ["c1", "c2", "c3"],
  };
  assert.ok(isTrackDone(tracks[0], modules, snap));
  assert.ok(isTrackUnlocked(tracks[1], tracks, modules, snap));
  assert.equal(moduleState(m4, tracks[1], tracks, modules, snap), "ready");
});

test("a locked module is never accessible", () => {
  assert.equal(moduleState(m4, tracks[1], tracks, modules, empty), "locked");
  assert.equal(canAccessModule(m4, tracks[1], tracks, modules, empty), false);
});

test("passedBestOf uses the highest score against the 75% floor", () => {
  assert.equal(passedBestOf([0.4, 0.8]), true);
  assert.equal(passedBestOf([0.4, 0.5]), false);
  assert.equal(passedBestOf([]), false);
});