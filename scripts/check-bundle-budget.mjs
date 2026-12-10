#!/usr/bin/env node
/**
 * NFR-PERF-001..004 — bundle budget guard for CI.
 *
 * Measures the static export under out/_next/static/chunks and fails the run
 * if the largest single chunk (gzip) or total JS (gzip) exceeds budget.
 * All route screens are lazy-loaded (next/dynamic), so growth beyond budget
 * signals accidental coupling (e.g. recharts/lottie pulled into the entry).
 *
 * Run (after `next build`): npm run audit:budget
 */

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

const CHUNKS = join(process.cwd(), "out", "_next", "static", "chunks");
const LARGEST_GZ_BUDGET = 300 * 1024; // per-route chunk
const TOTAL_GZ_BUDGET = 700 * 1024; // whole offline app
const WARN_AT = 0.85;

try {
  readdirSync(CHUNKS);
} catch {
  console.error("bundle audit: out/ export missing — run `npm run build` first");
  process.exit(1);
}

const rows = readdirSync(CHUNKS)
  .filter((f) => f.endsWith(".js"))
  .map((f) => {
    const raw = readFileSync(join(CHUNKS, f));
    return { name: f, raw: raw.length, gz: gzipSync(raw).length };
  })
  .sort((a, b) => b.gz - a.gz);

const largest = rows[0];
const total = rows.reduce((s, r) => s + r.gz, 0);

const fmt = (n) => `${(n / 1024).toFixed(1)} KB`;

console.log(`bundle audit: ${rows.length} chunks · total gz ${fmt(total)} · largest gz ${fmt(largest.gz)}`);
for (const r of rows.slice(0, 6)) console.log(`  ${fmt(r.gz).padStart(8)}  gz  ${r.name}`);

const problems = [];
if (largest.gz > LARGEST_GZ_BUDGET) problems.push(`largest chunk ${fmt(largest.gz)} exceeds ${fmt(LARGEST_GZ_BUDGET)}`);
if (total > TOTAL_GZ_BUDGET) problems.push(`total gz ${fmt(total)} exceeds ${fmt(TOTAL_GZ_BUDGET)}`);

if (total > TOTAL_GZ_BUDGET * WARN_AT || largest.gz > LARGEST_GZ_BUDGET * WARN_AT) {
  console.warn(`bundle audit: approaching budget (${fmt(total)}/${fmt(TOTAL_GZ_BUDGET)}, ${fmt(largest.gz)}/${fmt(LARGEST_GZ_BUDGET)})`);
}

if (problems.length > 0) {
  console.error(`BUNDLE AUDIT FAILED\n  - ${problems.join("\n  - ")}`);
  process.exit(1);
}

console.log(`bundle audit: within budget (${fmt(largest.gz)} ≤ ${fmt(LARGEST_GZ_BUDGET)} · ${fmt(total)} ≤ ${fmt(TOTAL_GZ_BUDGET)})`);
process.exit(0);