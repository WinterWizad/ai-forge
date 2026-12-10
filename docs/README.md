# AI Forge — Documentation Index

Documentation is split into **specs** (what we decided) and **execution records** (what we did and
proved). Keep specs forward-looking and records factual; link them, don't duplicate.

```
AiLevel/
├── README.md                  ← entry point: status, run, doc map
├── ai-forge-product/          ← SPEC · product & curriculum (00–06 + README)
├── ai-forge-design/           ← SPEC · brand & design system (00–10 + README)
├── ai-forge-tech/             ← SPEC · architecture/FR/NFR/data/build/playbook (01–09 + README)
│   └── 01-architecture.md     ← §10 = ADR log (ADR-001…013, append-only)
├── docs/
│   ├── README.md              ← this index
│   ├── milestones/            ← RECORD · one step report per completed milestone
│   │   ├── M1.md              ← persistence + onboarding → first win (web)
│   │   ├── M2.md              ← curriculum engine, map & spine (web)
│   │   ├── M3.md              ← lesson player + practice engine (web)
│   │   ├── M4.md              ← labs, verifier & checkpoint bosses (web)
│   │   ├── M5.md              ← gamification: XP/streak-saves/badges/leaderboard (web)
│   │   ├── M6.md              ← projects ladder + portfolio + capstone kits (web)
│   │   ├── M7.md              ← notifications / lifecycle / a11y categories (web)
│   │   ├── M8.md              ← T2–T7 content (7 tracks · 60 modules · 120 lessons)
│   │   ├── M9.md              ← RC: hardening audits, CI, bundle split, Gemini BYOK
│   │   └── M10.md             ← follow-through: TEST-003, STORE, first APK + device alpha
│   └── evidence/              ← RECORD · proof per milestone
│       ├── M1/…M8/            ← commands, smoke, offline checks, per-milestone facts
│       │   └── screenshots/   ← human-captured golden-path screens
│       ├── M9/
│       │   ├── evidence.md    ← RC chain outputs (159/159, audits, budgets)
│       │   ├── security-facts.txt ← single-egress/isolation/BYOK posture
│       │   └── bundle-facts.txt   ← 26 chunks · largest gz 122.4 KB · total 473.5 KB
│       └── M10/
│           ├── evidence.md    ← 181/181, APK/aapt facts, adb device log
│           ├── apk-path.txt   ← output/ APK path + sha256
│           └── screenshots/   ← 12 real on-device captures (POCO/Android 14)
├── src/                       ← the app (features / lib / content / test)
├── output/                    ← shipped APKs (`ai-forge-v<version>-<build>.apk`)
├── public/                    ← static assets (brand art, favicon)
├── assets/                    ← source icons / shortcuts (not shipped)
└── outputs/                   ← generated art source files (not shipped)
```

## Conventions

- **Spec docs** describe intent; they may be more ambitious than the latest milestone. Execution
  records are the source of truth for *what actually shipped*.
- **Milestone reports** live at `docs/milestones/M{n}.md` and follow the playbook loop
  (Plan → Spec/tests → Build → Verify → Integrate → Accept/Evidence) + Decisions + Caveats + Next.
- **Proof** lives in `docs/evidence/M{n}/` per playbook §5 (`commands.txt`, `screenshots/`,
  `offline-check.txt`, `device-log.txt`, `apk-path.txt`). Prefer appending verified output over
  claims; never disable a test to pass.
- **Decisions** are recorded only once, in the ADR table (`ai-forge-tech/01-architecture.md §10`).
  Referencing an ADR in a report is preferred over re-arguing it.
- **Traceability**: mark verified rows in `ai-forge-tech/08-traceability-matrix.md` alongside each
  milestone (use ☑ verified / ◐ partial / ☐ open) — never silently.