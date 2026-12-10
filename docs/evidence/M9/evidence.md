# M9 — RC · evidence

> Milestone **M9** (hardening, audits, CI, bundle split, optional Gemini BYOK).
> Report: `docs/milestones/M9.md`.

## Full chain (re-run this session — verbatim output heads)

```
npm run verify
  eslint ............... 0 errors, 0 warnings
  tsc --noEmit ......... clean
  node --test .......... 159/159 pass
  validate:content ..... content valid: 2026.09.11 | 60 modules
  audit:a11y ........... 0 critical findings across all src screens
  audit:secrets ........ clean across (source) files
  next build ........... ✓ static export: /  /_not-found  /preview
npm run audit:budget
npm run audit:secrets   (post-export scan of out/)
```

## Audit outputs (live, this session)

```
a11y audit: 0 critical findings across all src screens

secrets audit: clean across 218 files        (source, pre-build)

bundle audit: 26 chunks · total gz 473.5 KB · largest gz 122.4 KB
  122.4 KB  gz  2s9rw_vzp2cc0.js
  102.9 KB  gz  28nzzv4rfkg1x.js
   69.9 KB  gz  27t_qfc-3_lzs.js
   46.1 KB  gz  2foqqp6c19j5x.js
   38.7 KB  gz  0cz1d0mv5g_q7.js
    9.0 KB  gz  3j3mk4kjsbr_l.js
bundle audit: within budget (122.4 KB ≤ 300.0 KB · 473.5 KB ≤ 700.0 KB)
```

Post-build re-scan of the exported `out/`: `secrets audit: clean across 218 files`.

## LLM test evidence (live, this session)

```
node --test src/test/llm.test.ts
  19 tests · 19 pass
  includes: fault injection (offline/401/403/429/5xx/timeout/abort), scrubber,
  region gate, service parity (zero outbound), cache replay, daily budget clamp,
  SEC-006 single-egress verb test, core-isolation contract, storage-key/never-logged contract
```

## Security facts — see `security-facts.txt`; bundle facts — see `bundle-facts.txt`

Screens: `docs/evidence/M9/screenshots/` (Settings · AI ASSIST with masked key + consent +
region note; ProjectDetail draft reading; Practice explain-my-mistake).