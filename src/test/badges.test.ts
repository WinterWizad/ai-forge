import { describe, test } from "node:test";
import assert from "node:assert/strict";

import {
  badgesForOutcomes,
  type BadgeOutcomeCounts,
} from "../lib/domain/badges.ts";

function outcomes(overrides: Partial<BadgeOutcomeCounts> = {}): BadgeOutcomeCounts {
  return {
    artifacts: 0,
    checkpoints: 0,
    labs: 0,
    streak: 0,
    level: 0,
    ...overrides,
  };
}

describe("badges engine — proven outcome rules only", () => {
  test("no participation trophies: zero proven outcomes earns nothing", () => {
    assert.deepEqual(badgesForOutcomes(outcomes()), []);
  });

  test("first rubric-satisfying artifact unlocks the bronze forge badge", () => {
    assert.deepEqual(badgesForOutcomes(outcomes({ artifacts: 1 })), ["artifact-1"]);
  });

  test("five artifacts unlock the steel five-forge badge (stacking)", () => {
    assert.deepEqual(badgesForOutcomes(outcomes({ artifacts: 5 })), [
      "artifact-1",
      "artifact-5",
    ]);
  });

  test("checkpoint passed above the mastery floor awards the master-gate badge", () => {
    assert.deepEqual(badgesForOutcomes(outcomes({ checkpoints: 1 })), ["checkpoint-1"]);
  });

  test("three passed checkpoints stack to the three-gate badge", () => {
    assert.deepEqual(badgesForOutcomes(outcomes({ checkpoints: 3 })), [
      "checkpoint-1",
      "checkpoint-3",
    ]);
  });

  test("verified lab output awards the ember badge (rubric, not presence)", () => {
    assert.deepEqual(badgesForOutcomes(outcomes({ labs: 1 })), ["lab-1"]);
  });

  test("streak milestones unlock streak badges at 3/7/30", () => {
    assert.deepEqual(badgesForOutcomes(outcomes({ streak: 3 })), ["streak-3"]);
    assert.deepEqual(badgesForOutcomes(outcomes({ streak: 7 })), [
      "streak-3",
      "streak-7",
    ]);
    assert.deepEqual(badgesForOutcomes(outcomes({ streak: 30 })), [
      "streak-3",
      "streak-7",
      "streak-30",
    ]);
  });

  test("level milestones unlock forge-level badges", () => {
    assert.deepEqual(badgesForOutcomes(outcomes({ level: 2 })), ["level-2"]);
    assert.deepEqual(badgesForOutcomes(outcomes({ level: 3 })), ["level-2", "level-3"]);
  });

  test("mixed proven outcomes compose without duplicating", () => {
    assert.deepEqual(
      badgesForOutcomes(outcomes({ artifacts: 5, checkpoints: 3, labs: 1, streak: 3, level: 2 })),
      [
        "artifact-1",
        "artifact-5",
        "checkpoint-1",
        "checkpoint-3",
        "lab-1",
        "streak-3",
        "level-2",
      ],
    );
  });

  test("failure or attempt alone never awards a badge", () => {
    assert.deepEqual(
      badgesForOutcomes(outcomes({ artifacts: 0, checkpoints: 0, labs: 0, streak: 1, level: 1 })),
      [],
    );
  });
});
