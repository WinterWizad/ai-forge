#!/usr/bin/env node
/**
 * NFR-SEC-001..005 — secret scanner for CI.
 *
 * Scans the repository (src, scripts, docs, public, root configs) plus the
 * generated static export (out/) for real credential fingerprints and for
 * inline secret assignments in committed source.
 *
 * Local env mounts (`.env`, `.env.*.local`) are gitignored and are the
 * sanctioned place for the user's own BYOK key — keys there are expected and
 * skipped. Every other file fails the run on any hit, so a real key can never
 * be committed or accidentally bundled.
 *
 * Run with: npm run audit:secrets
 */

import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = process.cwd();
// "test" is skipped: src/test is sanctioned fake-credential fixtures for the
// scrub/PII unit suite; the values there are proven fake by the tests themselves.
const SKIP_DIRS = new Set(["node_modules", ".next", ".git", ".flutter-plugins", "coverage", "android", "ios", "test"]);
const SKIP_FILES = new Set([".prettierrc", "package-lock.json", "pnpm-lock.yaml", "yarn.lock"]);

const PATTERNS = [
  [/AIza[0-9A-Za-z_-]{35}/, "Google/Gemini API key"],
  [/\b(sk-[A-Za-z0-9]{20,})(?![\w-])/, "OpenAI-style key"],
  [/\b(AKIA[0-9A-Z]{16})/, "AWS access key id"],
  [/\b(ghp_[0-9A-Za-z]{36})/, "GitHub PAT"],
  [/\b(xox[baprs]-[0-9A-Za-z-]{10,})/, "Slack token"],
  [/\b(gsk_[A-Za-z0-9]{20,})/, "Groq key"],
];

// apiKey/secret/passwd — any length; bare "token" only if the value is long enough
// to be a real credential (framework internals emit short `token:"…"` strings).
const ASSIGNMENT = new RegExp(
  String.raw`\b(?:api[_-]?key|apikey|secret|passwd)\b\s*[:=]\s*["'][A-Za-z0-9_!\-.]{12,}["']|` +
    String.raw`\btoken\b\s*[:=]\s*["'][A-Za-z0-9_!\-.]{24,}["']`,
  "i",
);

function isLocalEnv(basename) {
  return basename === ".env" || basename.endsWith(".local");
}

function walk(dir) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const p = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(p));
    else if (!SKIP_FILES.has(entry.name) && entry.name.includes(".") && !/.png$|.ico$|.svg$|.jpg$|.woff2?$/.test(entry.name)) out.push(p);
  }
  return out;
}

const failures = [];
const targets = walk(ROOT);
if (!existsSync(join(ROOT, "out"))) console.log("secrets scan: no out/ export present — build produces it");

for (const f of targets) {
  if (f.includes("node_modules") || f.includes(".next") || f.includes(".git")) continue;
  if (f.includes("android") || f.includes("ios")) continue;
  const rel = relative(ROOT, f).replace(/\\/g, "/");
  const basename = rel.split("/").pop();
  if (isLocalEnv(basename)) continue;

  const text = readFileSync(f, "utf8");
  for (const [re, label] of PATTERNS) {
    const m = text.match(re);
    if (m) failures.push(`${rel} — ${label} fingerprint: ${m[0].slice(0, 12)}…`);
  }
  const lines = text.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    if (ASSIGNMENT.test(lines[i])) {
      failures.push(`${rel}:${i + 1} — inline secret assignment suspected: ${lines[i].trim().replace(/"([^"]{8}).*"/, (_, head) => `"${head}…"`).slice(0, 120)}`);
    }
  }
}

if (failures.length > 0) {
  console.error(`SECRETS AUDIT FAILED — ${failures.length} finding(s)\n`);
  for (const f of [...new Set(failures)]) console.error(`  ✖ ${f}`);
  process.exit(1);
}

console.log(`secrets audit: clean across ${targets.length} files`);
process.exit(0);