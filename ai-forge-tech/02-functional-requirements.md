# AI Forge — 02: Functional Requirements

> Every feature behavior needed to deliver the product as specified in the product reports.
> Each requirement: ID · title · product trace · description · acceptance criteria · priority · verify.
> IDs are grouped by feature area. **M** = must (v1), **S** = should (v1.5), **C** = could (v2).

Product trace keys: R## = Product Report 00 requirement; § = report section.

---

## A. Onboarding & profile ️(trace: Product 01 §3, §11; 02 §5, §6; 06 §9)

### FR-001 Profile & baseline capture
**Trace:** Product 01 §3; 00 R2.
On first launch, a multi-step onboarding collects: name (optional), self-assessed coding level
(below-intern/intern/junior slider), current track goal (Agentic AI recommended default), and
weekly time budget (5–7h default).
**Acceptance:**
- All fields have native validation (no empty-name breakage; level is selectable not typed).
- Selecting a goal biases guidance weights (Report 02 §5) without blocking alternative tracks.
**Priority:** M **Verify:** onboarding store hydrated; field errors block continue with no crash.

### FR-002 Baseline skill probe (placement)
**Trace:** Product 02 §5; 06 §9.
A short 3-question probe (not test) at onboarding end estimates "start-at" for the spine:
someone who already reads agent traces can skip T1 lesson depth but still must pass T1 checkpoint.
**Acceptance:**
- Probe answers never block progression (worst case = full spine).
- Probe result adjusts "recommended next" only; mastery gates still required.
**Priority:** S

### FR-003 Onboarding persistence (the key fix)
**Trace:** README stack note "@capacitor/preferences native storage (key fix for onboarding persistence)"; 00 R3.
All onboarding state must persist across kill/restart and install/reinstall-on-same-device until
"reset" is chosen. Persist via StorageAdapter (Capacitor native when available).
**Acceptance:**
- Complete onboarding → kill app → relaunch → land on post-onboarding home, no re-onboard.
- Web build uses localStorage; mobile build uses Preferences (verified with a restart test).
**Priority:** M **Verify:** automated + manual kill/relaunch (Report 01 §4.3 guardrail).

### FR-004 Settings & reset
**Trace:** 00 R3; NFR privacy.
Settings screen: edit profile, notification toggle (after prior permission), streak-save count
(3/30d budget), theme (light/dark/system), and **Reset all data** (with 2-step confirm).
**Acceptance:** reset clears all stores via StorageAdapter and returns to fresh onboarding.

### FR-005 Subscription/tier gate (service logic only)
**Trace:** Product 01 §9 (business assumptions).
T1–T2 free; T3+ gated by "subscription" flag written by a future purchase flow (no payment SDK in
v1; flag stored with an `isTrial` default true for internal testing).
**Acceptance:** gating by flag is data-driven; all content remains reachable when flag=true.
**Priority:** C

### FR-006 Optional Gemini enhancement (BYOK, strictly additive)
**Trace:** Project constraint — "except for google gemini api key… additional feature rather than dependency."
When (and only when) the learner has saved their **own** Google Gemini API key, the app MAY enhance
selected features by calling Gemini directly (first candidates: richer free-text feedback on
lab/capstone submissions; alternative explanations). With no key, every affected feature is fully
served by its existing deterministic local implementation.
**Acceptance:**
- **No key → zero outbound calls** and 100% core/feature parity (NFR-REL-005/006).
- Any error (offline/401/429/5xx/timeout/malformed) → silent fallback to the local result; never
  blocks navigation, progress, XP, or unlocking.
- Every Gemini-backed surface clearly labels the enhancement as optional/assistive.
**Priority:** S (additive; core ships without it) **Verify:** `geminiClient.test.ts` fault-injection
+ A/B parity test with/without key; network log shows no calls when key absent.

### FR-007 BYOK key management & consent
**Trace:** NFR-SEC-007; FR-006.
Settings provides: "Add Gemini key" (masked input), a clear on/off toggle for the integration, and
"Remove key" (and it is cleared on full reset). Calls occur only after explicit opt-in.
**Acceptance:**
- Key is stored device-only, never bundled/logged/exported (excluded from any portfolio/state export).
- Toggle off or key removed → integration is inert immediately.
- UI copy states plainly: "AI Forge works fully without this key."
**Priority:** S **Verify:** storage/export audit; revoke test; secret scan.

