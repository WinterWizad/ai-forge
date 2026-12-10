# AI Forge

**Forge the engineer who ships.** An offline-first, gamified AI-engineering academy: short lessons, practice that grades itself, terminal labs, checkpoint bosses, and a project ladder that ends in shipped artifacts.

[![verify](https://github.com/WinterWizad/ai-forge/actions/workflows/verify.yml/badge.svg)](https://github.com/WinterWizad/ai-forge/actions/workflows/verify.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

[Live demo](https://winterwizad.github.io/ai-forge/) · [Android alpha](https://github.com/WinterWizad/ai-forge/releases) · [Docs](docs/README.md) · [Architecture](ai-forge-tech/01-architecture.md)

![AI Forge social preview](docs/social-preview.png)

## Why this exists

Most AI courses stop at a video and a quiz. AI Forge is built around a different loop: read a short unit, write code, get graded, ship something. Progress is deterministic and local-first, so the core experience works with no account and no network.

The product is also a deliberate engineering exercise: typed content, a custom verifier, SRS review, checkpoint gates, optional bring-your-own-key AI feedback, accessibility checks, bundle budgets, and an Android build from the same codebase.

## Product tour

| Today | Forge map | Track view |
| --- | --- | --- |
| ![Today screen](docs/screenshots/01-today.png) | ![Forge map](docs/screenshots/02-forge-map.png) | ![Track view](docs/screenshots/03-track.png) |

![Tour: Today, the forge map, then into a lesson](docs/screenshots/06-tour.gif)

## At a glance

| | |
| --- | --- |
| **Content** | 7 tracks · 60 modules · 120 lessons, versioned and conformance-checked |
| **Learning engine** | seed-derived practice variants, per-kind grading, hints, SRS review, checkpoint bosses |
| **Labs** | scaffold-decaying terminal labs with deterministic regex/JSON verification |
| **AI assist** | optional Gemini BYOK, single egress point, 30/day budget, cache, timeout, region gate |
| **Delivery** | Next.js static export + Capacitor 8 Android build |
| **Verification** | 181 tests, ESLint, strict TypeScript, content validation, a11y audit, secret scan, bundle budget |
| **Status** | v1.0 alpha installed and smoke-tested on a physical Android 14 device |

## How it is built

```mermaid
flowchart LR
  C[Typed content catalog] --> V[Content validator]
  V --> E[Lesson + practice engine]
  E --> G[Grading + hints + SRS]
  G --> K[Checkpoint gate 75%]
  K --> P[Project ladder / portfolio]
  P --> A[Optional AI feedback]
  E --> S[Zustand persisted state]
  S --> W[Next.js static export]
  W --> N[Capacitor Android shell]
```

Key decisions are recorded in the [ADR log](ai-forge-tech/01-architecture.md). The short version:

- **Local-first by default.** Core learning, scoring, unlocking, and persistence never require a network.
- **Content is data, not markup.** Lessons are typed, versioned, and validated at build time.
- **AI is additive, never load-bearing.** With no key, the app makes zero egress calls and still works end to end.
- **One sanctioned cloud boundary.** All model calls go through `src/lib/llm/cloudGeminiProvider.ts`, enforced by a test.
- **Proof over claims.** Milestone reports link to commands, screenshots, offline checks, and device logs in `docs/evidence/`.

## Run it

Requires Node 22+.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

```bash
npm run verify   # lint, typecheck, tests, content validation, a11y, secrets, build
npm run build    # static export to out/
npm run preview  # serve the export on :3000
```

### Android

```powershell
npm run mobile:android
```

The debug APK is written under `android/app/build/outputs/apk/debug/`. The verified v1.0 alpha is attached to [Releases](https://github.com/WinterWizad/ai-forge/releases).

## Verification

The current release candidate is backed by:

- `181/181` tests passing
- `0` critical accessibility findings across all app screens
- secret audit clean across source and static export
- bundle budget under the 300 KB largest-chunk / 700 KB total limits
- physical-device smoke test on a POCO 22071219CG running Android 14

See [M10 evidence](docs/evidence/M10/evidence.md) for the exact commands, hashes, and device notes.

## Project structure

```text
src/                 app, features, domain logic, content, tests
ai-forge-product/    product, curriculum, and methodology specs
ai-forge-design/     brand, tokens, components, a11y, visual system
ai-forge-tech/       architecture, requirements, data, build, traceability
docs/                milestone reports and evidence packs
output/              shipped APK artifacts
public/              static brand assets
```

## Documentation

- [Documentation index](docs/README.md)
- [Product and curriculum](ai-forge-product/README.md)
- [Design system](ai-forge-design/README.md)
- [Technical architecture](ai-forge-tech/README.md)
- [M10 milestone report](docs/milestones/M10.md)

## Limitations

- The Google Play release is not shipped yet; the current Android distribution is a debug alpha.
- The optional AI assist depends on a user-supplied Gemini key and is intentionally unavailable in some regions.
- Content is English-only at launch.
- The web build is a static export, so there is no server-side account system or cloud sync.

## License

[MIT](LICENSE) © 2026 Prajwal Kunwar
