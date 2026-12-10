import { create } from "zustand";
import { persist } from "zustand/middleware";
import { zustandStorage } from "@/lib/storage/zustand";
import { STORAGE_KEYS } from "@/lib/storage/adapter";
import { withMigration } from "@/lib/storage/migrations";
import { getModule } from "@/content";
import { CAPSTONE_KITS } from "@/content";
import { evaluateSubmission, provenanceFooter } from "@/lib/domain/projects";
import { useProgressStore } from "@/lib/state/useProgressStore";
import type { AcademyProject, ProjectSubmission } from "@/types";

export interface SubmitProjectInput {
  project: AcademyProject;
  checklist: string[];
  rubricScores: Record<string, number>;
  pasted: string;
  model: string;
  verifiedAt: string;
}

export interface ProjectsStore {
  submissions: Record<string, ProjectSubmission>;
  submitProject(input: SubmitProjectInput): ProjectSubmission | null;
  submissionFor(projectId: string): ProjectSubmission | undefined;
  submittedIds(): string[];
  reset(): void;
}

export const submittedProjectIdsOf = (
  submissions: Record<string, ProjectSubmission>,
): string[] => Object.keys(submissions);

export const useProjectsStore = create<ProjectsStore>()(
  persist(
    (set, get) => ({
      submissions: {},

      /** FR-052: refuses when prereqs unmet, bars unmet, or already submitted. */
      submitProject: (input) => {
        const { project, checklist, rubricScores, pasted, model, verifiedAt } = input;
        const passedCheckpoints = useProgressStore.getState().passedCheckpoints;
        const submitted = get().submittedIds();
        const decision = evaluateSubmission(
          project,
          { passedCheckpoints, submitted },
          rubricScores,
          (mid) => getModule(mid)?.checkpoint?.id ?? null,
        );
        if (!decision.ok) return null;

        const kit = project.capstoneKitId
          ? CAPSTONE_KITS.find((k) => k.id === project.capstoneKitId)
          : undefined;
        const kitVersion = kit?.version ?? null;
        const submission: ProjectSubmission = {
          projectId: project.id,
          kitVersion,
          rubricScores,
          checklist,
          pasted,
          submittedAt: verifiedAt,
          provenance: provenanceFooter({ kitVersion, model, verifiedAt }),
        };
        set((s) => ({ submissions: { ...s.submissions, [project.id]: submission } }));
        return submission;
      },

      submissionFor: (projectId) => get().submissions[projectId],
      submittedIds: () => submittedProjectIdsOf(get().submissions),

      reset: () => set({ submissions: {} }),
    }),
    {
      name: STORAGE_KEYS.projects,
      version: 1,
      storage: zustandStorage(),
      migrate: withMigration(STORAGE_KEYS.projects, 1, {
        submissions: {},
      }),
      partialize: (s) => ({ submissions: s.submissions }),
    },
  ),
);