import assert from "node:assert/strict";
import { test } from "node:test";
import {
  recommendNext,
  type GuidanceInput,
  type GuidanceModule,
} from "../lib/domain/guidance.ts";
import type { TrackLike } from "../lib/domain/unlock.ts";
import { setUnlockAll } from "../lib/domain/unlock.ts";

setUnlockAll(false);

const m1: GuidanceModule = {
  id: "t1-m1",
  trackId: "T1",
  title: "What an LLM is",
  lessons: [
    { id: "l1", title: "A mental model" },
    { id: "l2", title: "Deterministic vs probabilistic" },
  ],
  checkpoint: { id: "c1", title: "m1 gate" },
};
const m2: GuidanceModule = {
  id: "t1-m2",
  trackId: "T1",
  title: "The agent CLI",
  lessons: [{ id: "l3", title: "Session anatomy" }],
  checkpoint: { id: "c2", title: "m2 gate" },
};
const mT2: GuidanceModule = {
  id: "t2-m1",
  trackId: "T2",
  title: "Systematic prompting",
  lessons: [{ id: "l4", title: "System prompt anatomy" }],
  checkpoint: { id: "c4", title: "t2 gate" },
};
const mT3: GuidanceModule = {
  id: "t3-m1",
  trackId: "T3",
  title: "LLM APIs",
  lessons: [{ id: "l5", title: "A typed call" }],
  checkpoint: { id: "c5", title: "t3 gate" },
};
const mT4: GuidanceModule = {
  id: "t4-m1",
  trackId: "T4",
  title: "Agentic core",
  lessons: [{ id: "l6", title: "Tool loops" }],
  checkpoint: { id: "c6", title: "t4 gate" },
};
const mT5: GuidanceModule = {
  id: "t5-m1",
  trackId: "T5",
  title: "ML foundations",
  lessons: [{ id: "l7", title: "A model is a function" }],
  checkpoint: { id: "c7", title: "t5 gate" },
};

const modules: GuidanceModule[] = [m1, m2, mT2, mT3, mT4, mT5];
const tracks: TrackLike[] = [
  { id: "T1", prereqs: [], modules: ["t1-m1", "t1-m2"] },
  { id: "T2", prereqs: ["T1"], modules: ["t2-m1"] },
  { id: "T3", prereqs: ["T2"], modules: ["t3-m1"] },
  { id: "T4", prereqs: ["T3"], modules: ["t4-m1"] },
  { id: "T5", prereqs: ["T4"], modules: ["t5-m1"] },
];

function input(partial: Partial<GuidanceInput>): GuidanceInput {
  return {
    snapshot: { completedLessons: [], passedCheckpoints: [] },
    tracks,
    modules,
    dueReviews: [],
    ...partial,
  };
}

test("recommends a new lesson when none is due and the gate is open", () => {
  const s = recommendNext(input({}));
  assert.equal(s.kind, "lesson");
  assert.equal(s.lessonId, "l1");
});

test("never suggests a locked item", () => {
  const fresh = recommendNext(input({}));
  assert.equal(fresh.moduleId, "t1-m1"); // t1-m2 is locked until c1 passes
  const afterFirstModule = recommendNext(
    input({ snapshot: { completedLessons: ["l1", "l2"], passedCheckpoints: ["c1"] } }),
  );
  assert.equal(afterFirstModule.moduleId, "t1-m2");
});

test("recommends the gate first when lessons are done but the 75% gate is open", () => {
  const snap = { completedLessons: ["l1", "l2"], passedCheckpoints: [] };
  const s = recommendNext(input({ snapshot: snap }));
  assert.equal(s.kind, "gate");
  assert.equal(s.moduleId, "t1-m1");
});

test("overdue reviews take priority", () => {
  const snap = { completedLessons: ["l1", "l2"], passedCheckpoints: ["c1"] };
  const s = recommendNext(
    input({ snapshot: snap, dueReviews: [{ practiceId: "p9", moduleId: "t1-m1", dueAt: "2026-09-01" }] }),
  );
  assert.equal(s.kind, "review");
});

test("branch suggestion appears only after the T1–T4 core is done", () => {
  const snap = {
    completedLessons: ["l1", "l2", "l3", "l4", "l5", "l6"],
    passedCheckpoints: ["c1", "c2", "c4", "c5", "c6"],
  };
  const mid = recommendNext(
    input({ snapshot: { completedLessons: ["l1", "l2", "l3", "l4"], passedCheckpoints: ["c1", "c2", "c4"] } }),
  );
  assert.equal(mid.kind, "lesson");
  const s = recommendNext(input({ snapshot: snap, goal: "generic" }));
  assert.equal(s.kind, "branch");
  assert.equal(s.lessonId, "l7");
});

test("reports complete when only unlocked-but-done content remains", () => {
  const snap = {
    completedLessons: ["l1", "l2", "l3", "l4", "l5", "l6", "l7"],
    passedCheckpoints: ["c1", "c2", "c4", "c5", "c6", "c7"],
  };
  const s = recommendNext(input({ snapshot: snap }));
  assert.equal(s.kind, "complete");
});