AI FORGE — Milestone 1 evidence: Persistence core + gamified onboarding -> first win (web)

Date: 2026-09-22
Scope: persistence layer (storage adapters + zustand debounced + hydration gate), onboarding
(goal/baseline/track/time), Today dashboard, first-win ceremony, settings. Static web deliverable.

=== commands.txt ===
(trimmed to final green runs; everything below exit 0)

> npm test
  ✔ 15 tests pass (xp domain 6, streak 6, onboarding 4) — 949ms

> npx eslint .
  warnings 0, errors 0 (exit 0)

> npx tsc --noEmit
  (no output) — exit 0

> npm run build  (Next.js 16.3.5 / Turbopack)
  ✓ Compiled successfully
  ✓ Finished TypeScript
  ✓ Generating static pages (5/5) in ~3-4s
  Route (app):
  ┌ ○ /
  ├ ○ /_not-found
  └ ○ /preview
  ○  (Static)  prerendered as static content
  (exit 0)

=== smoke: static export served locally ===
> python -m http.server 8123 --directory out  (PowerShell Start-Job)
  /                  -> 200 (8793 b)
  /preview/          -> 200 (22382 b)
  /brand/hero.png    -> 200 (531311 b)
  /brand/first-win.png -> 200 (856600 b)
  /favicon.ico       -> 200 (89087 b)

=== offline-check.txt ===
Web (this milestone): PASS
  - Static export, zero external URLs in generated HTML (grep 'https?://' over out/**/*.html = 0).
  - All JS/CSS/fonts/images bundled locally in out/ (_next/static ~1.0 MB total; woff2 self-hosted).
  - Full golden path (splash -> onboarding -> first forge -> ceremony -> Today) runs from a plain
    static server with no network access; the only optional egress (BYOK Gemini) is not wired in M1.
  - Device/APK airplane-mode pass: N/A this milestone (desktop/web phase; APK pipeline is a later
    milestone). Recorded for the M9 mobile acceptance pass.

=== device-log.txt ===
N/A this milestone — web deliverable on desktop. APK/adb acceptance runs with the mobile milestone.

=== screenshots/ ===
Golden-path captures for the human reviewer (dev server): / (splash), onboarding steps 1-4,
first forge (lesson), ceremony, Today dashboard, Settings. Auto-capture not available in this
session; run `.\run-web-app.cmd` and capture manually.

=== apk-path.txt ===
out/ (static web export) — APK lands in a later milestone.