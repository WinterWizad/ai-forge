# AI Forge — 08: Traceability Matrix

> Proves every product requirement has an engineering owner, and every engineering requirement
> traces back to product intent. Update the **Status** column as milestones complete.

---

## 1. Product report → Functional requirements

| Product trace | Product requirement | FRs | Milestone | Status |
|---|---|---|---|---|
| 01 §3, 02 §5 | Guided flow, onboarding, goal lens | FR-001, FR-002, FR-003, FR-004, FR-070 | M1/M2 | ☑ M1 part (no-code goal/baseline/track/time + recommended track; FR-002 spine is M2) |
| 01 §6, 05 §3 | Gamification (XP/levels/streaks/badges/quests/tree/leaderboard) | FR-060, FR-061, FR-062, FR-063, FR-064 | M5 | ◐ M5 part (XP/level toasts+ceremony FR-060; streak+3×30d saves FR-061; proven-outcome badges tray locked/unlocked FR-062; local opt-in leaderboard FR-064; quest board prove→claim-once landed in M6). FR-063 skill tree + grail practice deck tab deferred |
| 01 §7, 02 §8 | Current-content versioning + update notes | FR-022, FR-100 | M2/M8 | ☑ M2 (contentVersion + per-module updateNote.verifiedAt, validator-stale check, footer shows version; cross-track restage at M8) |
| 02 §2 | Prerequisite graph / unlocking | FR-011 | M2 | ☑ (7-track DAG + module gate model, `unlock.test.ts`, Map locked nodes) |
| 02 §3, 04 | Track/module/lesson recipe & all 7 tracks | FR-010 | M2/M8 | ☑ M2 (schema + validator + 7 track defs; full T1 seed 6 modules; T2–T7 module content at M8) |
| 02 §4 | Balance axes (Bloom, knowledge types) — enforced in content | FR-010, FR-013 | M2 | ◐ M2 (quiz-item `bloom` 1..6 enforced by validator; knowledge-type axis deferred to M8 content audit) |
| 02 §5 | Recommended spine + smart next action | FR-070, FR-071 | M2 | ☑ (SPINE_ORDER T1–T4 core + branches T5/T7·T6; `guidance.test.ts`, smart-next ribbon on Today + Map) |
| 02 §6 | Density guard, streak-save, pacing | FR-014, FR-061 | M2/M5 | ☑ M2 (validator ≤4 lessons/module, ≤8 min/lesson, sessionsPerWeek per module; streak-save full at M5) ↔ ☑ M5 (`streak-save.test.ts` 9 tests: window/budget/consumption/reset/refusal; `spendStreakSave` store action + `StreakFlame` shield chip) |
| 02 §7, 06 §4 | Graduation bars, project ladder P0–P7 | FR-052, FR-080 | M6 | ☑ (9 projects P0–P7+capstone ladder; `projectUnlock` gate on every checkpoint + prereq projects; portfolio graduation bar from proven artifacts; `projects.test.ts` 14 tests, `charts.tsx` XP timeline) |
| 05 §2, §5 | Learn→Practice→Lab→Checkpoint loop, feedback/coach, hints | FR-020, FR-021, FR-030, FR-031, FR-032 | M3 | ☑ (stepper lesson player + artifact gate; per-module PracticeScreen with seeded variants, grading + explode feedback, hint economy via rewatch budget, SRS feed) |
| 05 §6, 06 §6 | Mastery gating, variant retries, assessment engine | FR-012, FR-050, FR-051 | M4 | ☑ (checkpoint boss = items + deterministic mini-app; `checkpointSeeds` pool rotation per attempt → same seed same set (restart-safe), different attempt → new arrangement; `gradeCheckpoint` ratio vs 0.75 floor, best-of via `checkpointStats` shown as BEST; retry free w/ no penalty, XP only on first pass; gate open rides `passCheckpoint`) |
| 05 §9, 06 §3 | Terminal-integration labs, verifier, tradeoff line | FR-040, FR-041, FR-042 | M4 | ☑ (LabScreen: scaffold decay high/medium/low controls hint visibility; paste-and-verify via `verifyText` with per-pattern labels & governance lines; tradeoff line required soft-gate; +30 XP first verified pass, session-scoped) |
| 06 §5, §6.3 | Capstone kits, rotation, provenance/anti-cheat | FR-052, FR-053 | M6 | ☑ (7 kits, ids `kit:t[1-7]-YYYYqN`, versions `vYYYYqN`, `verifiedAt`/`rotatedOn` SLOs; provenance footer stamps kit/version/model/date + rotation tag; validated in `catalog` content spec) |
| 06 §7 | Rubric scoring bars (≥3.0, no <2.0) | FR-052 | M6 | ☑ (overall weighted ≥3.0 AND no criterion <2.0; unscored fails; scores clamp 1..4; `gradeProjectRubic` tested) |
| 05 §9, 01 §8 | Notifications, lifecycle, splash, keyboard | FR-090, FR-091 | M7 | ☑ (strict-AND eligibility: opt-in ∩ permission ∩ first win; permission only after first win; UTC-future keeper + review nudge, grammatical bodies; data-reset survival = toggle+permission persist, scheduling pauses; kill/relaunch rehydrates) |
| 01 §8, §9 | Subscription flag (business logic only) | FR-005 | v2 | ☐ |
| Project constraint | Optional user-supplied Gemini key (additive, never a dependency) | FR-006, FR-007 | M9 | ☑ (BYOK: opt-in toggle + 18+/own-account consent; no key ⇒ deterministic product & zero outbound; single egress `cloudGeminiProvider.ts`; scrub-before-send; 10 s timeout/abort; 30/day UTC budget; LRU cache; schema validation; EEA/CH/UK region gate; assist surfaces labeled may-be-wrong; key cleared on full reset; never bundled/logged/exported) |

