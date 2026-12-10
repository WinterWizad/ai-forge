# Contributing

AI Forge is currently a solo-built project and is not accepting unsolicited feature PRs. Small fixes, documentation corrections, and accessibility reports are welcome.

## Before opening a PR

1. Run `npm run verify`.
2. Keep content changes inside `src/content/` and run `npm run validate:content`.
3. Add or update tests for behavior changes.
4. Update the relevant milestone/evidence record when a change affects a documented claim.
5. Do not commit secrets, APKs, build output, or `node_modules`.

## Commit style

Use conventional commit prefixes: `feat:`, `fix:`, `docs:`, `test:`, `chore:`.
