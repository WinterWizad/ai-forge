import { test } from "node:test";
import assert from "node:assert/strict";
import {
  awardXp,
  levelForXp,
  xpIntoLevel,
  passedCheckpoint,
  DAILY_XP_CAP,
} from "../lib/domain/xp.ts";

test("awardXp adds within the daily cap", () => {
  const r = awardXp(100, 40, 0);
  assert.equal(r.total, 140);
  assert.equal(r.granted, 40);
  assert.equal(r.capped, false);
});

test("awardXp clamps at the daily cap", () => {
  const r = awardXp(100, 60, DAILY_XP_CAP - 20);
  assert.equal(r.granted, 20);
  assert.equal(r.total, 120);
  assert.equal(r.capped, true);
});

test("awardXp never grants negative xp", () => {
  const r = awardXp(100, -50);
  assert.equal(r.granted, 0);
  assert.equal(r.total, 100);
});

test("level curve starts at level 1", () => {
  assert.equal(levelForXp(0), 1);
  assert.equal(levelForXp(249), 1);
  assert.equal(levelForXp(250), 2);
});

test("xpIntoLevel is the remainder of the level", () => {
  assert.equal(xpIntoLevel(0), 0);
  assert.equal(xpIntoLevel(300), 50);
});

test("mastery floor is 75%", () => {
  assert.equal(passedCheckpoint(0.75), true);
  assert.equal(passedCheckpoint(0.74), false);
});