## 2. Functional requirements → verification

| FR | Verify | Milestone | Status |
|---|---|---|---|
| FR-001/003/004 | onboarding+relaunch test; reset test | M1 | ☑ web (domain+store tests, persist/rehydrate gate, reset+confirm) + ☑ device (M10 alpha: fresh install → 4-step onboarding → Today → force-stop → relaunch → Today, onboarding NOT reshown, on POCO/Android 14) |
| FR-010 | `npm run validate:content` | M2 | ☑ (script live in `verify`; real seed → 6 modules clean) |
| FR-011/012 | `unlock.test.ts`; manual locked-nav | M2 | ☑ (unlock DAG tests + Map locked-node guards + progress-store guards) |
| FR-013 | `srs.test.ts` (25% retro mix); practice answers feed the deck | M2/M3 | ☑ M2 (engine: band 25%±5%). ☑ M3 (each solved practice schedules a `ReviewCard` via `useReviewStore` `ai_forge:reviews`; Map shows REVIEW DUE ghosts) |
| FR-014 | validator density guard | M2 | ☑ (≤4 lessons, ≤8 min, stale-window checks) |
| FR-020/021/022 | lesson component test; artifact required; notes once per visit | M3 | ☑ (artifact gate blocks lesson completion; stepper with progress meter + "Got it" ack on text blocks; field/update notes once per module visit; 70/70 tests green) |
| FR-030/031/032 | `variants.test.ts`, `grading.test.ts`, `hints.test.ts` | M3 | ☑ (variants 8, grading 7, hints 4, review helpers 2 = 21 new M3 tests → 70 total) |
| FR-040/041/042 | `verifier.test.ts` + LabScreen smoke | M4 | ☑ (verifier 6 tests: correct accepted / wrong rejected with specific labels / partial points tally / JSON valid-invalid; LabScreen paste-and-verify + tradeoff lint gate; per-module fixture smoke 6/6) |
| FR-050/051 | `checkpoint.test.ts` (retry differs), real-content smoke | M4 | ☑ (checkpoint 7 tests: pool rotation restart-safe + retry-differs + ratio/pass at 0.75 + best-of; real T1 checkpoints show 4 distinct arrangements over 4 attempts; FR-050 enforced in validator: every checkpoint carries a mini-app + valid verifier) |
| FR-052/053 | capstone gate + provenance footer test | M6 | ☑ (`projects.test.ts` 14 tests: unlock gates, bar composition, catalog weight/format contract, provenance stamp incl. rotation tag, portfolio/quest counts, storage contract) |
| FR-060/061/062/064 | `xp.test.ts` (curve+cap), `streak.test.ts` (increment/reset), `streak-save.test.ts` (3/30d spend), `badges.test.ts` (proven-outcome only), `leaderboard.test.ts` (opt-in+weekly+canned bots) | M5 | ☑ (26 new M5 tests → 110 total: badges 10, streak-save 9, leaderboard 7; streak/xp variants re-verified; UI: level toast + skippable `LevelUpCeremony`, `StreakFlame` shield chip, `BadgeTray` locked/unlocked, `LeaderboardCard` OFF-by-default opt-in with weekly reset + honest "canned" bots) |
| FR-063/070/071 | `unlock.test.ts`, `guidance.test.ts`, map render | M2 | ☑ (guidance review→gate→lesson→branch→complete + Map/ribbon render, statically exported) |
| FR-080 | portfolio render + chart lazy-load test | M6 | ☑ (portfolio graduation bar from proven outcomes + chronological `xpTimeline`; `charts.tsx`) |
| FR-090/091 | device kill/relaunch; notification opt-in | M7 | ☑ web (`reminders.test.ts` 7 + `review.test.ts` 2; eligibility AND-gate, keeper + review nudge, UTC-future trigger, grammatical body; kill/relaunch rehydrate smoke; device OS-permission E2E is mobile-phase) |
| FR-100 | content validator `verifiedAt` check | M2/M8 | ☑ M2 (parseable + ≤120d warn / ≤180d fail; super-fresh 2026-09-22 verifiedAt passes clean) |
| FR-006/007 | no-key = zero calls + core parity; fault-injection fallback; key not bundled/logged/exported | M9 | ☑ (`llm.test.ts` 19 tests: fault injection offline/401/403/429/5xx/timeout/abort, scrubber, region gate, service parity zero-outbound, cache replay, daily budget clamp, SEC-006 single-egress verb test, core-isolation contract, storage-key/never-logged; secrets scan clean incl. exported `out/`) |

