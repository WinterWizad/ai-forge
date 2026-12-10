import type { TrackId } from "@/types";
import { MASTERY_FLOOR } from "./xp.ts";
import {
  isTrackDone,
  moduleState,
  type ModuleLike,
  type ProgressSnapshot,
  type TrackLike,
} from "./unlock.ts";

export type SuggestionKind = "review" | "gate" | "lesson" | "branch" | "complete";

export interface GuidanceModule extends ModuleLike {
  title: string;
  checkpoint: { id: string; title: string };
  lessons: Array<{ id: string; title: string }>;
}

export interface ReviewDue {
  practiceId: string;
  moduleId: string;
  dueAt: string;
}

export interface Suggestion {
  kind: SuggestionKind;
  title: string;
  reason: string;
  moduleId: string | null;
  lessonId: string | null;
}

export interface GuidanceInput {
  snapshot: ProgressSnapshot;
  tracks: TrackLike[];
  modules: GuidanceModule[];
  dueReviews: ReviewDue[];
  goal?: string;
}

const SPINE_ORDER: TrackId[] = ["T1", "T2", "T3", "T4", "T5", "T7", "T6"];

export function recommendNext(input: GuidanceInput): Suggestion {
  const { snapshot: snap, tracks, modules, dueReviews } = input;
  const ordered = SPINE_ORDER
    .map((id) => tracks.find((t) => t.id === id))
    .filter((t): t is TrackLike => Boolean(t));
  const trackMods = (t: TrackLike) =>
    modules.filter((m) => m.trackId === t.id);
  const core = ["T1", "T2", "T3", "T4"] as TrackId[];
  const spineDone = core.every((id) => {
    const t = tracks.find((x) => x.id === id);
    return t ? isTrackDone(t, modules, snap) : false;
  });

  if (dueReviews.length > 0) {
    const first = dueReviews[0];
    return {
      kind: "review",
      title: "A review is due",
      reason: "Refresh a past item before you hit the next gate.",
      moduleId: first.moduleId,
      lessonId: null,
    };
  }

  for (const t of ordered) {
    for (const mod of trackMods(t)) {
      const state = moduleState(mod, t, tracks, modules, snap);
      if (state === "locked") continue;
      const lessonsDone = mod.lessons.every((l) => snap.completedLessons.includes(l.id));
      const gatePassed = snap.passedCheckpoints.includes(mod.checkpoint.id);
      if (lessonsDone && !gatePassed) {
        return {
          kind: "gate",
          title: `Pass the ${mod.title} checkpoint`,
          reason: `All lessons done — the ${Math.round(MASTERY_FLOOR * 100)}% gate unlocks the next module.`,
          moduleId: mod.id,
          lessonId: null,
        };
      }
      const next = mod.lessons.find((l) => !snap.completedLessons.includes(l.id));
      if (next) {
        const isBranchOffer = spineDone && (mod.trackId === "T5" || mod.trackId === "T7");
        return {
          kind: isBranchOffer ? "branch" : "lesson",
          title: isBranchOffer ? `Branch offered: ${mod.title}` : next.title,
          reason: isBranchOffer
            ? (input.goal ?? "").toLowerCase().includes("agent") && mod.trackId === "T7"
              ? "Your goal lens weights deployed systems — FDE builds on the core you just finished."
              : "Core spine complete. Pick a branch — ML depth or forward-deployed engineering."
            : `Next on the spine: ${mod.title}.`,
          moduleId: mod.id,
          lessonId: next.id,
        };
      }
    }
  }

  return {
    kind: "complete",
    title: "Seeded content complete",
    reason: "No unlocked lesson remains. More tracks are being forged.",
    moduleId: null,
    lessonId: null,
  };
}