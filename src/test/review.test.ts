import assert from "node:assert/strict";
import { test } from "node:test";
import { addDays, dueForModule } from "../lib/domain/review.ts";
import type { ReviewCard } from "../lib/domain/srs.ts";

function card(partial: Partial<ReviewCard>): ReviewCard {
  return {
    practiceId: "p1",
    moduleId: "t1-m1",
    dueAt: "2026-09-22",
    intervalDays: 1,
    ease: 2.5,
    ...partial,
  };
}

test("addDays rolls a date key forward by whole days", () => {
  assert.equal(addDays("2026-09-22", 1), "2026-09-23");
  assert.equal(addDays("2026-09-22", 6), "2026-09-28");
  assert.equal(addDays("2026-09-30", 2), "2026-10-02");
});

test("dueForModule only returns cards for the module that are due at or before today", () => {
  const cards: ReviewCard[] = [
    card({ practiceId: "a", moduleId: "t1-m1", dueAt: "2026-09-21" }),
    card({ practiceId: "b", moduleId: "t1-m1", dueAt: "2026-09-22" }),
    card({ practiceId: "c", moduleId: "t1-m1", dueAt: "2026-09-23" }),
    card({ practiceId: "d", moduleId: "t1-m2", dueAt: "2026-09-20" }),
  ];
  const due = dueForModule(cards, "t1-m1", "2026-09-22");
  assert.deepEqual(due.map((c) => c.practiceId), ["a", "b"]);
  assert.equal(dueForModule(cards, "t1-m2", "2026-09-22").length, 1);
});