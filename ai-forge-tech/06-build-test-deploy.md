# AI Forge — 06: Build, Test & Deploy

> Exact scripts, test strategy, and the Capacitor→Gradle pipeline so the opencode agent can build,
> test, and produce an installable APK deterministically.

---

## 1. Toolchain & pinned versions
| Tool | Version | Note |
|---|---|---|
| Node.js | ≥20 (LTS) | Node native test runner (`node --test`) |
| npm | ≥10 | lockfile committed |
| Next.js | 16.3.5 | `output: 'export'`, `images.unoptimized: true` |
| React | 19.2.8 | client components for interactive features |
| TypeScript | 5.x | strict |
| TailwindCSS | v4 | CSS-first |
| Zustand | 5 | manual persistence |
| Capacitor | 8.5.2 | CLI + core |
| Capacitor plugins | app, keyboard, local-notifications, preferences, splash-screen | mobile |
| Recharts | 3.10.1 | lazy |
| Lottie React | 3.1.2 | client-only |
| Lucide React | 1.46.0 | tree-shaken |
| ESLint | 9 + eslint-config-next 16.3.5 | |
| Test extras (dev only) | none — zero-dep SSR harness (`src/test/helpers/ssr.ts`) | deliberately no jsdom/testing-library/tsx (offline-first, no extra weight) |
| Android | Gradle (wrapper in `android/`) | JDK 21 verified (17+ is the Capacitor minimum) |

> Install note: pin exact versions in `package.json` (no `^`) so the build is reproducible and the
> agent isn't surprised by a minor bump mid-build.

## 2. `package.json` scripts (the contract)
```jsonc
{
  "scripts": {
    "dev":            "next dev",
    "build":          "next build",                 // emits ./out (static export)
    "lint":           "next lint --max-warnings 0",
    "typecheck":      "tsc --noEmit",
    "validate:content": "node --input-type=module -e \"import { assertContentValid } from './src/content/schema/validator.ts'; ...\"",
    "audit:a11y":     "node scripts/a11y-audit.mjs",
    "audit:secrets":  "node scripts/scan-secrets.mjs",
    "audit:budget":   "node scripts/check-bundle-budget.mjs",
    "verify":         "npm run lint && npm run typecheck && npm test && npm run validate:content && npm run audit:a11y && npm run audit:secrets && npm run build",
    "test":           "node --test \"src/**/*.test.ts\"",
    "mobile":         "npm run build && npx cap sync",
    "mobile:android": "npm run mobile && cd android && gradlew.bat assembleDebug"
  }
}
```
> Component tests run with **zero extra dev deps**: plain Node cannot import `.tsx`, so
> `test/helpers/ssr.ts` transpiles presentational modules with the repo's own `typescript`
> package and imports the result from a tmpdir cache (real `react-dom/server` markup, real
> assertions). No `tsx` loader, no jsdom, no `dist-test/`.

## 3. Test strategy (pyramid, all headless & offline)
```
        ┌─────────────────────────────┐
        │  Component tests (SSR harn.)│  thin: Button/Tag/Card/ProgressBar/SectionLabel
        │  node --test + ssr.ts       │  contracts — maps resolve, states honest, clamps hold
        ├─────────────────────────────┤
        │  Domain/unit tests (pure)   │  grading, variants, unlock, srs, xp, guidance,
        │  node --test                │  validation, badges, migration, verifier, content
        ├─────────────────────────────┤
        │  Content validator + scans  │  schema conformance, secrets, bundle budget
        └─────────────────────────────┘
        Manual device acceptance (APK) — recorded as evidence per DoD
```
### 3.1 Required test files (mapped to FRs/NFRs)
| Test file | Covers |
|---|---|
| `src/test/grading.test.ts` | FR-031, FR-050 |
| `src/test/variants.test.ts` | FR-030, FR-051 |
| `src/test/unlock.test.ts` | FR-011, FR-012, state invariants (Report 04 §4) |
| `src/test/srs.test.ts` + `review.test.ts` | FR-013, FR-061, FR-090/091 |
| `src/test/xp.test.ts` + `badges`/`streak-save`/`leaderboard` | FR-060..064 |
| `src/test/guidance.test.ts` | FR-070 |
| `src/test/verifier.test.ts` | FR-041, FR-042 |
| `src/test/storage.test.ts` | NFR-STORE-001/003, NFR-REL-003 (budgets + migrations) |
| `src/test/llm.test.ts` | FR-006/007, NFR-SEC-006, NFR-REL-006, NFR-COST-001 |
| `src/test/projects.test.ts` | FR-052/053/063/080 |
| `src/test/reminders.test.ts` | FR-090/091 |
| `src/test/components.test.ts` | TEST-003 (SSR harness contracts) |
| `src/test/domain.test.ts` (content schema) | FR-010, NFR-MAINT-001 |
| `scripts/scan-secrets.mjs` | NFR-SEC-001 |
| `scripts/check-bundle-budget.mjs` | NFR-PERF-003 |
| `scripts/a11y-audit.mjs` | NFR-A11Y |

