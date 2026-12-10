# M6 — Projects + portfolio · evidence

> Milestone **M6** (projects ladder, rubric bars, capstone kits, portfolio, quests).
> Report: `docs/milestones/M6.md`.

## Commands

```
npm run verify        # eslint · tsc --noEmit · node --test · validate:content · next build
node --test "src/**/*.test.ts"
```

## Verified facts (re-run in this session, suite still green)

- Test suite: **124/124** at M6 close (14 new `projects.test.ts`); today's full suite is honest
  evidence that the M6 contracts hold alongside all other milestones.
- `validate:content`: `content valid: 2026.09.11 | 60 modules` (exit 0).
- Build: static export succeeds → `/  /_not-found  /preview`.

## Catalog facts

- **9 projects** (P0–P7 + capstone), **7 capstone kits**, **6 quests** — asserted by
  `projects.test.ts` (`FR-052/053: the real catalog has nine projects …`).
- Kit ids match `/^kit:t[1-7]-\d{4}q[1-4]$/i`; kit versions match `/^v\d{4}q[1-4]$/i`; every
  rubric's weights sum to 1.00; bar = **overall ≥ 3.00 AND no criterion < 2.00**.
- Provenance footer stamps kit / version / model `self-reported` / date + rotation tag.

## Smoke (static export)

- P0–P7 appear as a ladder; a project whose checkpoint gates are not all passed renders as a
  dead/locked node (`projectUnlock`).
- Scoring one criterion at 1 or 2 fails the bar and names the offending criterion
  (`min under 2.00 (…)`).
- Submitting a project awards `PROJECT_XP` once; re-submitting the same id is deduped.
- Portfolio graduation bar moves only on submitted artifacts; quest XP claims once
  (`freshQuestXp` / `useQuestSweep` idempotent).

## Artifacts

| Item | Path |
|---|---|
| Domain | `src/lib/domain/projects.ts` |
| Store (persist `ai_forge:projects`) | `src/lib/state/useProjectsStore.ts` |
| UI | `src/features/projects/{ProjectsScreen,ProjectDetailScreen,charts}.tsx` |
| Content | `src/content/projects.ts`, `src/content/quests.ts` |
| Tests | `src/test/projects.test.ts` |

Screens: `docs/evidence/M6/screenshots/` (human-captured ladder + submission + portfolio).