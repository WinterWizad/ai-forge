# AI Forge — 03: Non-Functional Requirements

> How well the system must behave. Every NFR has a measurable target + verification so the
> opencode agent can prove it. Priorities: **M** = must for v1, **S** = should, **C** = could.

---

## NFR-PERF — Performance

| ID | Requirement | Target | Verify |
|---|---|---|---|
| NFR-PERF-001 | Cold start (APK → interactive) on mid-range device | ≤2.5s (splash hides only after `hydrated`) | adb `am start` measure or WebVitals in dev |
| NFR-PERF-002 | Time-to-usable after web load | ≤1.8s TTI (bundled, offline) | Lighthouse offline TTI |
| NFR-PERF-003 | JS initial bundle budget (gzip, client incl. React+state+content) | ≤260 KB (content tree-splits per track) | `next build` + gzip check |
| NFR-PERF-004 | Route transition responsiveness | ≤300 ms meaningful update for route change | interaction trace |
| NFR-PERF-005 | Chart/analytics views (Recharts) and Lottie animations don't block first paint | lazy-loaded (dynamic import, `ssr:false`); charts ≤500 datum points | bundle analyzer + runtime check |
| NFR-PERF-006 | Low-end Android WebView (2GB RAM) stable during practice/lab/checkpoint | no jank >16ms for 98% frames while typing | Perf monitor / adb |
| NFR-PERF-007 | Lottie asset budget | ≤1 MB total animations | content validator asset size check |

## NFR-REL — Reliability, availability, offline

| ID | Requirement | Target | Verify |
|---|---|---|---|
| NFR-REL-001 | Fully offline functional after install (core loop: learn/practice/lab/checkpoint/portfolio) | **no feature requires network**; zero default egress | airplane-mode end-to-end test + network-log audit |
| NFR-REL-002 | Data survives app kill / crash / reload | zero observed-loss in restart test set | automated relaunch suite |
| NFR-REL-003 | Recovery from corrupt/partial stored state | migration runner + "reset" path; never a white-screen | seed corrupt JSON → app falls back |
| NFR-REL-004 | Idempotent writes (XP, review scheduling) | double-write/replay produces same final state | unit test determinism |
| NFR-REL-005 | Core feature parity with and without a Gemini key | identical core results/flows in both modes | A/B run: with key vs. no key |
| NFR-REL-006 | Optional Gemini calls are failure-tolerant | offline / 401 / 429 / 5xx / timeout / bad JSON → deterministic local fallback, no crash, no blocked UI | fault-injection tests on `CloudGeminiProvider` (`src/lib/llm/cloudGeminiProvider.ts`) |

## NFR-SEC — Security

| ID | Requirement | Target | Verify |
|---|---|---|---|
| NFR-SEC-001 | No first-party secrets/keys in bundle, env, or repo | zero key/token literals shipped; build contains no key | `scan:secrets` + bundle grep at build |
| NFR-SEC-002 | WebView locked down on Android | `allowFileAccess=false` (unless required), `cleartextTraffic=false`, no remote JS injections | AndroidManifest + lint |
| NFR-SEC-003 | Content injection resistance | no remote mutable content; all content validated typed data | content validator + audit |
| NFR-SEC-004 | Local data access is minimal | Preferences scoped to app sandbox; no external storage writes | storage access review |
| NFR-SEC-005 | No third-party trackers/telemetry | zero analytics/SDKs; nothing phones home | config + network-log audit |
| NFR-SEC-006 | **Single egress path / self-contained core** | exactly one module (`CloudGeminiProvider`, `src/lib/llm/cloudGeminiProvider.ts`) may make external calls; no other external `fetch`/`XHR`/`WebSocket` anywhere | grep/AST test + runtime network log shows zero calls with no key |
| NFR-SEC-007 | **BYOK key handling** | user-supplied Gemini key stored device-only, never bundled/logged/exported, removed by "Remove key" and reset; sent only to Google endpoint | code review + storage/export audit + logout test |

## NFR-A11Y — Accessibility & usability

| ID | Requirement | Target |
|---|---|---|
| NFR-A11Y-001 | Semantic markup + screen-reader labels on all practice/lesson/chart affordances | WCAG 2.1 AA baseline; axe scan 0 critical |
| NFR-A11Y-002 | Touch targets ≥44×44px; inputs follow native keyboard behavior (Capacitor keyboard plugin) | manual mobile audit |
| NFR-A11Y-003 | Text contrast ≥4.5:1 normal text; gamified colors carry non-color signal (level ≠ only color) | contrast check + icon fallback |
| NFR-A11Y-004 | `prefers-reduced-motion` respected (Lottie disables loops; no parallax on streaks) | web test |
| NFR-A11Y-005 | Font scaling: UI usable at 200% device font scale without breakage | manual test on Android |

