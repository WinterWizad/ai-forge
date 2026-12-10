# AI Forge — 05: Content Architecture

> How curriculum content is authored, validated, versioned, bundled, and kept "current" — the
> bridge between the product reports' curriculum and the running app.

---

## 1. Principle: content is data, not code
Content lives in `content/` as typed TS/JSON and is **imported at build time**. Adding a module,
lesson, practice, lab, or badge must never require a change in `src/features/**` (NFR-MAINT-001).
The UI renders whatever the schema describes. This keeps the curriculum team unblocked from the
engineering team (and lets the opencode agent generate content deterministically).
Content and assets are **bundled at build time and shipped inside the app** — the app never fetches
content, fonts, images, or Lottie from the network (self-contained core, `01` §1/§6). Content may
*describe* external resources in prose (e.g., a doc URL in a field note) but never loads them at
runtime. The only runtime egress permitted anywhere is the optional user-supplied Gemini call
(FR-006), whose prompt templates live in `content/` but whose execution is off unless a key is set.

## 2. Directory layout
```
content/
├─ index.ts                # registry: exports tracks, lookups by id
├─ tracks/
│  ├─ t1-foundations.ts
│  ├─ t2-prompt-context.ts
│  ├─ t3-llm-apps.ts
│  ├─ t4-agentic-ai.ts     # flagship (Report 03)
│  ├─ t5-ml.ts
│  ├─ t6-dl.ts
│  └─ t7-fde.ts
├─ shared/
│  ├─ badges.ts            # badge defs (rule fns)
│  ├─ quests.ts            # side-quests (math bridge, tooling, field notes)
│  ├─ xp.ts                # XP table + level curve params
│  └─ kits/                # capstone kits (kit:v2026Q3/…)
├─ assets/lottie/*.json    # loop visualizer, badges, level-up
└─ schema/validator.ts     # content conformance checks (Report 04 §6)
```

## 3. Authoring rules (content team contract)
1. **Recipe conformance** (Report 02 §3): every module has lessons + practices + lab + checkpoint,
   and its phase (A–E) is declared.
2. **≤4 lessons per module** (density guard, Report 02 §6).
3. **Every lesson ≤8 minutes**; each ends with `oneLineArtifactPrompt` (FR-020/021).
4. **Every lab carries** `scaffold`, `verifier`, `requirements`, `tradeoffPrompt` (FR-040..042).
5. **Every item carries** `bloom` and (for 25% retro decks) `retroTrack` (FR-013).
6. **Every module carries** `fieldNotes[]` + `updateNote` with `verifiedAt`/`against` (FR-022/100).
7. **Every capstone** binds a `CapstoneKit` with `version`/`rotatedOn` (FR-053).
8. **No prose in components** — all copy is in content/i18n (NFR-L10N-001).

## 4. Content validator (`npm run validate:content`) — the CI gate
Pure TS script (runs under `node --test` too) that asserts:
| Check | Failure |
|---|---|
| Track DAG is acyclic; all `prereqs` exist | build fails |
| Module ids unique; ordered lesson refs resolve | build fails |
| ≤4 lessons/module; lesson minutes ≤8 | build fails |
| Labs have verifier + requirements + tradeoff | build fails |
| Items have variants + hints + bloom; retro mix computable | build fails |
| updateNote.verifiedAt present & parseable date | build fails |
| Capstone kit version present; rubric weights sum to 1.0 | build fails |
| Lottie asset total ≤1MB; no asset missing | build fails |
| No runtime-loadable remote URLs in content/assets (only the single allowed Gemini endpoint constant) | build fails (NFR-SEC-006) |
| No hardcoded secret-like strings (NFR-SEC-001); Gemini key never present in content | build fails |
| **Stale content**: `verifiedAt` older than 120 days → warning; older than 180 → fail | refresh cadence (NFR-MAINT-002) |

## 5. Versioning & the "current-update" promise (Report 01 §7, 02 §8, 05 §8)
- `contentVersion` (e.g., `2026.09.1`) lives in `content/index.ts`, exported to `meta`.
- Every module's `updateNote` shows: **"verified against <framework/model version> on <date>"**.
- The app surfaces a small "Updated <date>" footer on module pages (FR-100) and a "what changed in
  the field this month" card in the weekly digest (Report 05 §5).
- **Quarterly refresh runbook** (ops):
  1. Bump `verifiedAt` after re-checking against live docs.
  2. Update `whatChanged` when an API/model/protocol moved.
  3. Bump `contentVersion`; ship release; learner sees "Updated" badges only where content changed.
- Capstone kits rotate quarterly (`kit:v2026Q3` → `v2026Q4`), old kits retained for provenance.

## 6. Rendering contract (how content becomes screens)
| Content | Rendered by |
|---|---|
| Track/module/lesson | `features/map`, `features/lesson` |
| PracticeItem / Checkpoint | `features/practice`, `features/checkpoint` |
| Lab | `features/lab` |
| Project/CapstoneKit/Rubric | `features/project`, `features/portfolio` |
| Badge/Quest/XP | `features/gamification` |
| FieldNote/UpdateNote | `features/lesson` + digest |

No screen hardcodes curriculum names; all labels come from content or i18n.

## 7. Content authoring workflow for the opencode agent
1. Read the product report for the track (e.g., Report 03 for T4).
2. Generate `content/tracks/tN-*.ts` from the module inventory using the schema (Report 04).
3. Run `npm run validate:content`; fix until green.
4. Add/point `content/schema` fixtures for any new verifier kind.
5. Add a content snapshot test so the track's graph can't silently change (NFR-MAINT-001).
6. Only then wire screens if a new *element type* was introduced (rare).

## 8. Seed-content scope by milestone (aligns with Report 06 §9)
| Milestone | Content seeded |
|---|---|
| M1 | T1 full (6 modules) + P0 project + badges/quests skeleton |
| M2 | T2 + P1/P1b + retro decks + checkpoint variants |
| M3 | T3 + P2 + capstone kit v1 |
| M4 | T4 (flagship, Report 03) + P3/P4 + kits |
| M5 | T5–T7 module maps at content level (screens reused) |
| Ongoing | quarterly `verifiedAt` refresh + kit rotation |

## 9. Localization readiness (NFR-L10N-001)
- User-facing strings externalized to `i18n/en.json` (keys), with content metadata separated from
  copy where feasible. English-first; structure permits translation without code changes.