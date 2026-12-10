AI FORGE — Milestone 3 evidence: Lesson player & practice engine (web)

Date: 2026-09-22
Scope: lesson stepper (FR-020/021/022), practice engine with seeded variants + per-kind grading +
hint economy (FR-030/031/032), review-deck feed under ai_forge:reviews (FR-013). Static web
deliverable.

=== commands.txt ===
(trimmed to final green runs; everything below exit 0)

> npm run verify
  lint ................. 0 errors, 0 warnings            (exit 0)
  typecheck ............ tsc --noEmit clean              (exit 0)
  node --test .......... 70/70 pass (~2.4s)
     21 new M3 tests:
       variants 8  ·  grading 7  ·  hints 4  ·  review 2
     + 49 carried (M1 15 · M2 domain 20 · validator 14)  (exit 0)
  validate:content ..... content valid: 2026.09.2 | 6 modules  (exit 0)
  next build ........... ✓ static export
      Route (app):
      ┌ ○ /
      ├ ○ /_not-found
      └ ○ /preview                                       (exit 0)

=== smoke: static export ===
  out/index.html                                   present
  out/preview/index.html                          present
  ai_forge:reviews key found in client bundle     1 hit (new review store shipped)
  http(s):// hits in bundle                       6, ALL = nextjs.org/docs/messages/* framework
                                                  error docs — zero app-level remote URLs
  (self-contained core invariant intact; validator rejects any http(s):// in catalog strings)

Local HTTP serve bind is blocked by this sandbox's firewall, so the 200-check stays
filesystem-level; human golden-path pass via .\run-web-app.cmd.

=== offline-check.txt ===
Web (this milestone): PASS
  - Practice + lesson flows are pure client logic (bundled content, zustand stores, seeded PRNG).
  - Grading/variants/hints require no network; variant seeds are content-hash-derived, so
    arrangements are stable across restarts and offline sessions.
  - No new storage keys beyond ai_forge:reviews (localStorage web / @capacitor/preferences native).
  - Device/APK airplane-mode pass: N/A this milestone (web deliverable; M9 device acceptance).

=== device-log.txt ===
N/A this milestone — web deliverable on desktop.

=== screenshots/ ===
Human-captured captures for the reviewer: lesson stepper (progress meter + Got-it ack + forge
prompt), practice session (hint flow + token balance), session summary, Map PRACTICE affordance +
REVIEW DUE ghost chip. Auto-capture not available this session.

=== apk-path.txt ===
out/ (static web export) — APK lands in a later milestone.

=== practice-facts.txt ===
Practice engine facts (FR-030/031/032):
  - Variants: mulberry32 PRNG + FNV-1a hashSeed; attemptSeed(base, attempt) rerolls a fresh
    arrangement per wrong attempt; same base reproduces the same arrangement (restart-safe).
  - Answer payload = variant-position indices; no option-ids in content schema (ADR-012).
  - Grading: mcq absolute; order slotwise partial credit; fill normalized text compare; classify
    partial = max(0, matches - false picks); best-ratio keeps 75% best-of mastery semantics.
  - Hints: hint-1 free after first wrong attempt; hint-2 costs 1 rewatch token; artifacts grant
    +1 token (LessonScreen forge). Token sink proven by hints.test.ts.
  - Review feed: each first-correct solve schedules a ReviewCard (due today, intervalDays 1,
    ease 2.5) under ai_forge:reviews; Map shows REVIEW DUE on owning module nodes when due.
  - Economy: +15 XP per first-correct solve (daily-capped), +40 XP per artifact forge,
    streak registered once per practice session on first solve.