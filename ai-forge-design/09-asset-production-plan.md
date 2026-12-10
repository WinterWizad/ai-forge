# AI Forge — 09: Asset Production Plan

> How each asset in `04` gets made, in what order, with what tools, and how it lands in the repo.
> Optimized for the self-contained constraint (bundled, offline) and the bundle budgets.

---

## 1. Toolchain
| Need | Tool | Notes |
|---|---|---|
| Raster illustration / app icon art | **Agnes** (`OpenAgnes-Image/scripts/generate.py`) | Prompt in English; then vectorize/clean; audit palette against tokens |
| Vector cleanup / final marks | **SVG hand-authoring + SVGO** | Logos/icons authored as clean SVG, not traced rasters where possible |
| PNG→ICO / platform exports | **Pillow (Python 3.12)** | `make_icon.py` pattern already used for `ailevel.ico` |
| Fonts | **Inter + JetBrains Mono** (OFL) | Self-host woff2 latin subsets |
| Lottie | **Lottie authoring / CSS fallback** | Only for ≤7 ceremonies; budget-checked |
| Audio | External/audio tool | Off by default; P2 |
| Optimization/audit | **SVGO, pngquant/oxipng, size-limit** | Enforced in CI |

**Prompt discipline for Agnes:** always include the token palette (off-white `#fbfbf8`, ink `#000000`, single accent `#ff5229`, hairline `#e5e5e5`), style "technical line art / schematic / editorial-engineering", and "no text, no watermark". Audit output; regenerate if palette drifts.

## 2. Production phases (aligned to milestones)
| Phase | Assets | Milestone | Method |
|---|---|---|---|
| **P0 — Brand core** | A1–A7, B1–B3, B5–B7, H1–H3, C1–C5, D1, D3, D5, E1, E3, E7, F1, F4, F5 | M1–M2 | SVG author + Agnes for hero/D5 |
| **P1 — Learning & map** | C6, D2, D4, D6, E2, E4, E5, E6, E8, F2, F3, F6–F9, G1–G3, I1–I3, J2, B4, B8 | M3–M5 | SVG + CSS motion + Agnes for empty states |
| **P2 — Polish & marketing** | A9, E9, D7, I4–I5, J1, remaining store assets | M6+ | Lottie/audio/marketing |

## 3. Folder & naming (final)
```
public/
├─ brand/         logo-primary-h.svg, logo-stacked.svg, logo-symbol.svg, monogram.svg, logo-mono-{black,white,orange}.svg
├─ app-icons/     android/{mipmap-mdpi..xxxhdpi}/, ios/AppIcon.appiconset/, favicon.ico, notification.svg
├─ icons/         ui/<name>.svg, tracks/t1..t7.svg, gamification/<name>.svg
├─ illustrations/ hero.svg, empty-<state>.svg, diagrams/<name>.svg
├─ lottie/        level-up.json, badge.json, streak.json, gate.json, ghost.json
├─ fonts/         Inter.woff2, JetBrainsMono.woff2, OFL.txt
└─ motifs/        grid.svg, trace.svg
```
Rules: lowercase-kebab; SVG optimized; raster @1x/2x/3x only when SVG impossible; every asset logged back into `04` with path + final size.

## 4. Budgets (CI-enforced)
| Category | Budget |
|---|---|
| Lottie total | ≤ 1MB; per file ≤ 250KB |
| Fonts (both, latin subset) | ≤ ~120KB woff2 combined |
| Icons | ≤ 3KB each optimized; tree-shaken |
| Illustrations (raster) | ≤ 150KB each @1x |
| JS bundle | ≤ 260KB (tech doc 06) |
`size-limit` + a custom asset-size check fail the build on breach.

## 5. Naming the initial icon (already produced)
- Existing: `assets/icon-raw.png` (1024²), `ailevel-512.png`, `ailevel.ico` (16–256) — Agnes/Mistral style.
- Plan: promote to `public/brand/logo-symbol.svg` by **re-authoring the anvil+spark as vector** (cleaner at small sizes than a traced raster), keep the raster as the Play Store 512 master.
- Android adaptive icon: foreground = symbol in 66% safe zone; background = solid `--bg` (light) / `--surface-0` (dark) with faint grid.

## 6. Theme & platform export matrix
| Asset | Light | Dark | Android | iOS | Web |
|---|---|---|---|---|---|
| App icon | ✓ | ✓ (adaptive bg) | ✓ | ✓ | ✓ (favicon) |
| Splash | ✓ | ✓ | ✓ | ✓ | – |
| Empty states | ✓ | ✓ (tokens) | ✓ | ✓ | ✓ |
| OG/share | ✓ | – | – | – | ✓ |
Prefer **token-driven** rendering (one asset, themed at runtime) over duplicated light/dark files wherever possible.

## 7. Accessibility of assets
- Decorative images `alt=""`; informative images get meaningful `alt`.
- No text inside images (except logo lockups); no color-only meaning in charts/icons.
- Lottie: provide a static poster frame for reduced-motion; never autoplay loops.

## 8. Governance & refresh
- **Design tokens are the source of truth**; asset colors are derived, never hard-coded.
- **Currentness pass:** each release, re-check diagrams/screenshots for stale version stamps; log "verified against" dates.
- **Change control:** new asset → add row to `04` + token check + budget check → PR.
- **Definition of done (asset):** correct tokens · optimized within budget · a11y alt/poster · both themes · logged in inventory · committed under the naming convention.

## 9. First batch to produce (immediately actionable)
1. Vector `logo-symbol.svg` (anvil+spark) + horizontal/stacked lockups (A1–A4).
2. Android adaptive + legacy icon exports (B1–B3) from the symbol.
3. Splash (light/dark) + favicon (B5–B6).
4. Core UI icon set C1–C5 (start from Lucide, customize gamification/track glyphs).
5. Hero (D1) + first-win art (D5) + onboarding illustrations (D3) via Agnes, audited.
6. Lottie: spark strike (E1), streak flame (E3), loading pulse (E7 as CSS).
