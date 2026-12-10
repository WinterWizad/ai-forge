import type { AcademyProject, CapstoneKit, ContentModule, QuestDef, Track, TrackId } from "@/types";

export interface Catalog {
  contentVersion: string;
  tracks: Track[];
  modules: ContentModule[];
  projects?: AcademyProject[];
  capstoneKits?: CapstoneKit[];
  quests?: QuestDef[];
}

export interface Issue {
  level: "error" | "warning";
  code: string;
  message: string;
}

export const SECRET_RE =
  /(sk-[A-Za-z0-9]{16,}|\bapi[_-]?key\b\s*[:=]\s*['"][A-Za-z0-9]{16,})/i;
const URL_RE = /https?:\/\/[^\s'"]+/i;
const VERSION_RE = /^\d{4}\.(\d{1,2})\.\d+$/;

const DAY_MS = 86_400_000;
export const STALE_WARN_DAYS = 120;
export const STALE_FAIL_DAYS = 180;

const ITEM_KINDS = ["mcq", "order", "classify", "fill"] as const;
const CALLVARIANTS = ["note", "tip", "currentness"] as const;

export function daysSince(date: string): number {
  const t = Date.parse(date);
  if (Number.isNaN(t)) return Number.NaN;
  return (Date.now() - t) / DAY_MS;
}

export function validateCatalog(catalog: Catalog): Issue[] {
  const issues: Issue[] = [];
  const seenModules = new Set<string>();
  const seenLessons = new Set<string>();
  const seenQuizzes = new Set<string>();
  const seenCheckpoints = new Set<string>();
  const seenLabs = new Set<string>();

  if (!VERSION_RE.test(catalog.contentVersion)) {
    issues.push({
      level: "warning",
      code: "version.format",
      message: `contentVersion '${catalog.contentVersion}' should look like YYYY.MM.n`,
    });
  }

  for (const t of catalog.tracks) {
    if (!t.title) issues.push({ level: "error", code: "title.empty", message: `track ${t.id} has no title` });
    for (const p of t.prereqs) {
      if (!catalog.tracks.some((x) => x.id === p)) {
        issues.push({ level: "error", code: "track.prereq", message: `track ${t.id} prereq '${p}' does not exist` });
      }
    }
    for (const mid of t.modules) {
      if (!catalog.modules.some((m) => m.id === mid)) {
        issues.push({ level: "error", code: "module.track", message: `track ${t.id} lists unknown module '${mid}'` });
      }
    }
  }

  const trackById = new Map(catalog.tracks.map((t) => [t.id, t]));
  for (const t of catalog.tracks) {
    if (hasCycle(t.id, catalog.tracks)) {
      issues.push({ level: "error", code: "dag", message: `track DAG has a cycle through ${t.id}` });
    }
  }

  for (const m of catalog.modules) {
    if (seenModules.has(m.id)) {
      issues.push({ level: "error", code: "id.unique", message: `duplicate module id '${m.id}'` });
    }
    seenModules.add(m.id);

    if (!trackById.has(m.trackId)) {
      issues.push({ level: "error", code: "module.track", message: `module ${m.id} references missing track '${m.trackId}'` });
    }
    if (!m.title) issues.push({ level: "error", code: "title.empty", message: `module ${m.id} has no title` });
    if (!m.oneLineArtifactPrompt) {
      issues.push({ level: "error", code: "lesson.artifact", message: `module ${m.id} lacks oneLineArtifactPrompt` });
    }

    if (m.lessons.length > 4) {
      issues.push({ level: "error", code: "module.lessons.max", message: `module ${m.id} has ${m.lessons.length} lessons (>4 density guard)` });
    }
    for (const l of m.lessons) {
      if (seenLessons.has(l.id)) issues.push({ level: "error", code: "id.unique", message: `duplicate lesson id '${l.id}'` });
      seenLessons.add(l.id);
      if (!l.title) issues.push({ level: "error", code: "title.empty", message: `lesson ${l.id} has no title` });
      if (l.minutes < 1 || l.minutes > 8) {
        issues.push({ level: "error", code: "lesson.minutes", message: `lesson ${l.id} minutes=${l.minutes} (must be 1..8)` });
      }
      if (!l.oneLineArtifactPrompt) {
        issues.push({ level: "error", code: "lesson.artifact", message: `lesson ${l.id} lacks oneLineArtifactPrompt (FR-020/021)` });
      }
      for (const b of l.blocks) {
        if (b.kind === "text" && !b.text) issues.push({ level: "error", code: "block.kind", message: `lesson ${l.id} empty text block` });
        if (b.kind === "code" && !b.code) issues.push({ level: "error", code: "block.kind", message: `lesson ${l.id} empty code block` });
        if (b.kind === "callout" && !CALLVARIANTS.includes(b.variant)) {
          issues.push({ level: "error", code: "block.kind", message: `lesson ${l.id} bad callout variant` });
        }
        if (b.kind === "example" && (!b.title || !b.body)) {
          issues.push({ level: "error", code: "block.kind", message: `lesson ${l.id} malformed example block` });
        }
        if (b.kind === "diagram" && (!b.src || !b.alt)) {
          issues.push({ level: "error", code: "block.kind", message: `lesson ${l.id} diagram block needs src and alt` });
        }
        if (b.kind === "diagram" && b.src && !b.src.startsWith("/")) {
          issues.push({ level: "error", code: "block.src", message: `lesson ${l.id} diagram src must be a bundled absolute path (${b.src})` });
        }
      }
    }

    for (const p of m.practices) {
      if (seenQuizzes.has(p.id)) issues.push({ level: "error", code: "id.unique", message: `duplicate practice id '${p.id}'` });
      seenQuizzes.add(p.id);
      validateQuizItem(p, "practice", issues);
    }

    if (m.checkpoint) {
      const c = m.checkpoint;
      if (seenCheckpoints.has(c.id)) issues.push({ level: "error", code: "id.unique", message: `duplicate checkpoint id '${c.id}'` });
      seenCheckpoints.add(c.id);
      if (c.passBar !== 0.75) issues.push({ level: "error", code: "checkpoint.passbar", message: `checkpoint ${c.id} passBar=${c.passBar} (must be 0.75, FR-012)` });
      if (c.items.length < 3) issues.push({ level: "error", code: "checkpoint.items", message: `checkpoint ${c.id} needs >=3 items` });
      if (c.seedPool.length < 3) issues.push({ level: "error", code: "checkpoint.seedpool", message: `checkpoint ${c.id} needs >=3 seeds (FR-051)` });
      if (!c.application || c.application.brief.length === 0) {
        issues.push({ level: "error", code: "checkpoint.application", message: `checkpoint ${c.id} needs a mini-app brief (FR-050)` });
      } else if (!isValidVerifier(c.application.verifier)) {
        issues.push({ level: "error", code: "checkpoint.application", message: `checkpoint ${c.id} mini-app verifier must have regex patterns or be JSON (FR-050)` });
      }
      for (const it of c.items) validateQuizItem(it, "checkpoint", issues);
    }

    if (m.lab) {
      const lab = m.lab;
      if (seenLabs.has(lab.id)) issues.push({ level: "error", code: "id.unique", message: `duplicate lab id '${lab.id}'` });
      seenLabs.add(lab.id);
      if (!["high", "medium", "low"].includes(lab.scaffold)) {
        issues.push({ level: "error", code: "lab.verifier", message: `lab ${lab.id} bad scaffold level` });
      }
      if (lab.brief.length === 0) issues.push({ level: "error", code: "lab.verifier", message: `lab ${lab.id} needs a brief` });
      if (lab.verifier.kind === "regexes" && (lab.verifier.patterns.length === 0 || lab.verifier.patterns.some((p) => !p.re || !p.label))) {
        issues.push({ level: "error", code: "lab.verifier", message: `lab ${lab.id} needs regex verifier patterns` });
      }
      if (lab.requirements.length === 0) issues.push({ level: "error", code: "lab.requirements", message: `lab ${lab.id} needs permission/eval/cost requirements` });
      if (!lab.tradeoffPrompt) issues.push({ level: "error", code: "lab.tradeoff", message: `lab ${lab.id} needs tradeoffPrompt` });
    }

    validateStudy(m.study, m.id, issues);

    const days = daysSince(m.updateNote.verifiedAt);
    if (Number.isNaN(days)) {
      issues.push({ level: "error", code: "note.verifiedAt", message: `module ${m.id} verifiedAt '${m.updateNote.verifiedAt}' is not parseable (FR-100)` });
    } else if (days > STALE_FAIL_DAYS) {
      issues.push({ level: "error", code: "note.stale", message: `module ${m.id} verified ${Math.floor(days)}d ago (>${STALE_FAIL_DAYS}d)` });
    } else if (days > STALE_WARN_DAYS) {
      issues.push({ level: "warning", code: "note.stale", message: `module ${m.id} verified ${Math.floor(days)}d ago (>${STALE_WARN_DAYS}d)` });
    }
  }

  walkStrings(catalog, (s, path) => {
    const isPointerHref = /\.study\.pointers\[\d+\]\.href$/.test(path);
    if (!isPointerHref && URL_RE.test(s)) {
      issues.push({ level: "error", code: "remote.url", message: `remote URL at ${path}: ${s.slice(0, 80)} (NFR-SEC-006)` });
    }
    if (SECRET_RE.test(s)) issues.push({ level: "error", code: "secret", message: `possible secret at ${path} (NFR-SEC-001)` });
  });

  validateProjectsAndKits(catalog, issues);
  validateQuests(catalog, issues);

  return issues;
}

function validateProjectsAndKits(catalog: Catalog, issues: Issue[]): void {
  const projects = catalog.projects;
  if (!projects) return;
  const kits = catalog.capstoneKits ?? [];
  const kitById = new Map(kits.map((k) => [k.id, k]));
  const seen = new Set<string>();
  const capstoneByTrack = new Map<TrackId, string>();

  const KIT_ID_RE = /^kit:t[1-7]-\d{4}q[1-4]$/i;
  const VERSION_Q_RE = /^v\d{4}q[1-4]$/i;

  for (const k of kits) {
    if (!KIT_ID_RE.test(k.id)) {
      issues.push({ level: "error", code: "kit.id", message: `capstone kit '${k.id}' must look like kit:t<track>-YYYYQn (FR-053)` });
    }
    if (!VERSION_Q_RE.test(k.version)) {
      issues.push({ level: "error", code: "kit.version", message: `kit ${k.id} version '${k.version}' must look like vYYYYQn (FR-053)` });
    }
    if (Number.isNaN(Date.parse(k.rotatedOn))) {
      issues.push({ level: "error", code: "kit.rotatedOn", message: `kit ${k.id} rotatedOn '${k.rotatedOn}' is not parseable` });
    }
    if (Number.isNaN(Date.parse(k.verifiedAt))) {
      issues.push({ level: "error", code: "kit.verifiedAt", message: `kit ${k.id} verifiedAt is not parseable (FR-100)` });
    }
    if (k.slos.length === 0) {
      issues.push({ level: "error", code: "kit.slos", message: `kit ${k.id} needs >=1 SLO` });
    }
  }

  for (const p of projects) {
    if (seen.has(p.id)) issues.push({ level: "error", code: "id.unique", message: `duplicate project id '${p.id}'` });
    seen.add(p.id);
    if (!/^P\d+b?$/.test(p.id)) {
      issues.push({ level: "error", code: "project.id", message: `project id '${p.id}' must be P0..P7 (b suffix allowed)` });
    }
    if (!catalog.tracks.some((t) => t.id === p.trackId)) {
      issues.push({ level: "error", code: "project.track", message: `project ${p.id} references missing track '${p.trackId}'` });
    }
    if (p.checklist.length === 0) {
      issues.push({ level: "error", code: "project.checklist", message: `project ${p.id} needs a submission checklist` });
    }
    if (p.rubric.length === 0) {
      issues.push({ level: "error", code: "project.rubric", message: `project ${p.id} needs a self-rubric` });
    } else {
      const total = p.rubric.reduce((sum, r) => sum + r.weight, 0);
      if (Math.abs(total - 1) > 0.01) {
        issues.push({ level: "error", code: "project.rubric", message: `project ${p.id} rubric weights sum to ${total.toFixed(2)} (must be 1.00)` });
      }
    }
    if (p.stage === "capstone") {
      if (!p.capstoneKitId) {
        issues.push({ level: "error", code: "project.kit", message: `capstone ${p.id} must bind a capstone kit (FR-053)` });
      } else if (!kitById.has(p.capstoneKitId)) {
        issues.push({ level: "error", code: "project.kit", message: `capstone ${p.id} references unknown kit '${p.capstoneKitId}'` });
      }
      if (p.prereqModuleIds.length === 0) {
        issues.push({ level: "error", code: "project.prereq", message: `capstone ${p.id} needs prereq modules (FR-052)` });
      }
      const prev = capstoneByTrack.get(p.trackId);
      if (prev) {
        issues.push({ level: "error", code: "project.capstone", message: `track ${p.trackId} has two capstones (${prev}, ${p.id})` });
      }
      capstoneByTrack.set(p.trackId, p.id);
    }
  }
}

function validateQuests(catalog: Catalog, issues: Issue[]): void {
  const quests = catalog.quests;
  if (!quests) return;
  const seen = new Set<string>();
  for (const q of quests) {
    if (seen.has(q.id)) issues.push({ level: "error", code: "id.unique", message: `duplicate quest id '${q.id}'` });
    seen.add(q.id);
    if (q.rewardXp <= 0) {
      issues.push({ level: "error", code: "quest.xp", message: `quest ${q.id} rewardXp must be positive` });
    }
    const hasNeed = Boolean(q.needs) && (q.needs.checkpoints ?? 0) + (q.needs.artifacts ?? 0) + (q.needs.streak ?? 0) + (q.needs.projects ?? 0) > 0;
    if (!hasNeed) {
      issues.push({ level: "error", code: "quest.needs", message: `quest ${q.id} needs at least one proven-outcome criterion` });
    }
  }
}

function validateStudy(
  study: { keyTerms?: Array<{ term?: string; def?: string }>; cheatLines?: string[]; runBook?: string[]; pointers?: Array<{ label?: string; href?: string }> } | undefined,
  moduleId: string,
  issues: Issue[],
): void {
  if (!study) {
    issues.push({ level: "error", code: "module.study", message: `module ${moduleId} needs a study card (key terms, cheat lines, run book, pointers)` });
    return;
  }
  if (!study.keyTerms || study.keyTerms.length < 3) {
    issues.push({ level: "error", code: "module.study", message: `module ${moduleId} study needs >=3 key terms` });
  } else if (study.keyTerms.some((k) => !k.term || !k.def)) {
    issues.push({ level: "error", code: "module.study", message: `module ${moduleId} study key terms need term + def` });
  }
  if (!study.cheatLines || study.cheatLines.length < 2 || study.cheatLines.some((c) => !c)) {
    issues.push({ level: "error", code: "module.study", message: `module ${moduleId} study needs >=2 non-empty cheat lines` });
  }
  if (!study.runBook || study.runBook.length < 1 || study.runBook.some((r) => !r)) {
    issues.push({ level: "error", code: "module.study", message: `module ${moduleId} study needs a run book with >=1 step` });
  }
  if (!study.pointers || study.pointers.length < 1 || study.pointers.length > 4) {
    issues.push({ level: "error", code: "module.study", message: `module ${moduleId} study needs 1..4 pointers` });
  } else {
    for (const p of study.pointers) {
      if (!p.label || !p.href) {
        issues.push({ level: "error", code: "module.study", message: `module ${moduleId} study pointer needs label + href` });
      } else if (!/^https?:\/\/.+/i.test(p.href)) {
        issues.push({ level: "error", code: "module.study", message: `module ${moduleId} study pointer href must be http(s): ${p.href.slice(0, 60)}` });
      }
    }
  }
}

function validateQuizItem(
  it: { id: string; kind: string; prompt: string; options: Array<{ text: string; correct: boolean }>; hints: [string, string]; explode: string; bloom: number },
  scope: string,
  issues: Issue[],
): void {
  const at = `${scope} ${it.id}`;
  if (!ITEM_KINDS.includes(it.kind as (typeof ITEM_KINDS)[number])) {
    issues.push({ level: "error", code: "item.kind", message: `${at} kind '${it.kind}' invalid` });
  }
  if (!it.prompt) issues.push({ level: "error", code: "item.kind", message: `${at} missing prompt` });
  if (!it.options || it.options.length < 2) {
    issues.push({ level: "error", code: "item.options", message: `${at} needs >=2 options` });
  } else {
    const correctCount = it.options.filter((o) => o.correct).length;
    if (correctCount === 0 || correctCount === it.options.length) {
      issues.push({ level: "error", code: "item.options", message: `${at} needs >=1 correct and >=1 wrong option` });
    }
    if (it.options.some((o) => !o.text)) issues.push({ level: "error", code: "item.options", message: `${at} has empty option text` });
  }
  if (!it.hints || it.hints.length !== 2 || it.hints.some((h) => !h)) {
    issues.push({ level: "error", code: "item.hints", message: `${at} needs exactly 2 non-empty hints (FR-032)` });
  }
  if (!it.explode) issues.push({ level: "error", code: "item.kind", message: `${at} missing explode explanation` });
  if (!Number.isInteger(it.bloom) || it.bloom < 1 || it.bloom > 6) {
    issues.push({ level: "error", code: "item.bloom", message: `${at} bloom must be 1..6` });
  }
}

function isValidVerifier(v: { kind: string; patterns?: Array<{ re?: string; label?: string }> }): boolean {
  if (v.kind === "json") return true;
  return v.kind === "regexes" && !!v.patterns && v.patterns.length > 0 && v.patterns.every((p) => !!p.re && !!p.label);
}

function hasCycle(start: TrackId, tracks: Track[]): boolean {
  const byId = new Map(tracks.map((t) => [t.id, t]));
  const on = new Set<TrackId>();
  const done = new Set<TrackId>();
  const dfs = (id: TrackId): boolean => {
    if (done.has(id)) return false;
    if (on.has(id)) return true;
    const t = byId.get(id);
    if (!t) return false;
    on.add(id);
    for (const p of t.prereqs) {
      if (dfs(p)) return true;
    }
    on.delete(id);
    done.add(id);
    return false;
  };
  return dfs(start);
}

function walkStrings(value: unknown, cb: (s: string, path: string) => void, path = "catalog"): void {
  if (typeof value === "string") {
    cb(value, path);
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((v, i) => walkStrings(v, cb, `${path}[${i}]`));
    return;
  }
  if (value && typeof value === "object") {
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      walkStrings(v, cb, `${path}.${k}`);
    }
  }
}

export function assertContentValid(catalog: Catalog): void {
  const issues = validateCatalog(catalog);
  const errors = issues.filter((i) => i.level === "error");
  if (errors.length > 0) {
    const lines = errors.map((e) => `  [${e.code}] ${e.message}`).join("\n");
    throw new Error(`content invalid: ${errors.length} error(s)\n${lines}`);
  }
}