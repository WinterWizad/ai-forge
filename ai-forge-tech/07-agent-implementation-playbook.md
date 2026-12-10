# AI Forge — 07: Agent Implementation Playbook

> This project will be developed, tested, and built **by the opencode agent itself**. This document
> is the execution contract: repo layout, milestone order, per-step agent actions, and the
> self-verification gates the agent runs before declaring a milestone done.

---

## 1. Operating principles for the agent
1. **Vertical slices, always shippable.** Each milestone ends with a runnable web app **and** an
   installable APK, never a half-built layer.
2. **Test-first for domain.** Write the pure-function test before the implementation in
   `lib/domain/**`; the test is the spec.
3. **No red on `main`.** `npm run lint && npm run typecheck && npm test` must pass before moving on.
4. **Content is data.** If a change requires editing `src/features/**` to add curriculum, stop and
   extend the content schema instead (NFR-MAINT-001).
5. **Offline is a feature.** Every milestone includes an airplane-mode smoke test.
6. **Evidence beats claims.** Each milestone produces an evidence file (§5) with command output,
   screenshots, and the APK path.

## 2. Repository layout (target)
```
ai-forge/
├─ app/                     # Next App Router route shells (thin)
├─ src/
│  ├─ features/…            # per-feature UI (Report 01 §3)
│  ├─ lib/domain/…          # pure logic (tested first)
│  ├─ lib/storage/…         # StorageAdapter + migrations
│  ├─ lib/content/…         # typed readers/registry
│  └─ lib/ui/…              # shared components (Button, Card, Progress, LottieBox)
├─ content/…                # curriculum data (Report 05)
├─ test/                    # unit + component tests, fixtures
├─ scripts/                 # scan-secrets, check-bundle-budget, version stamp
├─ android/  ios/           # Capacitor native projects
├─ capacitor.config.ts
├─ next.config.ts
├─ package.json
└─ docs/                    # this tech set + product set (or symlink)
```

## 3. Milestone plan (execution order)

### M0 — Scaffold & guardrails  *(no user-facing features)*
**Do:** create Next.js 16.3.5 static-export app; add Tailwind v4, Zustand, Capacitor + 5 plugins;
`npm scripts` per Report 06 §2; ESLint/TS strict; `tsx`; empty `test/` + `scripts/`; CI skeleton.
**Gate:** `npm run build` produces `out/`; `npm run mobile:android` produces
`android/app/build/outputs/apk/debug/app-debug.apk` (saved to `output/`) that opens a
"hello" screen on emulator; `npm test` (empty suite) green.

### M1 — Persistence core + onboarding (FR-001/003/004) — **the key fix milestone**
**Do:** `StorageAdapter` (Preferences native / localStorage web); migration runner; hydration gate;
onboarding flow (profile+baseline); Settings (theme, notifications toggle, reset).
**Gate:** complete onboarding → kill → relaunch → still onboarded; reset returns to fresh; web +
APK both pass. Evidence: relaunch screenshots + `adb` log.

### M2 — Curriculum engine, map & spine (FR-010/011/012/013/063/070/071)
**Do:** content schema + validator; T1 seed content; unlock DAG + mastery floor (75%); dungeon map
+ skill tree; smart-next-action; retro/interleave deck assembly.
**Gate:** locked modules unreachable; passing checkpoint unlocks next; map node states derive
correctly from fixtures; `unlock/guidance/srs` tests green.

### M3 — Lesson + practice engine (FR-020/021/022/030/031/032)
**Do:** micro-lesson player (text/code/lottie/example/question); one-line artifact; practice items
with parameterized variants, grading, hints, explanations; field/update notes.
**Gate:** same item, different seed → different arrangement; lesson can't complete without artifact;
hint economy tested.

### M4 — Labs + verifier + checkpoint bosses (FR-040/041/042/050/051)
**Do:** lab briefs with scaffolding decay; deterministic verifier (paste-and-verify); tradeoff +
governance lines; checkpoints with MCQ+mini-app, 75% gate, variant regeneration on retry.
**Gate:** verifier accepts correct/rejects wrong fixtures; retry presents a different set; checkpoint
pass persists across relaunch.

### M5 — Gamification (FR-060/061/062/064)
**Do:** XP + daily cap + level curve; streak + 3/30d streak-save; badges (proven-outcome rules);
local weekly leaderboard; level-up Lottie.
**Gate:** XP cap enforced per UTC day; streak/save math tested; badges only on rubric-satisfied
artifacts; offline leaderboard resets weekly.

### M6 — Projects, portfolio & capstone kits (FR-052/053/080)
**Do:** project ladder P0–P7 surfaces; capstone submission checklist + self-rubric; kit versioning
+ provenance footer; portfolio gallery + Recharts progression charts.
**Gate:** capstone blocked until prereqs; artifact stamps kit version; charts lazy-load and render
offline.