## B. Curriculum engine & unlocking ️(trace: Product 02 §2–§7 entirely)

### FR-010 Track/module/lesson data & recipe conformance
**Trace:** 02 §3 recipe (10 modules, 4 phases + capstone; per-module element proportions).
`content/` ships all 7 tracks (T1–T7) with module → lesson → element structure that matches the
recipe. Recipe conformance is enforced by a **content validator script** (Report 05), not by hand.
**Acceptance:**
- Validator passes for every track (phases, element shares, "no module >4 lessons" density guard).
- Missing/extra lessons cause build-fail.
**Priority:** M **Verify:** `npm run validate:content`.

### FR-011 Prerequisite graph & unlocking rules
**Trace:** 02 §2.
Exact unlock DAG (T1→T2→T3→T4→T5/T7; T5→T6; T7 needs T4 or T5; math-bridge concurrent).
Also module-level: module N in a track unlocks only after checkpoint N-1 passed (75%+).
**Acceptance:**
- Unlock logic is pure `lib/domain/unlock.ts`, table-driven from `content` graph.
- No path lets a learner reach a locked module (UI hides it; store rejects it).
**Priority:** M **Verify:** unit tests on `unlock.ts` + manual nav on locked state.

### FR-012 Mastery floor, 75%, unpenalized retry
**Trace:** 02 §6; 05 §4; 06 §6.2.
Checkpoints gate progression at ≥75%. Retries are allowed with **variant regeneration** (not the
same content); no score penalty, no streak penalty, no locking.
**Acceptance:** retry presents structurally different items (variants, FR-030); passing score is
the *best* attempt; fail never blocks other completed work.
**Priority:** M **Verify:** domain test on grading.bestOf + variants.

### FR-013 Spiral / interleave reviews
**Trace:** 02 §8; 05 §3; 06 §2.
25% of any practice deck = earlier-track content (retrieval). Interleaving mixes item types.
**Acceptance:** review deck assembly (`lib/domain/srs.ts`) proves 25%±5% retro mix by construction
and shows a "review ghost" for due older items on the map.
**Priority:** M **Verify:** unit test on deck assembly mix.

### FR-014 Density guard auto-split
**Trace:** 02 §6.
A module exceeding 4 lessons is auto-split at content build time (validator warns; content
authors fix). Runtime never renders >4-lesson modules without crown markers.
**Acceptance:** validator errors on violations; UI renders "…more in module" only in content-valid state.
**Priority:** S

## C. Learning experience ️(trace: Product 02 §3–§4; 05 §2, §5, §8)

### FR-020 Micro-lesson player
**Trace:** 02 §3 (25% concept); 05 §2.
Render a lesson as ≤8-min content blocks: text, code, animated Lottie loop visualizer
(department: "toy agent loop"), worked examples, field notes, "update-note" (verified-against row).
**Acceptance:** block scroll layout; progress meter; "1-line artifact" prompt every lesson; no lesson
>20% fully passive (each text block followed by an interactive element).
**Priority:** M

### FR-021 Lesson completion & artifact line
**Trace:** 02 §3; 05 §2.
Completing a lesson (view-all + answer "today I built X and it did Y") awards XP and marks progress.
**Acceptance:** lesson cannot be marked complete without the 1-line artifact input; artifact saves
to the portfolio feed.

### FR-022 Field-notes & update-notes
**Trace:** 02 §4 know-who; 05 §8; 01 §7 (current-not-timeless).
Each module has: field-note card (2 practitioner takeaways + source) and an update-note card
("verified against <X> on <date>"), rendered from content, shown once per module visit.
**Acceptance:** notes render from `content`; missing note metadata fails content validator.

## D. Practice engine ️(trace: Product 06 §2; 05 §6)

### FR-030 Practice items & anti-rote variants
**Trace:** 06 §2 (one-practice-one-micro-skill; ≤20% memorizable).
Items are MCQ/order/classify with **parameterized variants** (scenario constants + option shuffle)
generated deterministically from a `seed` stored with the attempt.
**Acceptance:** same practice item twice with different seeds → different correct arrangement;
grading is seed-consistent.
**Priority:** M **Verify:** `variants.test.ts`.

### FR-031 Practice grading & feedback
**Trace:** 05 §5 (immediate, specific, non-fatal); 06 §6.
Right/partial/wrong + one-line explanation before next attempt. Wrong isn't a dead-end; the next
lesson/review loops back.
**Acceptance:** partial credit works for order/partial classify; explanation always shown after
answer submission.
**Priority:** M

