AI FORGE — Milestone 4 evidence: Labs, verifier & checkpoint bosses (web)

Date: 2026-09-22
Scope: terminal labs with scaffold decay + deterministic paste-and-verify (FR-040/041/042),
checkpoint bosses = seeded quiz items + mini-app, 75% floor, best-of, retry-regeneration
(FR-012/050/051). Content 2026.09.2 → 2026.09.3. Static web deliverable.

=== commands.txt ===
(trimmed to final green runs; everything below exit 0)

> npm run verify
  lint ................. 0 errors, 0 warnings            (exit 0)
  typecheck ............ tsc --noEmit clean              (exit 0)
  node --test .......... 84/84 pass (~2.6s)
     14 new M4 tests:
       verifier 6  ·  checkpoint 7  ·  validator 1
     + 70 carried (M2+M3)                                 (exit 0)
  validate:content ..... content valid: 2026.09.3 | 6 modules  (exit 0)
  next build ........... ✓ static export
      Route (app):
      ┌ ○ /
      ├ ○ /_not-found
      └ ○ /preview                                       (exit 0)

=== smoke: static export ===
  out/index.html                                   present
  checkpointStats shipped in client bundle         1 hit (new persisted checkpoint record)
  http(s):// hits in bundle                       all framework-internal (core-js /
                                                  nextjs.org/docs/messages/* / react.dev) —
                                                  zero app-level remote URLs
  (self-contained core invariant intact; validator rejects any http(s):// in catalog strings)

=== gate-fixtures.txt ===
Verifier gate fixtures on the REAL seeded content (FR-041): correct paste accepted AND a wrong
paste rejected for every checkpoint mini-app:

  t1-m1-c1  STEER MEASURE GUARD ........ correct: true  wrong-rejected: true  failures: 3
  t1-m2-c1  message + part + event ..... correct: true  wrong-rejected: true  failures: 3
  t1-m3-c1  TOKEN FORGET ............... correct: true  wrong-rejected: true  failures: 2
  t1-m4-c1  fraction + % + golden ...... correct: true  wrong-rejected: true  failures: 3
  t1-m5-c1  ALLOW ASK DENY ............. correct: true  wrong-rejected: true  failures: 3
  t1-m6-c1  2xx + health ................ correct: true  wrong-rejected: true  failures: 2
  → 6/6 gate fixtures OK

=== arrangements.txt ===
Anti-memorization / retry-regeneration (FR-051) on REAL T1 checkpoints: distinct item-arrangement
sets across attempts 0..3 (per-item seeds = hashSeed(pool[attempt % len], i)):

  t1-m1-c1  4 distinct of 4
  t1-m2-c1  4 distinct of 4
  t1-m3-c1  4 distinct of 4
  t1-m4-c1  4 distinct of 4
  t1-m5-c1  4 distinct of 4
  t1-m6-c1  4 distinct of 4

attempt 0 wraps back to pool[0] → restart-safe (unit test: checkpointSeeds(ck, len) == attempt 0).

=== offline-check.txt ===
Web (this milestone): PASS
  - Labs and bosses are pure client logic: verifier = compiled regex/JSON checks over pasted text,
    seeds = content witch-hash, grading/best-of = local domain functions. Zero network.
  - Checkpoint pass persists via existing ai_forge:progress persist (checkpointStats added to
    partialize) + flushWrites on the pass path → relaunch resumes the same arrangement (attempt from
    persisted attempts count) and keeps best-of.
  - No new storage keys beyond the existing ai_forge:progress record.
  - Device/APK airplane-mode pass: N/A this milestone (web deliverable; M9 device acceptance).

=== device-log.txt ===
N/A this milestone — web deliverable on desktop.

=== screenshots/ ===
Human-captured captures for the reviewer: boss fight (variant items + mini-app paste), boss report
(ratio + per-item feedback + BEST), lab (scaffold-high hints expanded / medium collapsed), verifier
pass/fail feedback, Map BOSS + LAB affordances. Auto-capture not available this session.

=== apk-path.txt ===
out/ (static web export) — APK lands in a later milestone.