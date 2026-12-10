# M7 — Notifications / lifecycle / a11y · evidence

> Milestone **M7** (reminders, lifecycle, a11y categories). Report: `docs/milestones/M7.md`.

## Commands

```
npm run verify        # eslint · tsc --noEmit · node --test · validate:content · next build
node --test "src/**/*.test.ts"
```

## Verified facts (re-run in this session, suite still green)

- Test suite: **140/140** at M7 close (`reminders.test.ts` 7 + `review.test.ts` 2 added);
  today's full suite still proves the M7 contracts (now 159/159 including M9).
- `validate:content`: `content valid: 2026.09.11 | 60 modules` (exit 0).
- Build: static export succeeds.

## Screenshot-verified behavior

- Fresh device: reminders **off by default**, no permission prompt on launch.
- After the **first proven win**, the permission request appears (once) — never on first launch.
- Opt-in + permission + win ⇒ plan = daily streak keeper (+ review nudge exactly when SRS items
  are due; none on a full-review day).
- Kill/relaunch: stores rehydrate (XP/streak/onboarding/artifacts intact).
- Data reset: toggle + OS permission survive; scheduling pauses until the next first win.
- Nudge copy is grammatical at one review ("1 review due" vs "N reviews due").

## Accessibility checks

- Icon-only buttons carry `aria-label`; toggles/chips use `aria-pressed`; textarea labelled;
  form input `htmlFor`-linked + aria-labelled; bundled images have `alt`; frames `title`.
- Repeated through the automated screen audit in M9 (`audit:a11y` → 0 critical findings).

## Artifacts

| Item | Path |
|---|---|
| Reminder engine | `src/lib/domain/reminders.ts` |
| Review deck | `src/lib/domain/srs.ts` + `src/lib/state/useReviewStore.ts` |
| Starter UI/work | screens under `src/features/` (labels, aria, alt) |
| Tests | `src/test/reminders.test.ts`, `src/test/review.test.ts` |

Screens: `docs/evidence/M7/screenshots/` (permission-on-first-win, nudge, US relaunch).