import assert from "node:assert/strict";
import { test } from "node:test";
import { verifyText } from "../lib/domain/verifier.ts";
import type { Verifier } from "@/types";

const labVerifier: Verifier = {
  kind: "regexes",
  patterns: [
    { re: "\\d+", label: "a number is matched", points: 2 },
    { re: "(?i)(loop|max.?steps|cap|limit|budget)", label: "a stop-condition is named", points: 1 },
  ],
};

test("verifier accepts a correct paste and scores all patterns", () => {
  const r = verifyText("my checker returns 42 and loops at most 5 times", labVerifier);
  assert.equal(r.passed, true);
  assert.equal(r.score, 3);
  assert.equal(r.max, 3);
  assert.equal(r.ratio, 1);
  assert.deepEqual(r.failures, []);
});

test("verifier rejects a wrong paste with the specific missed labels", () => {
  const r = verifyText("the check just runs once", labVerifier);
  assert.equal(r.passed, false);
  assert.deepEqual(r.failures, ["a number is matched", "a stop-condition is named"]);
  assert.equal(r.score, 0);
});

test("verifier partial match: only the missed label is reported, points tally", () => {
  const r = verifyText("answer = 42", labVerifier);
  assert.equal(r.passed, false);
  assert.deepEqual(r.failures, ["a stop-condition is named"]);
  assert.equal(r.score, 2);
});

test("verifier honours inline case-insensitive flags", () => {
  const r = verifyText("LOOP until the cap", { kind: "regexes", patterns: [{ re: "(?i)loop", label: "loop named", points: 1 }] });
  assert.equal(r.passed, true);
});

test("verifier malformed pattern degrades to non-match with a failure, not a crash", () => {
  const r = verifyText("anything", { kind: "regexes", patterns: [{ re: "(", label: "broken", points: 1 }] });
  assert.equal(r.passed, false);
  assert.deepEqual(r.failures, ["broken"]);
});

test("json verifier passes valid json and fails invalid with a specific message", () => {
  const v: Verifier = { kind: "json" };
  assert.equal(verifyText('{"ok": true}', v).passed, true);
  const bad = verifyText("not json at all", v);
  assert.equal(bad.passed, false);
  assert.equal(bad.failures.length, 1);
  assert.match(bad.failures[0], /JSON/);
});