## 3. Non-functional requirements → verification

| NFR group | Key verify | Milestone | Status |
|---|---|---|---|
| PERF-001..007 | cold-start measure, bundle budget script, lazy-load check | M9 | ☑ web (`check-bundle-budget.mjs`: largest ≤300 KB gz / total ≤700 KB gz; all 12 screens lazy `next/dynamic`; 26 chunks · largest gz 122.4 KB · total 473.5 KB) |
| REL-001..006 | offline e2e, kill/relaunch, corrupt-state seed, with/without-key parity, fault injection | M1/M9 | ☑ web (static-export offline, zero external runtime URLs; kill/relaunch rehydrate; no-key zero-outbound parity + fault-injection in `llm.test.ts`) + ☑ device alpha in M10 (install → onboarding → Today → force-stop → relaunch → Today, no data loss, on POCO/Android 14; reminder day-boundary loop stays beta) |
| SEC-001..007 | `scan:secrets`, manifest audit, content audit, single-egress AST test, BYOK storage/export audit | M0/M9 | ☑ (`scan-secrets.mjs` clean across source + exported `out/`; content schema bans remote URLs/secrets; SEC-006 egress verb AST test; BYOK: never bundled/logged/exported; `.gitignore` `.env*` with `!.env.example`) |
| A11Y-001..005 | axe scan, contrast, font-scale, reduced-motion | M7 | ☑ static (`a11y-audit.mjs` gate in `verify`+CI: 0 critical across all src screens; accessible-name/alt/title checks; contrast tokens; reduced-motion classes) |
| MOB-001..005 | battery/background review, safe-area, privacy audit, reset | M7 | ◐ M10 alpha: install/launch/persist/kill + full reset path proven on hardware (POCO/Android 14); battery/background profiling + safe-area device matrix stay beta |
| STORE-001..003 | key-size guard, debounce instrumentation, migration test | M1 | ☑ M10 (per-key budgets in `lib/storage/limits.ts` — warn-only at runtime, hard-fail in tests; `migratePersisted`/`withMigration` wired into all 7 persisted stores with `version: 1`; `storage.test.ts` (11) green) |
| MAINT-001..004 | add-content-without-code test; stale-content CI; lint rules | M8 | ☑ (60 modules added T2–T7 with zero feature-code change — proven by Map/quests/guidance deriving from the catalog and M7 test totals holding; `validate:content` in `verify` + CI catches stale content) |
| TEST-001..004 | `npm test` <60s offline; component tests; deterministic fixtures | M0/M3/M4 | ☑ (deterministic offline fixtures 181/181 green (~5 s); TEST-003 closed in M10: zero-dep SSR harness `test/helpers/ssr.ts` + `components.test.ts` (11): variant/size/tone maps, disabled/loading honesty, progressbar clamp) |
| OPS-001..004 | clean-clone APK build; CI green; version stamp | M0/M9 | ☑ APK built from frozen RC (`output/ai-forge-v1.0-debug.apk`, 6.4 MB, aapt-verified, installed + golden-path smoked on POCO/Android 14 — see M10); `PROMPTS_VERSION 2026.09.23` + `contentVersion 2026.09.11` stamps in-app; CI manifest written (runner execution is push-time) |
| L10N-001 | no inline prose (audit) | M7 | ☑ (no UI-copy strings hard-coded outside content/typed layers; copy lives in content so string-lints pass; re-checked in M9 audit run) |

