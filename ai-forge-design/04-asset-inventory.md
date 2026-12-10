# AI Forge — 04: Asset Inventory

> The complete list of every brand, UI, and gamification asset the project needs — with spec,
> format, source, priority, and owning milestone. This is the shopping list `09` turns into a
> production pipeline. **Self-contained constraint applies:** every asset is bundled (no remote
> fonts/icons/animations at runtime).

Legend — Source: **AG** Agnes image gen · **SV** hand/SVG · **LOT** Lottie/JSON or CSS motion ·
**FONT** bundled font file · **CODE** generated at runtime (not a static asset).
Priority: **P0** = MVP/M1–M4 · **P1** = v1.5 · **P2** = later.

---

## A. Brand core
| # | Asset | Spec | Source | Pri |
|---|---|---|---|---|
| A1 | Primary symbol (anvil+spark) | SVG, 24×24 grid, black+orange | SV/AG→vector | P0 |
| A2 | Wordmark "AI FORGE" | SVG (outlined Inter 700) | SV | P0 |
| A3 | Horizontal lockup | SVG | SV | P0 |
| A4 | Stacked lockup | SVG | SV | P0 |
| A5 | Monogram "AF" | SVG | SV | P0 |
| A6 | Mono black / white / orange variants | SVG | SV | P0 |
| A7 | Clear-space + min-size spec sheet | PNG/SVG doc | SV | P0 |
| A8 | Brand book (living) | `10` doc + PDF later | CODE | P1 |
| A9 | Sonic logo sting | ≤600ms, `ting` | AG/audio tool | P2 |

## B. App icons & platform
| # | Asset | Spec | Source | Pri |
|---|---|---|---|---|
| B1 | Android adaptive icon (foreground) | 108×108dp safe-zone SVG/PNG | SV/AG | P0 |
| B2 | Android adaptive icon (background) | solid `--bg` or grid | SV | P0 |
| B3 | Android legacy icon set | 48/72/96/144/192 mdpi→xxxhdpi | CODE export | P0 |
| B4 | iOS AppIcon set | 20→1024px, no alpha | CODE export | P1 |
| B5 | Splash screen (light/dark) | 2732×2732 centered lockup + grid | SV/AG | P0 |
| B6 | Favicon `.ico` + PNG (16/32) | — | SV | P0 |
| B7 | Monochrome notification icon (Android) | 24dp white | SV | P0 |
| B8 | Play Store icon 512 + feature graphic 1024×500 | AG composition | P1 |
| B9 | Store screenshots (framed) 5 per store | templates | CODE/AG | P1 |

## C. Iconography
| # | Asset | Spec | Source | Pri |
|---|---|---|---|---|
| C1 | Core UI icon set (~60) | 24×24, 1.5px stroke, outline | SV (Lucide base + custom) | P0 |
| C2 | Navigation icons (5) | Home/Map/Learn/Practice/Profile | SV | P0 |
| C3 | Track glyphs T1–T7 | unique geometric, mono-legible | SV | P0 |
| C4 | Gamification icons | anvil, spark, hammer, gear, key, gate, crown, flame, shield, map-node | SV | P0 |
| C5 | Status/state icons | locked, ready, in-progress, done, passed, retry, expired | SV | P0 |
| C6 | Domain icons | terminal, eval, tool-loop, RAG, agent, MCP, cost, safety | SV | P1 |
| C7 | Feature/quest icons (~20) | math-bridge, tooling, field-notes… | SV | P1 |
| C8 | Platform-style store/OS icons | as needed | OS | P1 |

## D. Illustration (technical line art)
| # | Asset | Use | Source | Pri |
|---|---|---|---|---|
| D1 | Hero: "the forge" | onboarding welcome | AG→vector | P0 |
| D2 | Empty states (5) | no progress, no portfolio, offline, error, search-empty | AG/SV | P0 |
| D3 | Onboarding steps (4) | goal, baseline, track, time-budget | SV | P0 |
| D4 | Concept diagrams (~15) | tool loop, context window, RAG, permissions, eval loop, multi-agent | SV | P1 |
| D5 | "First deploy" celebration art | first-ship moment | AG | P0 |
| D6 | Boss/checkpoint art (per phase) | gate visuals | SV | P1 |
| D7 | Certificate/seal "forged" | portfolio/cert | SV | P1 |

## E. Lottie / motion assets (≤1MB total — budget strictly)
| # | Asset | Trigger | Source | Pri |
|---|---|---|---|---|
| E1 | Spark strike | submit/verify success | LOT/CSS | P0 |
| E2 | Level-up (anvil→sparks→number) | level change | LOT | P0 |
| E3 | Streak flame ignition | streak increment | LOT | P0 |
| E4 | Badge unlock | badge earned | LOT | P0 |
| E5 | Checkpoint gate opens | pass | LOT | P0 |
| E6 | Review-ghost appear | spiral review due | LOT/CSS | P1 |
| E7 | Loading (forge grid pulse) | boot/hydrate | CSS | P0 |
| E8 | Streak-save shield | save used | LOT | P1 |
| E9 | Confetti (restrained) | graduation bar | LOT | P2 |