### 3.2 Determinism rules
- All randomized behavior takes an explicit `seed`; tests assert seed→output equality.
- No test hits the network; no timers leak (use injected `now()`).
- Fixtures are code (Report 04 §5), never generated at test-time from random.

## 4. Build pipeline (web → native)
```
npm run build
   └─ next build (output:'export')  →  ./out/  (index.html, JS/CSS chunks, content data, assets)
npx cap sync
   ├─ copies ./out → android/app/src/main/assets/public
   └─ copies ./out → ios/App/App/public
gradlew.bat assembleDebug
   └─ android/app/build/outputs/apk/debug/app-debug.apk
      → saved as output/ai-forge-v<version>-<build>.apk (+ sha256 in docs/evidence/M10/apk-path.txt)
```
`capacitor.config.ts` essentials:
```ts
{
  appId: "com.aiforge.app",
  appName: "AI Forge",
  webDir: "out",
  bundledWebRuntime: false,
  android: { allowMixedContent: false },
  // no server.url → assets served from the bundled webDir (offline)
}
```
> Android WebView scheme note: Capacitor serves `out/` from an internal origin, so Next's absolute
> asset paths resolve. If a relative-path issue appears, set `assetPrefix: './'` + `trailingSlash:
> true` in `next.config` (documented fallback).

## 5. `next.config` requirements
```ts
{
  output: 'export',
  images: { unoptimized: true },     // no server image optimizer
  trailingSlash: true,               // robust static paths (and file-style hosting)
  reactStrictMode: true,
  experimental: { /* turbopack as configured */ }
}
```
- Recharts/Lottie imported via `next/dynamic` with `ssr:false` where used.
- No API routes, no middleware, no dynamic server features.

## 6. CI (GitHub Actions) — `/.github/workflows/verify.yml`
Pipeline: `npm ci` → `typecheck` → `lint` → `test` → `validate:content` → `audit:a11y` →
`audit:secrets` (source) → `build` → `audit:secrets` (export) → `audit:budget`.
- Cache: npm, Gradle, Next.
- Fail the job on any non-zero exit.
- APK: built locally via `npm run mobile:android` and saved under `output/` (M10); CI APK
  artifact upload is a beta step. Emulator smoke stays nightly (slow).

## 7. Release & versioning
- App version from `package.json` → injected at build into Settings/About (NFR-OPS-003).
- `contentVersion` (Report 05 §5) displayed separately in Settings → About.
- Android: `versionCode`/`versionName` currently ride the Capacitor defaults (`1`/`1.0` —
  package.json is `0.1.0`); aligning all three from one source is a beta task.
- Artifacts: `output/ai-forge-v<version>-<build>.apk` (debug alpha today; release APK once
  signing is set up, `keystore` in CI secrets — not in v1).

## 8. Reproducibility checks (NFR-OPS-001)
1. Fresh clone → `npm ci` → `npm install @capacitor/android` → `npx cap add android` →
   `npm run mobile:android` → APK exists (verified M10: Gradle 8.14.3, JDK 21).
2. `npm test` green with network disabled.
3. `npm run build` bundle within NFR-PERF-003 budget (script enforces).
4. No secret scan hits.

## 9. Manual device acceptance (part of DoD)
- Install APK on Android emulator (API 26+) or device via `adb install`.
- Run the milestone's golden path offline (airplane mode).
- Capture: screenshot(s) + `adb logcat` excerpt into the milestone evidence folder.
- iOS path documented but not blocking v1 (requires macOS/Xcode; flag for later).

## 10. Known build risks & mitigations
| Risk | Mitigation |
|---|---|
| Node test runner + TS + JSX | zero-dep SSR harness `test/helpers/ssr.ts`; documented in §2 |
| Recharts/Lottie breaking static export | dynamic import `ssr:false`; no window access at module scope |
| Preferences quota (large progress) | per-key budgets `lib/storage/limits.ts` (warn-only runtime, hard-fail tests) + `migrations.ts` |
| Gradle SDK/JDK mismatch | verified: JDK 21 + SDK platform/build-tools (M10); MIUI devices need one-time on-device "Install via USB" allow |
| Windows path quirks (`gradlew.bat`) | `.\gradlew.bat` prefix in PowerShell; capture screenshots via on-device file + `adb pull` (`exec-out` + `>` corrupts PNGs) |