## 4. Milestone completion gates (summary)
| Milestone | Ships | Gate |
|---|---|---|
| M0 | Scaffold + APK pipeline | APK opens on emulator |
| M1 | Persistence + onboarding | relaunch keeps onboarding (the key fix) |
| M2 | Curriculum engine + map/spine | gating + guidance tests green |
| M3 | Lessons + practice | variants/grading/hints green (70/70) |
| M4 | Labs + checkpoints | verifier + retry-variant green |
| M5 | Gamification | XP/streak/badges green |
| M5a | Gamification (partial) | FR-063 skill tree + grail deck tab still deferred; the quest board itself shipped in M6 (prove → claim-once) |
| M6 | Projects + portfolio | capstone gate + charts offline |
| M7 | Notifications + a11y/lifecycle | kill/relaunch + a11y 0 critical |
| M8 | T2–T7 content | validator green, no feature-code change |
| M9 | RC + optional Gemini BYOK polish | all NFR-Must verified; app parity with no key; only egress path is the user-opted cloud provider (`CloudGeminiProvider`, SEC-006-enforced); reproducible APK |
| M10 | Follow-through: TEST-003 + STORE + first APK + device alpha | 181/181 · budgets green · APK installs + golden path on hardware |

Gate closures: M6 ☑ (projects ladder 9 projects · bar ≥3.0/no <2.0 · portfolio offline) · M7 ☑
(strict-AND sidekick, kill/relaunch rehydrate, a11y 0 via M9 audit) · M8 ☑ (60 modules, audits T1–T7,
zero feature-code change) · M9 ☑ web RC (159/159 · a11y 0 · secrets clean src+export · budget green ·
single egress · no-key parity). Mobile-phase items (APK, MOB device E2E, OS-permission flow) remain
open on the M0/mobile row above.

## 5. Deferred / out-of-scope register (accepted)
| Item | Product trace | Status | Reason / substitute |
|---|---|---|---|
| Owned backend of any kind (accounts, sync, hosted APIs) | 01 §8 | **W — won't** | Breaks self-contained core (ADR-005); local-only by design |
| Remote cohort leaderboard | 05 §3 | **W — won't** | Needs a server; substituted by local leaderboard (FR-064) |
| OAuth/git artifact auto-verify | 05 §9 | **W — won't** | Needs a server; substituted by paste-and-verify (FR-041) |
| Live capstone defense/viva | 06 §6.3, 01 §10 | **W — won't** | Needs proctor service; substituted by checklist + self-rubric (FR-052) |
| Multi-model LLM-as-judge | 05 §6, 06 §6.1 | **Partial via BYOK** | Optional user-supplied Gemini enhancement only (FR-006); deterministic verifier + self-rubric remain the baseline |
| Payment/subscription | 01 §9 | Could (not v1) | Feature flag only (FR-005) |
| iOS build | stack | Should (v1.5) | Requires macOS/Xcode; web + Android v1 |

## 6. Open decisions carried from product (need sign-off before content build)
1. Canonical reference agent for T4 teaching vehicle (Report 03 §8).
2. Single orchestration framework for T4 M8.
3. Capstone kit rotation cadence + ownership.
4. Core vs. branch certificate structure.
5. Rubric calibration pilot (30-essay benchmark) before graded capstones.