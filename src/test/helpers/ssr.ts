/**
 * TEST-003 — zero-dependency SSR harness for component tests.
 *
 * Plain Node cannot import `.tsx` (no JSX transform) and the repo ships no
 * test renderer by design (offline-first, no extra weight). This helper
 * transpiles a component module with the repo's own `typescript` devDependency
 * (react-jsx, ESM output), rewrites bare imports to absolute file URLs via
 * createRequire resolution, and imports the result from a tmpdir cache that
 * lives outside the repo (so the secrets scanner never sees generated files).
 *
 * Only pure presentational modules are loadable here: anything importing the
 * `@/` alias or browser-only stores will fail resolution, which is itself a
 * useful seam — tested components must stay dependency-light.
 */
import { createRequire } from "node:module";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { createHash } from "node:crypto";
import { JsxEmit, ModuleKind, ScriptTarget, transpileModule } from "typescript";

const ROOT = process.cwd();
const requireRoot = createRequire(join(ROOT, "package.json"));
const CACHE = join(tmpdir(), "ai-forge-ssr");

function resolveBare(spec: string): string {
  return pathToFileURL(requireRoot.resolve(spec)).href;
}

export async function importTsx<T>(relPath: string): Promise<T> {
  const abs = resolve(ROOT, relPath);
  const source = readFileSync(abs, "utf8");
  const digest = createHash("sha1").update(source).digest("hex").slice(0, 12);
  const { outputText } = transpileModule(source, {
    compilerOptions: {
      jsx: JsxEmit.ReactJSX,
      target: ScriptTarget.ESNext,
      module: ModuleKind.ESNext,
    },
    fileName: abs,
  });
  const rewritten = outputText.replace(
    /(from\s*["'])([^"']+)(["'])/g,
    (m: string, pre: string, spec: string, post: string) => {
      if (spec.startsWith(".") || spec.startsWith("file:") || spec.startsWith("node:")) return m;
      return `${pre}${resolveBare(spec)}${post}`;
    },
  );
  const tmp = join(CACHE, `${relPath.replace(/[^a-z0-9]+/gi, "_")}.${digest}.mjs`);
  mkdirSync(dirname(tmp), { recursive: true });
  writeFileSync(tmp, rewritten);
  return (await import(pathToFileURL(tmp).href)) as T;
}