### FR-032 Hint economy
**Trace:** 05 §5; 06 §2.
Hint 1 free only after ≥1 wrong attempt; Hint 2 costs a "review-rewatch" (nudges to re-read lesson).
**Acceptance:** hint state machine tested; "rewatch" budget is a real SRS counter.

## E. Labs ️(trace: Product 06 §3; 05 §8)

### FR-040 Lab briefs & scaffolding decay
**Trace:** 06 §3 (80%→40%→brief scaffolding).
Each lab ships stubs + guidance field with **scaffold level** (high/medium/low) in content.
**Acceptance:** content validator checks labs carry `scaffold` + `verifier`; UI hides guidance by
scaffold level.

### FR-041 Verifier & paste-and-verify
**Trace:** 05 §9 (terminal-integration); 06 §3.
Labs are real-terminal tasks. Learner runs the **verifier** in their own environment (agent CLI/
script) and pastes the output (or attaches a file) into the app; app runs **deterministic verifier**
(`lib/domain/verifier.ts`) against expected pattern ≈ regex/JSON/unit-style checks.
**Acceptance:**
- Verifier accepts a correct paste; rejects a wrong one with a specific failure message.
- No network needed; verification runs fully offline.
**Priority:** M **Verify:** `verifier.test.ts` with correct+wrong fixtures.

### FR-042 Trade-off line & governance artifacts
**Trace:** 06 §3 (every lab ends with tradeoff line); 02 §8 (permission/eval/cost line).
Every lab ends with: "one choice you made, one you'd revisit" input; and (per-phase) the verifier
checks for permission/eval/cost artifact presence.
**Acceptance:** submission blocked (soft, editable) until tradeoff line filled; governance lines
detected on paste where defined.

## F. Checkpoints (boss battles) ️(trace: Product 05 §3, §6; 06 §6)

### FR-050 Checkpoint composition & grading
**Trace:** 06 §6 (MCQ + deterministic mini-application).
Each checkpoint = MCQ items + 1 mini-application graded deterministically. Pass bar ≥75%;
best-of recorded.
**Acceptance:** domain grading returns ratio + pass/fail; UI shows unscored-but-feedback items.

### FR-051 Variant regeneration on retry (anti-memorization)
**Trace:** 05 §6; 06 §2.
Every retry re-seeds variants from the item pool. Same seed = same set (restart-safe).
**Acceptance:** unit test: two attempts at 100% same seed → identical; different seeds → not identical.

### FR-052 Capstone = multi-stake boss
**Trace:** 02 §7; 05 §3 (capstone multi-stake); 06 §7.
T4/T7 capstones are rubric-scored projects (Report 06 §7 rubric) with: artifact upload (JSON/text/
paste), self-declared rubric self-assessment, and (future v2) live defense. v1 enforces
submission checklist + self-rubric honesty prompt.
**Acceptance:** capstone submission only after all prerequisites; self-rubric fields required;
artifact provenance footer auto-appended (kit/model/date).
**Priority:** M

### FR-053 Capstone kits & rotation
**Trace:** 06 §5.
Each track's capstone is backed by a **capstone kit** (personas+data+SLOs) versioned
(`kit:v2026Q3`) in content; kits rotate quarterly.
**Acceptance:** content validator enforces kit version; learner's artifact stamps the kit version;
app shows "kit rotates quarterly" notice.

## G. Gamification ️(trace: Product 05 §3; 01 §6)

### FR-060 XP, levels, daily cap
**Trace:** 05 §3 (XP/levels; daily cap anti-grind).
XP from practices/labs/checkpoints/projects with **daily XP cap**; level curve from `xp.ts`.
**Acceptance:** award table tested; cap enforced per-UTC-day; level-up toast + Lottie on change.

### FR-061 Streak + streak-save (3/30d)
**Trace:** 05 §3; 02 §6 (streak-save near checkpoints).
Consecutive-day streak (≥1 learning action/day); **3 streak-saves per 30 days**, spendable near
checkpoint zones (auto-suggested at 2/3 streak break risk).
**Acceptance:** SRS test: streak increments, save decrements, budget resets monthly; streak flame
UI reflects state.