### M7 — Notifications, lifecycle, polish (FR-090/091, NFR-A11Y/MOB)
**Do:** local notifications (post-opt-in), app lifecycle flush, keyboard/safe-area, reduced motion,
a11y pass, splash on hydrate.
**Gate:** background→kill→data intact; notifications only after opt-in; a11y scan 0 critical.

### M8 — Remaining tracks content (T2–T7) (FR-010, Report 05 §8)
**Do:** seed T2/T3/T4 fully; T5–T7 module maps; retro decks across tracks; capstone kits rotate.
**Gate:** validator green for all tracks; no feature code changed to add them (NFR-MAINT-001 proof).

### M9 — Hardening, optional Gemini BYOK & release candidate (FR-006/007)
**Do:** bundle budget pass, secret scan, full offline suite, performance pass, CI APK artifact,
version stamp, README runbook. Then the **single optional integration**: `CloudGeminiProvider`
(`src/lib/llm/cloudGeminiProvider.ts`) + Settings key management (add/mask/toggle/remove),
behind FR-006/FR-007's additive contract.
**Gate:** all NFR Must rows verified; **app is byte-for-byte equivalent in core behavior with no
key**; network log shows **zero** external calls when no key is set; fault-injection (offline/401/
429/5xx/timeout/bad JSON) always falls back with no UI block; key never appears in bundle or exports;
reproducible clean build; evidence pack complete.

## 4. Per-milestone agent loop (how to work)
```
1. PLAN      read the milestone FRs + linked product report sections
2. SPEC      write/extend domain tests (the spec) — they fail first
3. BUILD     implement domain → storage → state → UI (bottom-up)
4. VERIFY    npm run lint && npm run typecheck && npm test
5. INTEGRATE `npm run build` then `npm run mobile` then `cd android` + `.\gradlew.bat assembleDebug`
6. ACCEPT    install APK, run the milestone golden path offline, capture evidence
7. COMMIT    conventional commit; update docs/08 traceability status
8. NEXT      only when all gates above are green
```
If a gate fails: fix forward, never disable a test to pass. If a requirement is ambiguous, choose
the option that preserves the product reports' intent and log the decision in the ADR table
(Report 01 §10).

## 5. Evidence pack (per milestone)
`docs/evidence/M{n}/`:
- `commands.txt` — exact commands + outputs (lint/typecheck/test/build/apk).
- `screenshots/` — golden-path screens (web + APK).
- `device-log.txt` — `adb logcat` excerpt proving the feature ran on device.
- `offline-check.txt` — airplane-mode pass/fail with notes.
- `apk-path.txt` — path + sha256 of the saved `output/ai-forge-v<version>-<build>.apk`.

## 6. Definition of Done (recap, enforced)
Lint 0 · typecheck 0 · `npm test` green · web golden path · APK builds · APK installs & feature
works · offline test · metrics event emitted · evidence pack written. (Report README §5.)

## 7. Risk register for the agent
| Risk | Trigger | Response |
|---|---|---|
| Static export breaks a dynamic feature | `next build` error | move to client component / drop server feature; log ADR |
| Recharts/Lottie SSR/hydration crash | runtime error in static build | `next/dynamic ssr:false`; module-scope window guard |
| Preferences quota overflow | a growth slice nears budget | per-key budgets in `lib/storage/limits.ts` (warn-only at runtime, hard-fail in tests) + `migrations.ts`; derive instead of storing |
| Test runner/TS friction | `node --test` can't load TSX | zero-dep SSR harness `test/helpers/ssr.ts` (repo's own `typescript` transpile + tmpdir import; no loader, no `dist-test/`) |
| Android SDK/JDK missing locally | gradle fails | verified path (M10): JDK 21 + SDK platform/build-tools + `npm run mobile:android`; MIUI devices need one-time on-device "Install via USB" allow |
| Content validator false-fail blocks release | new element type | extend validator + schema together; add fixture |
| Feature creep into v2 (server features) | asks for remote judge/leaderboard | decline per ADR-005; provide local equivalent |
| Gemini integration silently becomes a dependency | a core path starts requiring the key | contract test fails build if any core feature calls `CloudGeminiProvider` (learning core never imports `@/lib/llm`); keep it behind a separate module/flag (FR-006) |
| Gemini key leaks into bundle/export/logs | key appears in `out/`, state export, or logs | `scan:secrets` + export audit + log-redaction test; "Remove key" verified (NFR-SEC-007) |

## 8. Handoff artifacts at project end
- `out/` (web static) deployable to any static host.
- `output/ai-forge-v<version>-<build>.apk` (debug alpha today; release APK once signing is set up).
- `docs/` product + tech sets + `docs/evidence/**` milestone packs.
- `docs/08-traceability-matrix.md` fully marked (every FR/NFR verified).
- Runbook: how to refresh content quarterly, rotate kits, bump versions, rebuild APK.