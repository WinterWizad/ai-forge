<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Project documentation map

- **README.md** — milestone status table + how to run (`.\run-web-app.cmd`, `npm run verify`).
- **Specs (forward-looking):** `ai-forge-product/` · `ai-forge-design/` · `ai-forge-tech/`
  (ADR log is `ai-forge-tech/01-architecture.md` §10 — append, never rewrite).
- **Execution records (what actually shipped):** `docs/milestones/M{n}.md` step reports +
  `docs/evidence/M{n}/` proof packs (playbook §5). Traceability: `ai-forge-tech/08` (☑/◐/☐).
- Work one milestone at a time per `ai-forge-tech/07` loop; always end with evidence written and
  traceability updated. `npm run verify` = eslint → tsc → `node --test src/**/*.test.ts` →
  `npm run validate:content` (asserts the real content catalog) → `npm run audit:a11y` →
  `npm run audit:secrets` → `next build` (then `npm run audit:budget` + post-export secrets scan).
- Shipped APKs live under `output/` (`ai-forge-v<version>-<build>.apk`); alpha path is
  `npm run mobile:android` (`.\gradlew.bat` prefix in PowerShell; MIUI needs one-time on-device
  "Install via USB" allow).
- Component tests use the zero-dep SSR harness `src/test/helpers/ssr.ts` (plain Node cannot
  import `.tsx`) — no renderer, no jsdom, no new deps.
- Content lives in `src/content/` as typed static data (`catalog` = contentVersion + tracks +
  modules). Authoring new modules/lessons must keep `npm run validate:content` green; the schema
  is enforced by `src/content/schema/validator.ts` (density ≤4 lessons/module, minutes 1..8,
  quiz hints/bloom, checkpoint passBar 0.75, lab/verifier contract, `verifiedAt` ≤180d, no URLs,
  no secrets). Node tests import values with explicit `.ts` paths; domain files use `import type`
  only for `@/` aliases.
