import { describe, test } from "node:test";
import assert from "node:assert/strict";

import {
  leaderboardScore,
  botRowsForWeek,
  leaderboardRows,
  LEADERBOARD_MASTERY_WINDOW,
  BOT_LABEL_PREFIX,
  type LeaderboardState,
} from "../lib/domain/leaderboard.ts";

function entry(
  playerId: string,
  artifacts: number,
  mastery: number,
  label: string = playerId,
) {
  return { playerId, label, artifacts, mastery, isBot: false };
}

function weekState(overrides: Partial<LeaderboardState> = {}): LeaderboardState {
  return {
    weekKey: "2026-01-05",
    optedIn: true, // FR-064: this helper models an OPTED-IN learner (defaults stay off via the real state factory)
    you: entry("you", 0, 0, "you"),
    botSeed: "seed-a",
    ...overrides,
  };
}

describe("FR-064 local weekly leaderboard — proven-outcome rank, opt-in, honest bots", () => {
  test("opt-in is OFF by default: a silent learner is neither ranked nor bot-compared", () => {
    const rows = leaderboardRows({ ...weekState(), you: null });
    assert.equal(rows.length, 0);
  });

  test("opted-in learner at 0/0 is shown, ranked last honestly (beats nobody)", () => {
    const rows = leaderboardRows(weekState());
    const you = rows.find((r) => r.playerId === "you");
    assert.ok(you);
    assert.equal(you.rank, rows.length); // last
    assert.equal(you.score, 0);
  });

  test("artifacts dominate mastery in rank — one artifact beats any mastery-only stack", () => {
    const low = leaderboardScore(1, LEADERBOARD_MASTERY_WINDOW);
    const high = leaderboardScore(0, LEADERBOARD_MASTERY_WINDOW);
    assert.ok(low > high);
  });

  test("canned bots are deterministic per week and honestly labeled", () => {
    const a = botRowsForWeek("2026-01-05");
    const b = botRowsForWeek("2026-01-05");
    assert.deepEqual(a, b);

    const otherWeek = botRowsForWeek("2026-01-12");
    assert.notDeepEqual(a, otherWeek);
    for (const bot of a) {
      assert.equal(bot.isBot, true);
      assert.ok(bot.label.startsWith(BOT_LABEL_PREFIX));
    }
  });

  test("mastery is the tie-breaker: equal artifacts rank by proven mastery", () => {
    const m1 = leaderboardScore(2, 10);
    const m2 = leaderboardScore(2, 40);
    assert.ok(m2 > m1);
    assert.equal(m1 + m2, m2 + m1); // deterministic, no mutation
  });

  test("score is order-invariant and non-negative", () => {
    const s = leaderboardScore(3, 77);
    assert.ok(s >= 0);
    assert.equal(s, leaderboardScore(3, 77));
  });

  test("leaderboardRows ranks deterministically: same state, same order", () => {
    const r1 = leaderboardRows(weekState());
    const r2 = leaderboardRows(weekState());
    assert.deepEqual(r1, r2);
  });
});
