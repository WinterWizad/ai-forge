AI FORGE — Milestone 2 evidence: Curriculum engine, map & spine (web)

Date: 2026-09-22
Scope: content schema + validator (`validate:content`), full T1 seed (6 modules, contentVersion
2026.09.2), unlock DAG + mastery floor (75% best-of), Forge Map + skill tree, smart-next action,
retro/interleave deck assembly (engine). Static web deliverable.

=== commands.txt ===
(trimmed to final green runs; everything below exit 0)

> npm run validate:content
  content valid: 2026.09.2 | 6 modules     (exit 0)

> npm test
  ✔ 49 tests pass
    - 20 domain (unlock 8 · guidance 7 · srs 5)
    - 14 validator (schema conformance + real-catalog clean-seed check)
    - 15 M1 (xp / streak / onboarding)  —  ~1.1s   (exit 0)

> npx eslint .
  warnings 0, errors 0 (exit 0)

> npx tsc --noEmit
  (no output) — exit 0

> npm run build  (Next.js 16.3.5 / Turbopack)
  ✓ Compiled successfully
  ✓ Finished TypeScript
  ✓ Generating static pages (5/5)
  Route (app):
  ┌ ○ /
  ├ ○ /_not-found
  └ ○ /preview
  ○  (Static)  prerendered as static content
  (exit 0)

=== smoke: static export ===
Static bundle re-exported with the Map + guidance code in the client graph:
  out/index.html       exists (AI FORGE shell marker present)
  out/preview/index.html exists
  18 shipped html/js assets in out/
Local HTTP serve bind is blocked by this sandbox's firewall, so the 200-check is
filesystem-level this milestone (html present + shell marker + JS graph built by `next build`).

=== offline-check.txt ===
Web (this milestone): PASS
  - Content is fully bundled: the T1 seed and all curriculum metadata are static TS, compiled
    into `_next/static` — zero runtime fetch, zero remote URLs (validator rejects any
    `http(s)://` in catalog strings).
  - No first-party secrets: validator rejects `sk-[...]`/`api_key=...` patterns; none ship.
  - Map/Home navigation resolves entirely from local store state + bundled catalog.
  - Device/APK airplane-mode pass: N/A this milestone (web deliverable; M9 device acceptance).

=== device-log.txt ===
N/A this milestone — web deliverable on desktop.

=== screenshots/ ===
Human-captured captures for the reviewer: Forge Map (T1 spine), locked-node arms, smart-next
ribbon on Today, gate-open node state. Auto-capture not available this session.

=== apk-path.txt ===
out/ (static web export) — APK lands in a later milestone.

=== seed-facts.txt ===
T1 canonical modules (per ai-forge-product/04):
  t1-m1 What an LLM is (mental, not math)        Phase A · 2 lessons · gate c1
  t1-m2 The agent CLI + session anatomy          Phase A · 2 lessons · gate c2
  t1-m3 Context — the living memory of a session Phase B · 2 lessons · gate c3
  t1-m4 Evals 101 — the first numeric habit      Phase B · 2 lessons · gate c4
  t1-m5 Permissions & the worktree               Phase C · 2 lessons · gate c5
  t1-m6 First deploy (P0 artifact)               Phase C · 2 lessons · gate c6
Every module: 2 practices, checkpoint (passBar 0.75, >=3 items, seedPool >=3), 1 lab (regex
verifier + requirements + tradeoff), fieldNotes, updateNote.verifiedAt = 2026-09-22 (fresh, <120d).
Tracks: 7 DAG (T1 [] -> T2 [T1] -> T3 [T2] -> T4 [T3]; T5,T7 [T4]; T6 [T5]) — acyclic, verified.