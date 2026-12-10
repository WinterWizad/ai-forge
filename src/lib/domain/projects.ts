import type { AcademyProject, CapstoneKit, QuestDef } from "@/types";

/**
 * M6 domain — project gates, rubric bars, provenance, portfolio (FR-052/053/080).
 * All pure and deterministic: gating reads the live progress snapshot, grading
 * is arithmetic, provenance is a stamped footer, portfolio is derived.
 */

export type ProjectState = "locked" | "ready" | "done";

export interface ProjectAccess {
  passedCheckpoints: string[];
  submitted: string[];
}

export interface ProvenanceInput {
  kitVersion: string | null;
  model: string;
  verifiedAt: string;
}

/** FR-052: a project is done when submitted; ready only once every prereq gate is passed. */
export function projectUnlock(
  project: AcademyProject,
  access: ProjectAccess,
  moduleCheckpoint: (moduleId: string) => string | null,
): ProjectState {
  if (access.submitted.includes(project.id)) return "done";
  const gates = project.prereqModuleIds.map((mid) => moduleCheckpoint(mid));
  const prereqGates = gates.every((c) => c !== null && access.passedCheckpoints.includes(c));
  const prereqProjects = (project.prereqProjectIds ?? []).every((p) =>
    access.submitted.includes(p),
  );
  return prereqGates && prereqProjects ? "ready" : "locked";
}

export interface GradeOutcome {
  overall: number;
  min: number;
  passes: boolean;
  rows: Array<{ criterion: string; weight: number; score: number }>;
}

/** FR-052 bars: overall >= 3.0 AND no criterion < 2.0. */
export function gradeProjectRubic(
  project: AcademyProject,
  scores: Record<string, number>,
): GradeOutcome {
  const rows = project.rubric.map((r) => {
    const raw = scores[r.id];
    const score = Number.isFinite(raw) ? Math.max(1, Math.min(4, Math.round(raw))) : 0;
    return { criterion: r.criterion, weight: r.weight, score };
  });
  const overall = rows.reduce((sum, r) => sum + r.score * r.weight, 0);
  const min = rows.length > 0 ? Math.min(...rows.map((r) => r.score)) : 0;
  const allScored = rows.length === project.rubric.length && rows.every((r) => r.score > 0);
  return { overall, min, passes: allScored && overall >= 3.0 && min >= 2.0, rows };
}

export type SubmitReason = "duplicate" | "locked" | "rubric";
export type SubmitDecision =
  | { ok: true; grade: GradeOutcome }
  | { ok: false; reason: SubmitReason };

/** FR-052: one pure gate — duplicate, prereq gates, then the rubric bar. */
export function evaluateSubmission(
  project: AcademyProject,
  access: ProjectAccess,
  scores: Record<string, number>,
  moduleCheckpoint: (moduleId: string) => string | null,
): SubmitDecision {
  if (access.submitted.includes(project.id)) return { ok: false, reason: "duplicate" };
  if (projectUnlock(project, access, moduleCheckpoint) !== "ready") {
    return { ok: false, reason: "locked" };
  }
  const grade = gradeProjectRubic(project, scores);
  if (!grade.passes) return { ok: false, reason: "rubric" };
  return { ok: true, grade };
}

/** FR-052: provenance footer auto-appended — kit/model/date. */
export function provenanceFooter(p: ProvenanceInput): string {
  const kit = p.kitVersion ? `kit:${p.kitVersion}${KIT_ROTATION_TAG}` : "kit:personal";
  return `${kit} · model:${p.model} · verified:${p.verifiedAt}`;
}

export const KIT_ROTATION_TAG = " (rotates quarterly)";

export interface GraduationBar {
  label: string;
  value: boolean;
}

/** FR-080: graduation bar = deployed + eval story + capstone passed. */
export function portfolioSummary(input: {
  passedCheckpoints: string[];
  modules: Array<{ id: string; trackId: string }>;
  submittedProjects: AcademyProject[];
  kits: CapstoneKit[];
  moduleCheckpoint: (moduleId: string) => string | null;
}): { bars: GraduationBar[]; trackMastery: Record<string, number> } {
  const submitted = input.submittedProjects;
  const capstonePassed = submitted.some((p) => p.stage === "capstone");
  const bars: GraduationBar[] = [
    { label: "Deployed ≥ 1", value: submitted.length > 0 },
    { label: "Eval story present", value: input.passedCheckpoints.length > 0 },
    { label: "Capstone passed", value: capstonePassed },
  ];
  const trackMastery: Record<string, number> = {};
  for (const t of new Set(input.modules.map((m) => m.trackId))) {
    const mods = input.modules.filter((m) => m.trackId === t);
    const passed = mods.filter((m) => {
      const c = input.moduleCheckpoint(m.id);
      return c !== null && input.passedCheckpoints.includes(c);
    }).length;
    trackMastery[t] = mods.length > 0 ? Math.round((passed / mods.length) * 100) : 0;
  }
  return { bars, trackMastery };
}

export interface QuestCounts {
  checkpoints: number;
  artifacts: number;
  streak: number;
  projects: number;
}

export function questDone(q: QuestDef, counts: QuestCounts): boolean {
  return (
    (q.needs.checkpoints ?? 0) <= counts.checkpoints &&
    (q.needs.artifacts ?? 0) <= counts.artifacts &&
    (q.needs.streak ?? 0) <= counts.streak &&
    (q.needs.projects ?? 0) <= counts.projects
  );
}

/** FR-063: a quest's XP is claimed exactly once — fresh = not yet completed. */
export function freshQuestXp(
  questIds: string[],
  completed: string[],
  rewardXp: Record<string, number>,
): { fresh: string[]; xp: number } {
  const fresh = questIds.filter((id) => !completed.includes(id));
  let xp = 0;
  for (const id of fresh) xp += rewardXp[id] ?? 0;
  return { fresh, xp };
}

export interface XpPoint {
  day: string;
  xp: number;
}

/** FR-080: XP-over-time series for the portfolio line chart. */
export function xpTimeline(history: XpPoint[]): XpPoint[] {
  return [...history].sort((a, b) => (a.day < b.day ? -1 : a.day > b.day ? 1 : 0));
}