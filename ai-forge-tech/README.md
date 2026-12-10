# AI Forge — Technical Requirements (index)

> Senior SWE-authored engineering specification for the **AI Forge** mobile/web learning app.
> This set converts the product documents (`../ai-forge-product/`) into buildable requirements,
> scopes the architecture for a **Next.js static export + Capacitor** app, and hands a
> deterministic playbook to the opencode agent that will develop, test, and build it.

---

## Document map

| Doc | Title | Contents |
|---|---|---|
| **01** | System Architecture | High-level design, module boundaries, state/persistence model, platform strategy, tech decisions & rationale, constrained-scope calls |
| **02** | Functional Requirements | FR-### list mapped from product reports; each with acceptance criteria, priority (MoSCoW), and trace |
| **03** | Non-Functional Requirements | NFR-### list: performance, security, reliability, accessibility, offline, storage, maintainability with measurable targets |
| **04** | Data Model & Storage | Content schema (tracks→modules→lessons→items), state schema (progress/gamification/reviews), persistence keys & migrations |
| **05** | Content Architecture | How curriculum content is authored, versioned, verified ("current-update"), bundled, and rendered (static, offline-first) |
| **06** | Build, Test, Deploy | npm scripts, test strategy (`node --test` + zero-dep SSR harness), Capacitor+Gradle pipeline, CI, artifact/APK outputs |
| **07** | Agent Implementation Playbook | How the opencode agent builds this: repo layout, step-by-step milestones, DoD gates, self-verification commands |
| **08** | Traceability Matrix | Product report → Functional/Non-functional requirement → Implementation milestone mapping |
| **09** | Optional LLM Integration (Proposal) | Research + proposal for where/how Gemini (cloud BYOK) and on-device Gemini Nano are used; capability catalog LLM-01..20; guardrails; rollout |

---

## 2. Executive technical summary
- **One codebase, two surfaces**: a Next.js static-export web app (`output: 'export'`) is wrapped
  in Capacitor so the same React app runs in browsers and on iOS/Android. **No Node server at
  runtime** — everything is client-side.
- **Fully self-contained core (hard invariant)**: *all logic, all content, all data, and every
  asset live inside the application.* No backend, no CDN, no remote fonts, no analytics/tracking,
  no telemetry, no cloud account. The installed app is fully functional with the device's network
  stack removed. See `01` §1 (invariant) and `03` NFR-SEC-006.
- **One optional exception — user-supplied Google Gemini API key (BYOK, strictly additive)**: if
  and only if the learner enters their own Gemini API key, the app may call Google's Gemini API
  directly to enhance certain features (e.g., richer free-text feedback / explanation). The key is
  **never bundled**, is entered at runtime, and the app must behave **identically (fully, correctly)
  with no key present**. The integration is an *additional feature, never a dependency* — it can be
  absent, offline, rate-limited, or erroring with no impact on the core learning loop
  (see `01` §6/§9 and NFR-SEC-007, NFR-REL-006).
- **Offline-first by construction**: the app loads + runs fully offline after install. All
  curriculum content is bundled as static typed data; learner state lives on-device in
  `@capacitor/preferences` (native storage). No user-account or cloud dependency for the core loop.
- **State engine separate from UI**: prompts/grading, unlock graph, XP/streak/level logic, spaced
  repetition (SRS) and "next-action" guidance are **pure TypeScript modules** — this is what makes
  them testable with `node --test` (no DOM needed) and verifiable by the agent.
- **The mobile-first fix**: onboarding persistence is the classic failure point; we architect a
  single `StorageAdapter` abstraction with a hydration gate so progress **never** flashes or resets.

## 3. Recommended stack — as given by product, with senior-engineer notes

