# AI Forge — 01: System Architecture

> How the app is put together, why, and the constraints that shape every other requirement.

---

## 1. Architectural style
**Static-first, hybrid-client mobile app.**
```
                                   ┌──────────────────────────────────────────────┐
                                   │              Capacitor (native shell)         │
                                   │   Android WebView / iOS WKWebView             │
                                   └───────────────────┬──────────────────────────┘
                                    ┌──────────────────┴──────────────────────────┐
                                    │        Next.js static export (React 19)     │
                                    │  -- one SPA, client-rendered, offline-first │
                                    └────────────────────────────────────────────┘
```
- Next.js compiles to `out/` (pure static HTML/JS/CSS/JSON). No server, no ISR, no API routes.
- Capacitor wraps `out/` as a native app and gives it native APIs (storage, notifications,
  keyboard, splash, app lifecycle).
- The **same** codebase serves browsers (PWA-style static deploy) and mobile.

### Hard constraints this imposes (read before designing anything)
| Constraint | Consequence |
|---|---|
| `output: 'export'` | **No dynamic routes w/ server**, no cookies/sessions, no env-used-at-request. Use static params + client fetch if ever needed (we don't in v1). |
| Static bundling | All content is **compiled into the bundle** (no CDN at runtime). Bundle budgets matter (see NFR-PERF). |
| Offline-first | Never gate core UX on a network call. Anything networked is an enhancement, not a dependency. |
| **Self-contained core (invariant)** | All logic, content, data, assets live **inside the app**. No first-party backend, no CDN, no remote fonts, no analytics/tracking/telemetry. The app must be fully functional with the network stack removed. |
| **Single optional outbound call (BYOK)** | The **only** permitted runtime network call is a **user-supplied** Google Gemini API request (see §6). It is strictly additive; absence/offline/error = no core impact. Never a dependency. |
| Client-side state | All learner state lives on the device; store schema must be forward/backward migratable. |
| Mobile keyboard | Input areas must respect Capacitor Keyboard + safe-area insets (on-screen lesson notes). |

## 2. Logical layers (dependency direction: `strictly downward`)

```
┌──────────────────────────────────────────────────────────────┐
│  UI LAYER        screens, components, hooks, Tailwind       │
├──────────────────────────────────────────────────────────────┤
│  PRESENTATION    view-models, formatters, i18n strings       │
├──────────────────────────────────────────────────────────────┤
│  STATE LAYER     Zustand stores (feature-scoped)            │
├──────────────────────────────────────────────────────────────┤
│  DOMAIN          pure logic: grading, unlock, SRS, XP,      │
│                  guidance, validation (NO React imports)     │
├──────────────────────────────────────────────────────────────┤
│  PERSISTENCE     StorageAdapter (preferences/localStorage)  │
│                  + migrations + keys                        │
├──────────────────────────────────────────────────────────────┤
│  CONTENT         typed curriculum data (racks→modules→…)    │
│                  + version metadata                         │
└──────────────────────────────────────────────────────────────┘
```
Invariant: **UI may import domain; domain never imports UI.** This keeps every algorithm
unit-testable in `node --test` and lets the agent refactor safely.

## 3. Feature module map (folders)
```
src/
├─ app/                    # Next App Router pages (thin, static route shells)
├─ features/
│  ├─ app/                 # shell, tab bar, splash, ceremonies, toasts
│  ├─ onboarding/          # multi-step onboarding + baseline
│  ├─ home/                # Today: first-forge card, streak flame, badges, leaderboard
│  ├─ map/                 # forge map, track selection, spine + branches
│  ├─ lesson/              # micro-lesson reader (blocks, worked examples, field notes)
│  ├─ practice/            # practice engine, variants, hints, feedback + practice center
│  ├─ lab/                 # lab briefs, verifier check, tradeoff line
│  ├─ checkpoint/          # boss battle, variant generation, mastery gating
│  ├─ projects/            # projects ladder P0–P7, detail + rubric, charts, portfolio
│  ├─ study/               # study cards + pointers
│  └─ settings/            # appearance, notifications, AI ASSIST (BYOK), data reset
├─ lib/
│  ├─ domain/              # pure TS (grading, unlock, srs, xp, guidance, validation, …)
│  ├─ llm/                 # optional BYOK layer (single egress + guardrails)
│  ├─ state/               # zustand stores (persisted, versioned, migrated)
│  ├─ storage/             # StorageAdapter + keys + budgets + migrations
│  └─ ui/                  # shared primitives (Button, Card, Tag, ProgressBar, …)
├─ content/                # curriculum data (typed TS modules, see Report 05)
├─ test/                   # node --test suites (incl. helpers/ssr.ts harness) + inline fixtures
└─ types.ts                # shared domain types
```

## 4. State & persistence architecture

### 4.1 Why not a normal store
Learner progress + gamification must survive app kill, reload, and reinstall (until deliberate
reset). `@capacitor/preferences` is the native key-value store that fixes the classic
"onboarding resets" bug on mobile. We abstract it so the web build uses `localStorage`.

```ts
interface StorageAdapter {
  get(key: string): Promise<string | null>;
  set(key: string, value: string): Promise<void>;
  remove(key: string): Promise<void>;
  keys(): Promise<string[]>;
}
```
- Choose adapter once at bootstrap: if `Capacitor.isNativePlatform()` → `CapacitorPreferencesAdapter`, else `LocalStorageAdapter`.
- All writes go through `await`; all reads hydrate Zustand **before** first paint (hydration gate, §4.3).

### 4.2 Store inventory (feature-scoped Zustand stores)
| Store | Persisted? | Keys | Notes |
|---|---|---|---|
| `useAppStore` | no | – | adapter/platform handle + transient app state |
| `useViewStore` | no | – | transient UI (route, toast, ceremony, project/practice refs) |
| `useOnboardingStore` | yes (v1) | `onboarding` | step, goal, baseline, track, weekly minutes, completedAt |
| `useProgressStore` | yes (v1) | `progress` | lessons, checkpoints, artifacts, checkpoint stats |
| `useProjectsStore` | yes (v1) | `projects` | submissions (dedupe → XP once) |
| `useReviewStore` | yes (v1) | `reviews` | SRS cards + rewatch budget |
| `useGamificationStore` | yes (v1) | `gamification` | XP, level, streaks/saves, badges, quests, leaderboard |
| `useSettingsStore` | yes (v1) | `settings` | notification/theme/motion toggles |
| `useGeminiStore` | yes (v1) | `gemini` | BYOK key + consent flags, never content |
(`ai_forge:app` is a reserved key, currently unused. All persisted slices wire `migrate` via
`lib/storage/migrations.ts` and own a byte budget in `lib/storage/limits.ts`.)

Persistence middleware == **manual** `persist()` calls (see Report 04 for exact schema & keys),
not `zustand/persist` auto-subscription (avoids flooding native storage on every keystroke).

### 4.3 Hydration gate (the onboarding-persistence fix)
- `bootstrap()` reads `storage` → hydrates all persistent stores → sets `hydrated=true`.
- App root renders a splash/loading barrier until `hydrated` is true (or first-paint detects stale).
- **Guardrail test:** launch app → complete onboarding → kill → relaunch → **must** land on the
  post-onboarding route with all progress present. This maps to the product goal "onboarding
  persistence" and is a DoD gate every milestone.

### 4.4 Write policy
- Debounced write for high-frequency (XP increments, streak tick), immediate write for
  critical transitions (checkpoint pass, profile save) — then `flush` before app `pause`
  (via `@capacitor/app` `appStateChange`).

## 5. Domain engines (pure functions the UI calls) — the heart of the app

These live in `lib/domain/`, have **zero React imports**, and are the primary `node --test` targets.

| Engine | Responsibility | Key functions |
|---|---|---|
| `grading.ts` | score MCQ/order/classify vs. key; partial credit | `gradePractice`, `gradeCheckpoint` |
| `variants.ts` | anti-rote parameterised question generation (shuffle options, swap scenario constants) | `makeVariant(item, seed)` |
| `unlock.ts` | prerequisite graph; which track/module/lesson unlocks on checkpoint pass; mastery floor (75%) | `getUnlockState(state)`, `canUnlock(moduleId)` |
| `srs.ts` | spaced repetition (SM-2-lite) scheduling; overdue reviews; spiral/interleave mix (25% retro content) | `scheduleReview`, `dueToday(items)` |
| `xp.ts` | XP awards, daily cap, level curve, streak + streak-save budget (3 saves/30d) | `awardXp`, `applyStreak`, `consumeSave` |
| `guidance.ts` | "recommended next": overdue review → mastery gate → new lesson → branch suggestion, weighted by goal lens | `nextAction(state, goal)` |
| `validation.ts` | form/input validators (no lib) | `validateProfile`, `validateLabSub` |
| `badges.ts` | deterministic badge/unlock rules from proven outcomes | `evaluateBadges(state, progress)` |

## 6. Networking policy (v1)

### 6.1 Rule: the app makes ZERO network calls by default
- Core loop (**onboarding, learning, practice, labs, checkpoints, projects, gamification,
  portfolio, settings**) is fully offline. No required call anywhere.
- No CDN, no remote fonts, no remote assets, no analytics, no telemetry, no crash reporting to a
  third party. Lottie/textures/fonts are bundled. All content is bundled typed data.
- Consequence: an install with the network stack disabled behaves identically to one that is online.

### 6.2 Sole exception: optional Google Gemini (BYOK, additive)
- Gated behind a **learner-provided API key** entered in Settings. No key → the module is inert and
  no request is ever made (not even a connectivity probe).
- The key is **never bundled**, never shipped in `out/`, never read from env at build; it is stored
  on-device only (see §9) and used directly against Google's Gemini endpoint.
- Contract for any Gemini-backed capability:
  1. **Additive only.** Every feature it touches has a complete deterministic local path already;
     Gemini replaces/embellishes, never enables, core functionality.
  2. **Non-blocking + timeout-bounded** (e.g. ≤10s), **cancellable**, and **failure-tolerant**:
     offline, 401/429/5xx, malformed response, or timeout → silently fall back to the local result.
  3. **Never gates navigation, progress, XP, or unlocking.** A failed call cannot block or error
     the UI.
  4. **User-visible + revocable:** a Settings toggle, "feature works without key" copy, and a
     "Remove key" action. Calls only happen after explicit opt-in per install.
  5. **Minimal payload:** send only the text needed for the enhancement; never send learner PII or
     full progress history.
- First candidate uses (all optional enhancements to existing local features): richer free-text
  feedback on lab/capstone submissions, and alternative explanations for a practice explanation.
  (Product-level inclusion is gated by the deferred-decision list; architecture supports it now.)

## 7. Platform integration (Capacitor)
| Plug-in | Use | Guardrails |
|---|---|---|
| `@capacitor/app` | lifecycle: save on pause, handle back button, app state for streak/notification timing | back button = route back, not exit; exit via explicit dialog on root |
| `@capacitor/keyboard` | avoid content hiding (scroll input into view), `resize` mode | CSS safe-area + `viewport-fit=cover` |
| `@capacitor/local-notifications` | streak reminder, daily goal nudge, review due | permission request after first win (moment of motivation); never on first launch |
| `@capacitor/preferences` | learner state persistence (the key fix) | see Report 04 schema + migrations |
| `@capacitor/splash-screen` | launch/boot loading | auto-hide on `hydrated`; max ~1.5s |
| Android only | Gradle `assembleDebug` | target SDK pinned; cleartext off. `INTERNET` permission IS declared but used **only** for optional BYOK Gemini calls; app fully works with permission denied / network off (§6) |

## 8. Rendering & performance-sensitive components
- **Recharts** and **Lottie** only mounted client-side; import via `next/dynamic` with
  `ssr:false` (no SSR in static export anyway, but prevents hydration mismatch), and lazily on
  chart-bearing routes (portfolio analytics, weekly digest).
- Lottie assets are curated (< ~1MB total), animated once (not looped) where possible, and
  `prefers-reduced-motion` disables loops.
- Recharts: cap series length (weekly window) and disable animations, since V8 is heavy on low-end
  Android WebViews.

## 9. Security posture (aligned to NFR-SEC)
- **No first-party secrets, ever.** Nothing in the bundle, env, or repo contains an API key.
- **BYOK key handling (the one secret)**: the Gemini key is entered by the learner, stored on-device
  only, and never logged, never included in any export/backup of learner state, and cleared by
  "Remove key" and by full reset. Prefer the OS keystore/secure storage where available; if stored
  in Preferences, treat it as low-trust and document that it is user-supplied and user-scoped.
- **Single egress path**: all outbound traffic, if any, goes through one module —
  `CloudGeminiProvider` (`src/lib/llm/cloudGeminiProvider.ts`; the `GeminiClient` working name
  from the proposal) — with the §6 contract; grep test enforces no other
  `fetch`/`XMLHttpRequest`/`WebSocket` to external hosts in the codebase (NFR-SEC-006/007).
- Safe-area, CSP meta where feasible, WebView `allowFileAccess=false`; no remote JS, no analytics.
- Content is bundled + versioned → no injection via mutable remote content.
- Local storage minimal perms; clear-data affordance in Settings (GDPR-friendly).

## 10. Architecture decisions log (ADR, start)
| ADR-### | Decision | Rationale | Status |
|---|---|---|---|
| ADR-001 | Static export + Capacitor (no server) | Stack given by product; matches offline-first + no-secrets posture | accepted |
| ADR-002 | Pure domain layer, UI-agnostic | Testability with `node --test`, agent-safety | accepted |
| ADR-003 | Manual persistence via StorageAdapter, hydration gate | Fixes onboarding-persistence failure; avoids store-subscription flood | accepted |
| ADR-004 | Manual variant generation (no LLM in loop) | Deterministic, testable, offline; anti-rote via seed | accepted |
| ADR-005 | Excludes owned backend / remote judge / cohort leaderboard / OAuth artifact verify | No-server, self-contained core; replaced by self-eval + local leaderboards | accepted (W = won't) |
| ADR-006 | Content = static typed data, no runtime fetch | Bundle-time safety, offline guarantee, "current-update" = version bloom | accepted |
| ADR-007 | Single optional BYOK integration = Google Gemini, additive-only, user-supplied key, off by default | Permits LLM-enhanced extras without making the app depend on a network/secret; enforces the self-contained core invariant (§6) | accepted |
| ADR-008 | State architecture: zustand multi-store under `zustand/persist`, debounced writes (250ms) + explicit `flushWrites`; keys namespaced `ai_forge:*`; web adapter = localStorage, native = `@capacitor/preferences` | Concrete realization of ADR-003; debounce avoids per-transition quota churn, flush guards nav/exit paths | accepted |
| ADR-009 | M1 pacing: ship T1 2-module seed + first-win ceremony in the onboarding milestone; remaining tracks/content staged at M2/M8 | Keeps the loop (onboard → forge → level → persist) shippable and provable end-to-end in one step | accepted |
| ADR-010 | Content model lives under `src/content/`: typed `catalog` (`contentVersion` + `tracks` + `modules`) with per-module `updateNote.verifiedAt`, validated by `src/content/schema/validator.ts` through `npm run validate:content`; T1 canonical seed = 6 modules (per product §04), contentVersion → `2026.09.2` | Keeps `@/content` alias, bundle-time safety (ADR-006), and makes "currentness" a machine-checked invariant (FR-022/FR-100); deviates from Report 05 root-`content/` layout as a build-friendly choice | accepted |
| ADR-011 | Curriculum engine semantics (FR-011/012/013/063/070/071): unlock DAG + master floor 75% best-of (`src/lib/domain/unlock.ts`), smart-next priority review→gate→lesson→branch→complete with T1–T4 core spine and branches T5/T7 (T6 after T5) (`guidance.ts`), SRS retro band 25%±5% (`srs.ts`); Map/Home never bypass the gate (progress-store guards) | Fixes the mastery + anti-rote design in deterministic, offline logic; branch offers only after the core; guards make gated progress tamper-proof at the store | accepted |
| ADR-012 | Lesson+practice surface (M3, FR-020/021/022/030/031/032): per-module `PracticeScreen` (route `"practice"`), while the **full review-deck practice center ships with the M5 gamification tab**; answer payloads for graded items are **variant-position indices** (content schema carries no option ids — positions are resolved through `makeVariant`); variants are **seed-derived** (`hashSeed`+`attemptSeed`) so a restart reproduces an arrangement and a wrong retry rerolls a fresh one; grading is per-kind (mcq absolute, order slotwise partial credit, classify multi-select with a false-pick penalty, fill via normalized text compare); hint economy = **hint 1 free after the first wrong attempt, hint 2 costs 1 rewatch token**; forging an artifact grants +1 rewatch token; each solved practice schedules a `ReviewCard` under `ai_forge:reviews` (FR-013 feed, due-daily then SM-2-lite) | Keeps the content schema stable (no id drift on option edits), makes grading deterministic and repeatable offline, ties the anti-rote + hint sinks to a scarce in-app currency (rewatch), and feeds the mastery-gated review deck without shipping the M5 deck tab early | accepted |
| ADR-013 | Labs + verifier + checkpoint bosses (M4, FR-012/040/041/042/050/051): the module gate is a **checkpoint boss** (`CheckpointScreen`, route `"checkpoint"`) = the module's seeded quiz items **plus a deterministic mini-app** (`Checkpoint.application: { brief; verifier }`) paste-and-verified by `verifyText` (`checkpoint.ts`/`verifier.ts`) — a checkpoint carries no LLM judge, only references-anchored regex/JSON checks; `checkpointSeeds` rotates the `seedPool` by attempt index so **attempt 0 ↔ relaunch reproduces the same set and every retry presents a structurally different arrangement** (FR-051), graded against the 0.75 floor with best-of kept in persisted `checkpointStats` (FR-012); `LabScreen` (route `"lab"`) applies **scaffold decay** — high exposes requirement hints expanded, medium collapsed, low brief-only — paste-and-verify with per-pattern feedback, a **required tradeoff line** soft-gate, and governance enforced through verifier pattern labels; lab submission is **not** a hard module-done gate in M4 (unlock engine stays lessons+checkpoint per M2 acceptance) — flagged against data-model spec line 186 as an open product decision for M5 | Makes the 75% mastery gate a buildable, verifiable proof (paste + token output) instead of a vibe; keeps everything deterministic and offline (no judge calls); anti-memorization is mechanical (seed rotation), and the labs stay terminal-integration-real without upgrading dashboard scope | accepted |
| ADR-014 | Gamification layer (M5, FR-060/061/062/064): a single persisted `useGamificationStore` (`ai_forge:gamification`) is the authority for XP/level, streak + streak-saves, badges, and the local weekly leaderboard. **XP** — `recordXp(amount)` routes through the `xp.ts` domain (`awardXp` respecting `DAILY_XP_CAP=500`, `XP_PER_LEVEL=250`) and returns `AwardXpResult { granted, total, level, leveled }`; the three XP points (practice/checkpoint/lab) already pass `leveled` into a level-up toast **and** the skippable `LevelUpCeremony` (route `ceremony: "levelup"`). **Streak** — `registerActivity()` applies `streakAfterActivity` per UTC day key; **3 saves per 30-day window** via `spendStreakSave(broken)` which refuses when the streak provably did not break or the budget/window is spent (FR-061), surfaced as a `StreakFlame` shield chip. **Badges** — `BADGES` catalog is **proven-outcome only** (FR-062): `badgesForOutcomes(counts)` unlocks *ascending and cumulative within a family* (artifact-5 ⊃ artifact-1; streak-30 ⊃ streak-7 ⊃ streak-3; level-3 ⊃ level-2) from proven `artifacts / checkpoints / labs / streak / level` counts and **never** a participation trophy; `BadgeTray` recomputes from the live progress store and the store action is a no-op when nothing is freshly earned. **Leaderboard** — **opt-in, OFF by default** (FR-064): `setLeaderboardOptIn(optedIn, you?)` recomputes a *purely local* weekly board from the leaderboard domain (`leaderboardScore` = artifacts × 1000 + min(mastery,25) × 10) ranked against 4 deterministic per-week `botRowsForWeek` bots honestly labeled `canned …`; a silent learner is **neither ranked nor bot-compared**. V1 ships badges XP/level/streak/leaderboard; the **full skill-tree (FR-063) and grail practice center tab remain future surface** (Map node states already derive from `unlock.ts`; the quest board itself shipped in M6: prove → claim-once). | Compose a person's entire sincerity signal — what they *provably* shipped, gated, verified, and repeated — in one honest local record; every unit is deterministic, offline, and fixture-tested; the opt-in board preserves the self-contained-core invariant (ADR-005) and the anti-participation-trophy rule preserves mastery-not-vanity | accepted |
| ADR-015 | Projects + portfolio (M6/FR-052/053/063/080): projects in `content/projects.ts` (P0–P7 + capstones, ids `kit:t[1-7]-YYYYqN`, versions `vYYYYqN`, kit `verifiedAt`/`rotatedOn` SLOs) open via `projectUnlock` **only after every checkpoint gate and all prereq projects pass**; submissions are **self-reported + kit-pinned**, judged only by the deterministic rubric (`gradeProjectRubic`: weighted overall **≥3.0 AND no criterion <2.0**, scores clamped 1..4, unscored fails), with a provenance footer stamping kit/version/model/date + rotation tag; `useProjectsStore` (`ai_forge:projects`) dedupes re-submission so `PROJECT_XP` banks once; the portfolio graduation bar derives from proven artifacts; quests (`questDone`) require proven outcomes and **claim XP once** (idempotent sweep). | Keeps capstone proof offline-first and honest without a server or judge: the rubric bar + kit pin replace proctoring; provenance is surface-level anti-cheat for a local static app | accepted |
| ADR-016 | Reminder sidekick (M7/FR-090/091): reminder eligibility is a **strict AND** of settings opt-in ∩ OS/web permission ∩ a proven first win (`streakCount ≥ 1`); the permission prompt appears **only after the first win, never on first launch**; plan = daily UTC-future **streak keeper** (+ **review nudge only when SRS items are due**, grammatically correct at one review, suppressed on a full-review day); a full data reset **keeps the toggle + permission but pauses scheduling until the next first win**; kill/relaunch rehydrates every persisted store via debounced persist + flush. | One gentle daily nudge max, no nagging, no risk on first launch; honors the "sidekick, not push" product stance and anti-surprise on data reset | accepted |
| ADR-017 | Gemini BYOK enhancement (M9/FR-006/007): the product's **only egress** is `src/lib/llm/cloudGeminiProvider.ts` (enforced by a SEC-006 AST test over all of `src/` for `fetch`/`XMLHttpRequest`/`WebSocket`/`sendBeacon`); integration is **additive and opt-in** — no key / toggle off / region-restricted (EEA/CH/UK via `isRestrictedRegion`) / offline / error ⇒ deterministic local fallback with `assistant:false` and **zero outbound** (service-level parity); guardrails are scrub-before-send (PII + keys), 10 s timeout + caller AbortController → `timeout`/`aborted`, per-UTC-day budget `DEFAULT_DAILY_BUDGET=30`, LRU cache (≤24), and JSON-schema validation of every response; **only `llm-04` (explain-my-mistake) and `llm-11` (rubric draft reading) capabilities exist** (versioned `PROMPTS_VERSION 2026.09.23` in `content/prompts.ts`; unknown id fails at build); Settings gates on key + **18+/own-account acknowledgement**, labels assists "AI-assist · may be wrong", and full reset clears the key (`ai_forge:gemini`); the learning core (`lib/domain|state|storage`, `content/*` besides `prompts.ts`) never imports `@/lib/llm` (isolated seam, test-enforced). Verify chain + CI gate a11y/secrets/bundle budgets. | Self-contained-core invariant (§6) stays intact while the product gets an optional, user-paid, user-controlled drafting layer — no server, no keys in our hands, no unexpected calls | accepted |
| ADR-018 | Alpha shipping (M10): APKs live under `output/` as `ai-forge-v<version>-<build>.apk` (v1.0-debug: 6,696,674 B, sha256 pinned in `docs/evidence/M10/apk-path.txt`); the generated `android/` shell stays committed minus `app/build/` + `.gradle/` (already gitignored); one-command alpha path = `npm run mobile:android` (`mobile` = build + `cap sync`); TEST-003 = zero-dependency SSR harness (`test/helpers/ssr.ts`, no renderer ever — plain Node cannot import `.tsx`); storage budgets are warn-only at runtime (`warnStorageBudget` in `scheduleWrite`) and hard-fail in tests; migrations merge over defaults and never wipe (legacy `undefined` versions pass through); MIUI-class devices need a one-time on-device "Install via USB" allow (`INSTALL_FAILED_USER_RESTRICTED` otherwise) | Reproducible, auditable path from frozen RC to hardware without new infrastructure; evidence (aapt dump, screenshots, adb log) replaces claims | accepted |