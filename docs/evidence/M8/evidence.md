# M8 — T2–T7 content · evidence

> Milestone **M8** (7-track content, no feature-code change). Report: `docs/milestones/M8.md`.

## Commands

```
npm run validate:content
npm run verify
```

## Verified facts (re-run in this session)

- `validate:content` → `content valid: 2026.09.11 | 60 modules` (exit 0) — zero errors on the
  real seeded catalog.
- Full suite stays at the M7 totals (140) with no feature-code change — an independent proof of
  MAINT-001 (add content, not code).
- Static export builds and the Map renders all seven tracks from the catalog.

## Module counts (per track, from the living catalog)

```
T1 AgenticAI  6 modules
T2 Delivery    8 modules
T3 Products    8 modules
T4 Systems    10 modules
T5 Reasoning  10 modules
T6 Learning    8 modules
T7 Business   10 modules
─────────────
TOTAL        60 modules · 120 lessons · 7 tracks
```

## Content conformance highlights

- Every checkpoint: passBar 0.75, ≥3 items, ≥3 seeds, required mini-app + valid verifier.
- Every module: ≤4 lessons, ≤8 min/lesson, artifact prompts, study cards (diagram `src`+`alt`),
  <4 practice density, Bloom 1–6 per item.
- Zero remote URLs in content (https study pointers whitelisted by schema).
- Retro-track tags feed the SRS 25%±5% band from due *and* pool items.

## Audits

Per-track readable audits committed at repo root: `T1-content-audit.md` … `T7-content-audit.md`.

Screens: `docs/evidence/M8/screenshots/` (map showing all 7 tracks).