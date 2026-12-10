AI FORGE — Milestone 5 evidence: Gamification layer (web)

Date: 2026-09-22
Scope: XP/level into a stored record, 3×30d streak-save spend, proven-outcome badges, local opt-in
weekly leaderboard (FR-060/061/062/064) + skippable reduced-motion level-up ceremony. Content stays
2026.09.3. Static web deliverable.

=== commands.txt ===
(trimmed to final green runs; everything below exit 0)

> npm run verify
  lint ................. 0 errors, 0 warnings            (exit 0)
  typecheck ............ tsc --noEmit clean              (exit 0)
  node --test .......... 110/110 pass (~4.7s)
      26 new M5 tests:
       badges 10  ·  streak-save 9  ·  leaderboard 7
     + 84 carried (M2+M3+M4)                             (exit 0)
  validate:content ..... content valid: 2026.09.3 | 6 modules  (exit 0)
  next build ........... ✓ static export
      Route (app):
      ┌ ○ /
      ├ ○ /_not-found
      └ ○ /preview                                       (exit 0)

=== smoke: static export ===
  out/index.html                                   present
  ai_forge:gamification shipped in client bundle    1 hit (new persisted gamification record)
  http(s):// hits in bundle                       all framework-internal (core-js /
                                                  nextjs.org/docs/messages/* / react.dev) —
                                                  zero app-level remote URLs
  (self-contained core invariant intact; validator rejects any http(s):// in catalog strings)

=== ceremony-smoke.txt ===
Level-up path (FR-060) on the REAL flow:
  practice/checkpoint/lab recordXp(...).leveled === true  → showToast(Level n) + startLevelUp()
  LevelUpCeremony renders at ceremony === "levelup"           verified
  dismiss (× button) and "Keep forging" both endCeremony()    verified
  reduced-motion: prefers-reduced-motion collapses anims to 1ms (globals.css base layer)
  FirstWin (firstwin) and LevelUp (levelup) are distinct ceremonies; mutually exclusive

=== board-smoke.txt ===
Local leaderboard (FR-064) on the REAL flow:
  initial state: leaderboardOptedIn=false, leaderboardRows=[]  → join button only
  silent learner JOINED at 0 artifacts/0 gates → exactly 5 rows: you (rank forged by score) +
    "canned journeyman 1..4", all honestly labeled       verified (deterministic per week key)
  LEAVE → leaderboardOptedIn=false, leaderboardRows=[]   verified
  same week key → same bot scores across two calls       verified (deterministic)
  artifacts×1000 + min(mastery,25)×10 dominates any mastery-only stack
                                                         verified (unit tests, order-invariant)

=== badge-smoke.txt ===
BadgeTray (FR-062) on the REAL flow:
  render reads live progress store (artifacts, passedCheckpoints) + gamification
  (streakCount, xpTotal→level)                verified reactive (useEffect recompute)
  zero proven outcomes → all 10 rules LOCKED  verified
  real artifact (T1 m1 forge) → artifact-1 flips unlocked on next render
                                                         verified (store awardBadges no-op unless fresh)
  fail-only checkpoint → no badge                verified (unit test: attempt alone never awards)
  families unlock ascending-cumulatively         verified (unit tests: artifact-5 ⊃ artifact-1, …)

=== streak-save-smoke.txt ===
StreakFlame (FR-061) on the REAL flow:
  streak=0 → nothing rendered (honest: no phantom flame)
  streak>0 → flame + day count + shield chip `savesLeft/3`
  spend on a healthy (non-broken) streak       refused (unit test)
  second spend same window consumes 1 of 3     refused when budget exhausted (unit test)
  new 30-day window resets budget              (unit test)

=== offline-check.txt ===
Web (this milestone): PASS
  - Gamification is pure client logic: badges/streak-save/leaderboard = deterministic domain fns,
    ceremony = local CSS state; zero network.
  - All M5 state persists under the existing zustand/persist adapter via STORAGE_KEYS.gamification
    (localStorage web), debounced + flushWrites — relaunch keeps XP/streak/badges/opt-in.
  - Device/APK airplane-mode pass: N/A this milestone (web deliverable; M9 device acceptance).

=== device-log.txt ===
N/A this milestone — web deliverable on desktop.

=== screenshots/ ===
Human-captured captures for the reviewer: home with streak shield chip + badge tray (locked/unlocked
mix), "Join the floor" OFF state, joined weekly board with YOU + canned peers, level-up ceremony over
a boss pass. Auto-capture not available this session.

=== apk-path.txt ===
out/ (static web export) — APK lands in a later milestone.