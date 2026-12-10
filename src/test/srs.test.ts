import assert from "node:assert/strict";
import { test } from "node:test";
import {
  buildReviewDeck,
  dueToday,
  inRetroBand,
  RETRO_TARGET,
  retroShare,
  scheduleReview,
  type ReviewCard,
} from "../lib/domain/srs.ts";

const today = "2026-09-22";
const due = (practiceId: string, retroTrack?: ReviewCard["retroTrack"]): ReviewCard => ({
  practiceId,
  moduleId: "t1-m1",
  dueAt: "2026-09-20",
  intervalDays: 1,
  ease: 2.5,
  retroTrack,
});

test("dueToday is inclusive of the due date", () => {
  assert.equal(dueToday("2026-09-22", today), true);
  assert.equal(dueToday("2026-09-23", today), false);
  assert.equal(dueToday("2026-09-20", today), true);
});

test("scheduleReview backs off on a failed quality, expands when 4-5", () => {
  const fail = scheduleReview({ intervalDays: 1, ease: 2.5 }, 1);
  assert.equal(fail.intervalDays, 1);
  assert.ok(fail.ease < 2.5);
  const pass = scheduleReview({ intervalDays: 1, ease: 2.5 }, 5);
  assert.ok(pass.intervalDays >= 2);
  assert.ok(pass.ease > 2.5);
  assert.ok(pass.ease >= 1.3);
});

test("deck assembly reaches the 25%±5% retro band purely from due retro items", () => {
  const dueCards = [
    due("a1", "T1"),
    due("a2", "T1"),
    due("b1"),
    due("b2"),
    due("b3"),
    due("b4"),
    due("b5"),
    due("b6"),
  ];
  const deck = buildReviewDeck(dueCards, [], { max: 8, today });
  assert.equal(deck.length, 8);
  assert.ok(inRetroBand(retroShare(deck)), `share=${retroShare(deck)}`);
});

test("insufficient due retro pulls from the retro pool to hold the band", () => {
  const dueCards = [due("b1"), due("b2"), due("b3"), due("b4"), due("b5"), due("b6")];
  const pool = [due("r1", "T2"), due("r2", "T2"), due("r3", "T2")];
  const deck = buildReviewDeck(dueCards, pool, { max: 8, today });
  assert.ok(deck.length >= 8);
  const share = retroShare(deck);
  assert.ok(inRetroBand(share), `share=${share}`);
  assert.ok(Math.abs(share - RETRO_TARGET) <= 0.05);
});

test("no duplicate practice ids in a deck", () => {
  const dueCards = [
    due("a1", "T1"),
    due("b1"),
    due("b2"),
    due("b3"),
    due("b4"),
    due("b5"),
    due("b6"),
    due("b7"),
  ];
  const deck = buildReviewDeck(dueCards, [due("a1", "T1")], { today });
  const ids = deck.map((c) => c.practiceId);
  assert.equal(new Set(ids).size, ids.length);
});

test("non-due cards never enter the deck", () => {
  const future: ReviewCard = { ...due("f1"), dueAt: "2026-10-01" };
  const deck = buildReviewDeck([future], [], { today });
  assert.ok(!deck.some((c) => c.practiceId === "f1"));
});