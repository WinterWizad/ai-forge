import type { TrackId } from "@/types";
import type { Catalog } from "./schema/validator";
import { t1Modules } from "./tracks/t1.ts";
import { t2Modules } from "./tracks/t2.ts";
import { t3Modules } from "./tracks/t3.ts";
import { t4Modules } from "./tracks/t4.ts";
import { t5Modules } from "./tracks/t5.ts";
import { t6Modules } from "./tracks/t6.ts";
import { t7Modules } from "./tracks/t7.ts";
import { PROJECTS, CAPSTONE_KITS } from "./projects.ts";
import { QUESTS } from "./quests.ts";

export type { LessonBlock, Lesson, ContentModule, Track } from "@/types";
export { PROJECTS, CAPSTONE_KITS, KIT_ROTATION_NOTICE } from "./projects.ts";
export { QUESTS } from "./quests.ts";

export const contentVersion = "2026.09.11";

export const tracks: Catalog["tracks"] = [
  {
    id: "T1",
    title: "AI Foundations",
    short: "Foundations",
    glyph: "▚",
    colorKey: "brand",
    phase: "core",
    estWeeks: 3,
    prereqs: [],
    graduationBar: "demo an agent CLI without hand-holding",
    jobSignal: "Foundations for any further track",
    modules: ["t1-m1", "t1-m2", "t1-m3", "t1-m4", "t1-m5", "t1-m6"],
  },
  {
    id: "T2",
    title: "Prompt & Context",
    short: "Prompting",
    glyph: "◨",
    colorKey: "sky",
    phase: "core",
    estWeeks: 3,
    prereqs: ["T1"],
    graduationBar: "restructure a 2k-token prompt into steerable parts",
    jobSignal: "Prompt Engineer",
    content: true,
    modules: ["t2-m1", "t2-m2", "t2-m3", "t2-m4", "t2-m5", "t2-m6", "t2-m7", "t2-m8"],
  },
  {
    id: "T3",
    title: "LLM Applications",
    short: "LLM Apps",
    glyph: "◫",
    colorKey: "lime",
    phase: "core",
    estWeeks: 3,
    prereqs: ["T2"],
    graduationBar: "ship an eval-backed LLM feature end to end",
    jobSignal: "LLM Application Engineer",
    content: true,
    modules: ["t3-m1", "t3-m2", "t3-m3", "t3-m4", "t3-m5", "t3-m6", "t3-m7", "t3-m8"],
  },
  {
    id: "T4",
    title: "Agentic AI",
    short: "Agentic",
    glyph: "◆",
    colorKey: "amber",
    phase: "core",
    estWeeks: 5,
    prereqs: ["T3"],
    graduationBar: "deploy a gated multi-tool agent",
    jobSignal: "Agentic AI Engineer",
    flagship: true,
    content: true,
    modules: ["t4-m1", "t4-m2", "t4-m3", "t4-m4", "t4-m5", "t4-m6", "t4-m7", "t4-m8", "t4-m9", "t4-m10"],
  },
  {
    id: "T5",
    title: "Machine Learning",
    short: "ML",
    glyph: "▲",
    colorKey: "violet",
    phase: "branch",
    estWeeks: 5,
    prereqs: ["T4"],
    graduationBar: "train and baby-sit one small network",
    jobSignal: "ML Engineer",
    content: true,
    modules: ["t5-m1", "t5-m2", "t5-m3", "t5-m4", "t5-m5", "t5-m6", "t5-m7", "t5-m8", "t5-m9", "t5-m10"],
  },
  {
    id: "T6",
    title: "Deep Learning",
    short: "DL",
    glyph: "⬡",
    colorKey: "teal",
    phase: "branch",
    estWeeks: 5,
    prereqs: ["T5"],
    graduationBar: "reproduce a paper's training curve at toy scale",
    jobSignal: "Deep Learning Engineer",
    content: true,
    modules: ["t6-m1", "t6-m2", "t6-m3", "t6-m4", "t6-m5", "t6-m6", "t6-m7", "t6-m8"],
  },
  {
    id: "T7",
    title: "Forward-Deployed Eng",
    short: "FDE",
    glyph: "⬢",
    colorKey: "rose",
    phase: "branch",
    estWeeks: 4,
    prereqs: ["T4"],
    graduationBar: "deploy a client metric and read it in data",
    jobSignal: "Forward-Deployed Engineer",
    content: true,
    modules: ["t7-m1", "t7-m2", "t7-m3", "t7-m4", "t7-m5", "t7-m6", "t7-m7", "t7-m8", "t7-m9", "t7-m10"],
  },
];

export const modules: Catalog["modules"] = [...t1Modules, ...t2Modules, ...t3Modules, ...t4Modules, ...t5Modules, ...t6Modules, ...t7Modules];

export const catalog: Catalog = {
  contentVersion,
  tracks,
  modules,
  projects: PROJECTS,
  capstoneKits: CAPSTONE_KITS,
  quests: QUESTS,
};

export function getModule(id: string): Catalog["modules"][number] | undefined {
  return modules.find((m) => m.id === id);
}

export function getLesson(
  moduleId: string,
  lessonId: string,
): Catalog["modules"][number]["lessons"][number] | undefined {
  return getModule(moduleId)?.lessons.find((l) => l.id === lessonId);
}

export function getCheckpoint(
  moduleId: string,
): Catalog["modules"][number]["checkpoint"] | undefined {
  return getModule(moduleId)?.checkpoint;
}

export function getPractices(
  moduleId: string,
): Catalog["modules"][number]["practices"] {
  return getModule(moduleId)?.practices ?? [];
}

export function getLab(
  moduleId: string,
): Catalog["modules"][number]["lab"] | undefined {
  return getModule(moduleId)?.lab;
}

export function nextLesson(
  trackId: TrackId,
  completed: string[],
): { moduleId: string; lessonId: string; title: string } | null {
  for (const m of modules) {
    if (m.trackId !== trackId) continue;
    for (const l of m.lessons) {
      if (!completed.includes(l.id)) {
        return { moduleId: m.id, lessonId: l.id, title: l.title };
      }
    }
  }
  return null;
}