## NFR-MOB — Mobile/battery/privacy posture

| ID | Requirement | Target |
|---|---|---|
| NFR-MOB-001 | Battery: no background work beyond optional scheduled notifications; no wakelocks | background usage ≈ 0% of active |
| NFR-MOB-002 | Safe-area + notch handling on iOS and Android (`viewport-fit=cover`, insets) | visual audit both |
| NFR-MOB-003 | Local notifications honor user permission + system settings; never spam | ≤1/day default |
| NFR-MOB-004 | Data residency: ALL learner data local to device; no cloud account required | architecture audit; only exception is explicit, opt-in BYOK Gemini calls (§6) |
| NFR-MOB-005 | Clear-data affordance in Settings (GDPR-aligned), 2-step confirm | manual test |

## NFR-STORE — Storage

| ID | Requirement | Target |
|---|---|---|
| NFR-STORE-001 | Learner state (progress/XP/streaks/SRS/settings) fits under Preferences safe quota | ≤500 KB total, chunked keys (Report 04) |
| NFR-STORE-002 | Preferences writes batched/debounced; no per-keystroke persistence | instrumentation |
| NFR-STORE-003 | Schema versioned + migrated forward (v1 `storeSchemaVersion=1`) | migration test |

## NFR-MAINT — Maintainability & content currency

| ID | Requirement | Target |
|---|---|---|
| NFR-MAINT-001 | Content additions never require UI code change | content-defined rendering; validator proves |
| NFR-MAINT-002 | Quarterly "current-update" pass = bump content version + update `verifiedAt` notes | CI gate flags stale items |
| NFR-MAINT-003 | Lint + typecheck strict on all commits; domain layer zero-React-import rule | `eslint` rule + peer review/agent gate |
| NFR-MAINT-004 | Every feature has a test; domain 100% covered (node --test) | `npm test` coverage report (≥90% domain) |

## NFR-TEST — Testability (the "built by the agent" enabler)

| ID | Requirement | Target |
|---|---|---|
| NFR-TEST-001 | Unit test suite runs headless, no network | `npm test` green in <60s |
| NFR-TEST-002 | Component tests for the presentational primitives (Button/Tag/Card/ProgressBar/SectionLabel) | zero-dep SSR harness `src/test/helpers/ssr.ts`, included in `npm test` |
| NFR-TEST-003 | Content schema + secret-scan + bundle-budget + a11y checks automated | `npm run verify` (validate:content + audits) + `audit:budget` |
| NFR-TEST-004 | Deterministic fixtures (seeded variants, canned traces) | all domain tests seedable |

## NFR-OPS — Build / release

| ID | Requirement | Target |
|---|---|---|
| NFR-OPS-001 | Deterministic reproducible build | clean clone → `npm ci` → `npm install @capacitor/android` → `npx cap add android` → `npm run mobile:android` produces `android/app/build/outputs/apk/debug/app-debug.apk` (verified M10: Gradle 8.14.3, JDK 21) |
| NFR-OPS-002 | Gradle debug build fails fast with lint | `gradlew.bat assembleDebug` exits non-zero on failure |
| NFR-OPS-003 | Version stamp: app version from `package.json` visible in Settings+About | build-time injection |
| NFR-OPS-004 | CI (GitHub Actions, `.github/workflows/verify.yml`) runs typecheck→lint→test→validate:content→audit:a11y→audit:secrets→build→audit:secrets(export)→audit:budget | CI green |

## NFR-L10N — Localization readiness (not active yet)
| ID | Requirement | Target |
|---|---|---|
| NFR-L10N-001 | All user-facing strings externalized (messages/JSON, no hardcoded prose in components) | no inline prose in components beyond aria |

---

## Priority rollup — Must (v1)
NFR-PERF-001..007, NFR-REL-001..005, NFR-SEC-001..005, NFR-A11Y-001..005, NFR-MOB-001..005,
NFR-STORE-001..003, NFR-MAINT-001..004, NFR-TEST-001..004, NFR-OPS-001..004, NFR-L10N-001.
Should (v1.5): any "S" flagged row (chart analytics polish, BYOK Gemini enhancements FR-006/007).
Won't (out of scope, self-contained core): remote leaderboard / hosted judge / OAuth auto-verify
(ADR-005/007). Could: subscription flag (FR-005).