### Accepted as specified
| Layer | Technology | Notes |
|---|---|---|
| Framework | Next.js 16.3.5 (App Router, Turbopack) | Use `output: 'export'`; all routes must be statically generatable |
| Language | TypeScript 5 + React 19.2.8 | Strict mode; `verbatimModuleSyntax` for cleaner tree-shaking |
| Styling | TailwindCSS v4 | CSS-first config; theme tokens for gamified accents |
| State mgmt | Zustand 5 + persistence middleware | Async hydration from `StorageAdapter` (see 01) |
| Mobile | Capacitor 8.5.2 (iOS/Android) | `webDir` = `out/` |
| Build/Deploy | Capacitor CLI + Gradle (Android) | `assembleDebug` → `app-debug.apk` target |
| Charts | Recharts 3.10.1 | Lazy-loaded; only in progress/analytics views |
| Animations | Lottie React 3.1.2 | Client-only (guard against SSR); asset budgeted |
| Icons | Lucide React 1.46.0 | Tree-shaken per-icon |
| Forms/validation | Native React (no form lib) | Validation = small pure TS validators (testable) |
| Linting | ESLint 9 + `eslint-config-next` 16.3.5 | `next lint` config extended with strict TS rules |
| Testing | Node native test runner (`node --test`) | + zero-dep SSR harness (`src/test/helpers/ssr.ts`) for a *thin* presentational layer; core logic stays DOM-free |

### Deviations / refinements (engineer decision, per "you can change things")
1. **No jsdom / testing-library — zero-dep SSR harness instead** — plain Node cannot import
   `.tsx`, so `src/test/helpers/ssr.ts` transpiles presentational modules with the repo's own
   `typescript` package and asserts on real `react-dom/server` markup. No new deps, ever.
2. **No zod/forms lib** — content is statically typed (compile-time safety is enough), form
   validation is hand-rolled pure validators. Matches product's "no form library".
3. **No backend; core is self-contained and serverless.** Features in the product docs that implied
   an *owned* server (remote cohort leaderboard, OAuth artifact verification, real-time capstone
   review, hosted LLM judge) are **OUT of scope**, replaced with on-device equivalents (see Report
   03 NFR and 02 scoping notes). Adding a backend would violate the self-contained core (flagged
   **W = won't**, not "v2").
4. **One optional BYOK integration: Google Gemini.** The learner may paste **their own** Gemini API
   key in Settings. When present (and online), the app can call the Gemini API directly to add
   enhanced, non-essential capabilities (free-text feedback, explanation, optional LLM-assist).
   Rules (enforced by tests/CI): the key is never bundled or shipped; core loop never calls it;
   every call is optional, non-blocking, timeout-bounded, and failure-tolerant; the app is 100%
   functional and identical in core behavior with no key. See `01` §6/§9, NFR-SEC-007, NFR-REL-006.

## 4. Requirement ID conventions
- `FR-###` functional, `NFR-###` non-functional, `TR-###` traceability row.
- Priority: **M** = must (v1), **S** = should (v1.5), **C** = could (v2+), **W** = won't.
- Every FR/NFR has a `Verify` field: the exact command/check the opencode agent runs to prove it.

## 5. Definition of Done (applies to every milestone in Report 07)
All of:
1. `npm run lint` passes (0 errors).
2. `npm run typecheck` passes.
3. `npm test` passes (logic + component tests), full suite green.
4. Feature manually verified in **web dev mode** (interaction trace captured).
5. `npm run mobile` + `gradlew.bat assembleDebug` builds APK without error.
6. The APK installs and the feature works on an **emulator or attached device** (acceptance
   evidence recorded: screenshot or `adb` log excerpt).
7. New screen/flow is offline-tested: airplane-mode load + full feature work.
8. Metrics hooks (if applicable) emit correct event for the feature.
9. **Self-contained check:** with no Gemini key configured, the running app makes zero external
   network calls and the feature behaves identically to the keyed path (NFR-REL-005/006,
   NFR-SEC-006). Where applicable, at least one DoD item above is re-run in "no key" mode.

## 6. Reading order for implementers
`01` (architecture) → `04` (data model) → `02` (functional) → `03` (non-functional) →
`05` (content) → `06` (build/test) → `07` (playbook = execution order). `08` is the traceability
backbone for stakeholders.