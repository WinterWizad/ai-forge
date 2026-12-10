#!/usr/bin/env node
/**
 * NFR-A11Y-001..004 — static accessibility audit (axe-scan substitute for CI).
 *
 * Scans every .tsx source under src/ for WCAG 2.1 AA critical patterns that
 * can be verified statically and fails the run (exit 1) on any hit:
 *   - <img> without alt
 *   - <button> with no accessible name (no aria-label/title, no text, no alt image)
 *   - <textarea> / text input without a label or aria-label
 *   - <iframe> without title
 * Run with: npm run audit:a11y
 */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const SRC = join(ROOT, "src");

function walk(dir) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(p));
    else if (entry.name.endsWith(".tsx")) out.push(p);
  }
  return out;
}

/** Read a JSX opening tag from '<x' to its closing '>', skipping '=>' and quoted '>'. */
function readTag(src, at) {
  let i = at + 1;
  let quote = null;
  while (i < src.length) {
    const ch = src[i];
    if (quote) {
      if (ch === quote) quote = null;
    } else if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (ch === ">" && src[i - 1] !== "=") {
      return src.slice(at, i + 1);
    }
    i++;
  }
  return src.slice(at, at + 200);
}

function snippet(src, i) {
  const line = src.slice(0, i).split("\n").length;
  const lineStart = src.lastIndexOf("\n", i - 1) + 1;
  const cut = src.slice(lineStart, lineStart + 160).replace(/\s+/g, " ");
  return `line ${line}: …${cut.slice(0, 160)}…`;
}

function innerText(tag) {
  return tag.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function hasAria(attrs) {
  return /\b(?:aria-label|aria-labelledby|title)\s*=\s*(?:["'][^"']+["']|\{[^}]+\})/.test(attrs);
}

const failures = [];

for (const file of walk(SRC)) {
  const src = readFileSync(file, "utf8");
  const rel = `src${file.slice(SRC.length)}`;

  for (const m of src.matchAll(/<img\b/g)) {
    const tag = readTag(src, m.index);
    if (!/alt\s*=\s*(?:["'][^"'>]*["']|\{[^}]+\})/.test(tag)) {
      failures.push(`${rel} — <img> without alt (${snippet(src, m.index)})`);
    }
  }

  for (const m of src.matchAll(/<button\b/g)) {
    const open = readTag(src, m.index);
    const close = src.indexOf("</button>", m.index + open.length);
    const body = src.slice(m.index + open.length, close > -1 ? close : m.index + open.length + 80);
    const hasText = innerText(body).length > 0 || /<img\b[^]*alt\s*=/.test(body);
    if (!hasAria(open) && !hasText) {
      failures.push(`${rel} — <button> has no accessible name (${snippet(src, m.index)})`);
    }
  }

  for (const m of src.matchAll(/<textarea\b/g)) {
    const tag = readTag(src, m.index);
    if (!hasAria(tag)) {
      failures.push(`${rel} — <textarea> without aria-label (${snippet(src, m.index)})`);
    }
  }

  for (const m of src.matchAll(/<input\b/g)) {
    const tag = readTag(src, m.index);
    if (/type\s*=\s*["'](?:checkbox|radio|submit|button|hidden)["']/.test(tag)) continue;
    if (!hasAria(tag)) {
      failures.push(`${rel} — <input> without label/aria-label (${snippet(src, m.index)})`);
    }
  }

  for (const m of src.matchAll(/<iframe\b/g)) {
    const tag = readTag(src, m.index);
    if (!/\btitle\s*=\s*(?:["'][^"']+["']|\{[^}]+\})/.test(tag)) {
      failures.push(`${rel} — <iframe> without title (${snippet(src, m.index)})`);
    }
  }
}

if (failures.length > 0) {
  console.error(`A11Y AUDIT FAILED — ${failures.length} critical finding(s)\n`);
  for (const f of failures) console.error(`  ✖ ${f}`);
  process.exit(1);
}

console.log("a11y audit: 0 critical findings across all src screens");
process.exit(0);