> Prefer **CSS/SVG motion** for anything repeating or simple (loading, pulses, progress); reserve
> Lottie for ≤7 ceremony moments to protect the bundle budget.

## F. Gamification system assets
| # | Asset | Spec | Source | Pri |
|---|---|---|---|---|
| F1 | Badge frames (tier: bronze/steel/gold/forge) | SVG, 4 tiers | SV | P0 |
| F2 | Badge artworks (~24) | per achievement, mono+accent | SV/AG | P1 |
| F3 | Map tile kit (terrain, paths, gates) | SVG tiles | SV | P1 |
| F4 | Skill-tree node kit | locked/ready/active/done | SV | P0 |
| F5 | XP bar / progress ring | CSS + token | CODE | P0 |
| F6 | Leaderboard "Floor" row kit | CSS | CODE | P1 |
| F7 | Quest card kit | CSS | CODE | P1 |
| F8 | Streak calendar heat strip | CSS/SVG | CODE | P1 |
| F9 | Boss/checkpoint frames | SVG | SV | P1 |

## G. Data-visualization (Recharts)
| # | Asset | Use | Source |
|---|---|---|---|
| G1 | Chart theme (axes/grid/tooltip) | XP-over-time, mastery % | CODE (tokens) |
| G2 | Sparkline kit | dashboard tiles | CODE |
| G3 | Mastery radial | per-track | CODE |

## H. Typography assets
| # | Asset | Spec | Source |
|---|---|---|---|
| H1 | Inter variable (latin subset) | woff2, self-hosted | FONT |
| H2 | JetBrains Mono variable (latin subset) | woff2, self-hosted | FONT |
| H3 | License/attribution file | OFL notices | CODE |

## I. Marketing / docs templates
| # | Asset | Use | Pri |
|---|---|---|---|
| I1 | Social post template (1:1, 9:16, 16:9) | announcements | P1 |
| I2 | OG/social share image template | web share | P1 |
| I3 | Certificate template | graduates | P1 |
| I4 | Pitch-deck cover + slide kit | B2B/cohorts | P2 |
| I5 | Email header kit | digests | P2 |

## J. Sound & haptics (all off by default)
| # | Asset | Use | Pri |
|---|---|---|---|
| J1 | UI tick / thunk / chime set | feedback | P2 |
| J2 | Haptic map (light/medium/rigid) | mobile feedback | P1 |

## K. Curriculum diagrams (shipped — M6 content)
> Hand/light SVG teaching graphics, theme-aware via `prefers-color-scheme`, loaded as `<img>` from
> `public/content/diagrams/`. Block kind: `{ kind: "diagram"; src; alt; caption? }`.
| # | Asset | Use | Lesson |
|---|---|---|---|
| K1 | `lookup-vs-sample.svg` | lookup table vs probabilistic sampling | t1-m1-l1 |
| K2 | `three-levers.svg` | steer / measure / govern the box | t1-m1-l2 |
| K3 | `permission-gate.svg` | ask · allow · deny gate | t1-m5-l1 |
| K4 | `agent-loop.svg` | read → act → verify → repeat | t1-m6-l2 |

---

## Naming & folder convention (used by `09`)
```
assets/
├─ brand/        logo-primary-h.svg, logo-symbol.svg, monogram.svg, …
├─ app-icons/    android/{mipmap-*} , ios/AppIcon.appiconset/, favicon.ico
├─ icons/        ui/*.svg, tracks/*.svg, gamification/*.svg
├─ illustrations/ hero.svg, empty-*.svg, diagrams/*.svg
├─ lottie/       level-up.json, streak.json, badge.json, …
├─ fonts/        Inter.woff2, JetBrainsMono.woff2, OFL.txt
└─ motifs/       grid.svg, trace.svg
```
Rules: lowercase-kebab; SVG optimized (SVGO, no editor cruft); every raster exported @1x/2x/3x where
relevant; each asset gets a row updated in this inventory with final path + size.

## Budget guardrails (enforced in CI)
- Total Lottie ≤ **1MB**; per-file ≤ **250KB**; prefer CSS for repeats.
- Fonts: Inter + JetBrains Mono latin subsets ≤ **~120KB** combined woff2.
- Icons: SVG, each ≤ **3KB** optimized; tree-shaken per use.
- Raster (illustrations): ≤ **150KB** each @1x, exported only where SVG won't do.
- **No emoji as product iconography** (inconsistent across platforms/offline).
