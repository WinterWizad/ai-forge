import { create } from "zustand";
import { persist } from "zustand/middleware";
import { zustandStorage } from "@/lib/storage/zustand";
import { STORAGE_KEYS } from "@/lib/storage/adapter";
import { withMigration } from "@/lib/storage/migrations";
import { modules, tracks } from "@/content";
import { canAccessModule, type ProgressSnapshot } from "@/lib/domain/unlock";

export interface Artifact {
  id: string;
  moduleId: string;
  title: string;
  createdAt: string;
  verified: boolean;
}

export interface CheckpointStats {
  bestRatio: number;
  attempts: number;
  passed: boolean;
}

export interface ProgressStore {
  completedLessons: string[];
  passedCheckpoints: string[];
  artifacts: Artifact[];
  checkpointStats: Record<string, CheckpointStats>;
  forgeArtifact(title: string, moduleId: string): Artifact;
  completeLesson(id: string): void;
  passCheckpoint(id: string): void;
  recordCheckpointAttempt(id: string, ratio: number): void;
  reset(): void;
}

function makeId(): string {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `a-${Date.now()}-${Math.floor(Math.random() * 1e6)}`;
}

export const useProgressStore = create<ProgressStore>()(
  persist(
    (set) => ({
      completedLessons: [],
      passedCheckpoints: [],
      artifacts: [],
      checkpointStats: {},
      forgeArtifact: (title, moduleId) => {
        const artifact: Artifact = {
          id: makeId(),
          moduleId,
          title,
          createdAt: new Date().toISOString(),
          verified: false,
        };
        set((s) => ({ artifacts: [artifact, ...s.artifacts] }));
        return artifact;
      },
      completeLesson: (id) =>
        set((s) => {
          if (s.completedLessons.includes(id)) return s;
          const mod = modules.find((m) => m.lessons.some((l) => l.id === id));
          if (!mod) return s;
          const tr = tracks.find((t) => t.id === mod.trackId);
          if (!tr) return s;
          const snap: ProgressSnapshot = {
            completedLessons: s.completedLessons,
            passedCheckpoints: s.passedCheckpoints,
          };
          if (!canAccessModule(mod, tr, tracks, modules, snap)) return s;
          return { completedLessons: [...s.completedLessons, id] };
        }),
      passCheckpoint: (id) =>
        set((s) => {
          if (s.passedCheckpoints.includes(id)) return s;
          const mod = modules.find((m) => m.checkpoint.id === id);
          if (!mod) return s;
          const tr = tracks.find((t) => t.id === mod.trackId);
          if (!tr) return s;
          const lessonsDone = mod.lessons.every((l) => s.completedLessons.includes(l.id));
          if (!lessonsDone) return s;
          const snap: ProgressSnapshot = {
            completedLessons: s.completedLessons,
            passedCheckpoints: s.passedCheckpoints,
          };
          if (!canAccessModule(mod, tr, tracks, modules, snap)) return s;
          return { passedCheckpoints: [...s.passedCheckpoints, id] };
        }),
      recordCheckpointAttempt: (id, ratio) =>
        set((s) => {
          const mod = modules.find((m) => m.checkpoint.id === id);
          if (!mod) return s;
          const prev: CheckpointStats | undefined = s.checkpointStats[id];
          const best = prev ? Math.max(prev.bestRatio, ratio) : ratio;
          return {
            checkpointStats: {
              ...s.checkpointStats,
              [id]: {
                bestRatio: best,
                attempts: (prev?.attempts ?? 0) + 1,
                passed: (prev?.passed ?? false) || ratio >= mod.checkpoint.passBar,
              },
            },
          };
        }),
      reset: () =>
        set({ completedLessons: [], passedCheckpoints: [], artifacts: [], checkpointStats: {} }),
    }),
    {
      name: STORAGE_KEYS.progress,
      version: 1,
      storage: zustandStorage(),
      migrate: withMigration(STORAGE_KEYS.progress, 1, {
        completedLessons: [],
        passedCheckpoints: [],
        artifacts: [],
        checkpointStats: {},
      }),
      partialize: (s) => ({
        completedLessons: s.completedLessons,
        passedCheckpoints: s.passedCheckpoints,
        artifacts: s.artifacts,
        checkpointStats: s.checkpointStats,
      }),
    },
  ),
);