### FR-062 Badges (proven outcomes only)
**Trace:** 05 §3.
Badges awarded only for rubric-satisfied artifacts / real milestones (no participation trophies).
**Acceptance:** `badges.ts` rules drive awards; UI shows locked/unlocked; model-verified in tests.

### FR-063 Skill tree + dungeon map + quest board
**Trace:** 05 §3.
Map shows 7 tracks as dungeon world; skill tree shows track→module→artifact nodes with
states (locked/ready/in-progress/done); quest board = optional side-quests (math bridge, tooling).
**Acceptance:** node states derive from `unlock.ts`; quests never block spine (no gate effect);
map renders from content graph.
**Priority:** M
**v1 scope note (M6 shipped):** the quest board is live — `questDone` requires proven outcomes
and quest XP claims once (idempotent sweep); the full skill-tree surface stays deferred (node
states already derive from `unlock.ts`, so the map shows locked/ready/done honestly).

### FR-064 Leaderboard (local v1)
**Trace:** 05 §3; README deviation #3.
Local device weekly practice leaderboard (your own stats vs. canned bots) — a remote/cohort
leaderboard stays **out of scope** (W = won't; would require an owned backend, violating the
self-contained core).
**Acceptance:** weekly reset; opt-in toggle; purely local computation.

## H. Guidance & spine ️(trace: Product 02 §5; 05 §4)

### FR-070 Smart next action
**Trace:** 02 §5; 05 §4.
Home shows exactly one recommended action with reason label:
`overdue review → mastery gate → new lesson → branch recommendation`, weighted by goal lens.
**Acceptance:** `guidance.ts` returns label + target; tie-breaks stable (deterministic order);
no suggestion ever points to locked item.
**Priority:** M **Verify:** `guidance.test.ts`.

### FR-071 Recommended path / spine
**Trace:** 02 §5.
Golden road T1→T2→T3→T4→branch rendered on map; branch options only offered after basic-loop
demo (T1 complete).
**Acceptance:** spine rendered from content graph; branch prompt appears at correct milestone only.

## I. Portfolio ️(trace: Product 02 §7; 06 §4; 01 §5)

### FR-080 Artifact gallery & progression chart
**Trace:** 06 §4 (P0–P7); 01 §5 (graduation bar).
Portfolio = all earned artifacts; graduation bar shows: deployed ≤≥1, eval story present, capstone
passed. **Recharts** line: XP over time; bar: per-track mastery%.
**Acceptance:** artifact entries render from portfolio store; graduation bar computed from progress
against FR-052/FR-053 bars.
**Priority:** M

### FR-081 Export/share (web) + PWA-ish
**Trace:** 06 §4 (portfolio rule).
Export portfolio summary as text/JSON; copy link supported only on web (no server). APK carries same
local export.
**Priority:** C

## J. Notifications & lifecycle ️(trace: Product 05 §9; 01 §8)

### FR-090 Local reminders
**Trace:** 05 §9 (review layer).
After permission and first win: daily streak reminder + review-due nudge via local notifications
(no network push). Private-device only.
**Acceptance:** notifications scheduled after explicit opt-in; disabled default; Settings can
disable; scheduling survives data-reset.

### FR-091 App lifecycle save/flush
**Trace:** 01 §7 (@capacitor/app).
On `pause`/`background`, flush pending writes before suspend; on resume, rehydrate + recompute
streaks vs. UTC date.
**Acceptance:** manual test: type → background instantly → kill → data intact.

## K. Content freshness ️(trace: Product 01 §7, 02 §6, §9)

### FR-100 Content versioning & update notes
**Trace:** 02 §8 (current-update footer); 05 §8.
Every content item carries `verifiedAt + sourceVersion`. App displays an unobtrusive
"updated <date>" footer; quarterly refresh = new content version (Report 05 content schema).
**Acceptance:** validator fails if any item lacks `verifiedAt`; UI shows the update row.

---

## Priority rollup
Must (v1): FR-001,003,004,010,011,012,013,020,021,030,031,032,040,041,042,050,051,052,053,
060,061,062,063,070,071,080,090,091,100 + all NFR Must in Report 03.
Should (v1.5): FR-002,014,022,064,081 **+ FR-006/007 (optional BYOK Gemini, additive)** + NFR Should.
Won't (out of scope; would break the self-contained core — ADR-005/007): remote cohort leaderboard,
OAuth artifact auto-verify, live proctor defense, hosted judge. Could/Conditional: FR-005 subscription.