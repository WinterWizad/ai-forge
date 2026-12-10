import { create } from "zustand";
import type { TrackId } from "@/types";

export type Route =
  | "home"
  | "map"
  | "projects"
  | "project-detail"
  | "practice-center"
  | "settings"
  | "lesson"
  | "practice"
  | "checkpoint"
  | "lab"
  | "study";
export type ToastTone = "success" | "info" | "error";
export type Ceremony = "firstwin" | "levelup" | null;

export interface Toast {
  id: number;
  message: string;
  tone: ToastTone;
}

export interface ViewStore {
  route: Route;
  lesson: { moduleId: string; lessonId: string } | null;
  practice: { moduleId: string } | null;
  checkpoint: { moduleId: string } | null;
  lab: { moduleId: string } | null;
  study: { moduleId: string } | null;
  project: { projectId: string } | null;
  toast: Toast | null;
  ceremony: Ceremony;
  go(route: Route): void;
  openLesson(moduleId: string, lessonId: string): void;
  closeLesson(): void;
  openPractice(moduleId: string): void;
  closePractice(): void;
  openCheckpoint(moduleId: string): void;
  closeCheckpoint(): void;
  openLab(moduleId: string): void;
  closeLab(): void;
  openStudy(moduleId: string): void;
  closeStudy(): void;
  openProject(projectId: string): void;
  closeProject(): void;
  showToast(message: string, tone?: ToastTone): void;
  dismissToast(): void;
  startCeremony(): void;
  startLevelUp(): void;
  endCeremony(): void;
}

let toastId = 0;

export const useViewStore = create<ViewStore>()((set) => ({
  route: "home",
  lesson: null,
  practice: null,
  checkpoint: null,
  lab: null,
  study: null,
  project: null,
  toast: null,
  ceremony: null,
  go: (route) => set({ route }),
  openLesson: (moduleId, lessonId) =>
    set({ route: "lesson", lesson: { moduleId, lessonId } }),
  closeLesson: () => set({ route: "home", lesson: null }),
  openPractice: (moduleId) =>
    set({ route: "practice", practice: { moduleId }, lesson: null }),
  closePractice: () => set({ route: "map", practice: null }),
  openCheckpoint: (moduleId) =>
    set({ route: "checkpoint", checkpoint: { moduleId }, lesson: null, practice: null }),
  closeCheckpoint: () => set({ route: "map", checkpoint: null }),
  openLab: (moduleId) =>
    set({ route: "lab", lab: { moduleId }, lesson: null, practice: null, checkpoint: null }),
  closeLab: () => set({ route: "map", lab: null }),
  openStudy: (moduleId) =>
    set({ route: "study", study: { moduleId }, lesson: null, practice: null, checkpoint: null, lab: null }),
  closeStudy: () => set({ route: "map", study: null }),
  openProject: (projectId) =>
    set({
      route: "project-detail",
      project: { projectId },
      lesson: null,
      practice: null,
      checkpoint: null,
      lab: null,
      study: null,
    }),
  closeProject: () => set({ route: "projects", project: null }),
  showToast: (message, tone = "info") =>
    set({ toast: { id: ++toastId, message, tone } }),
  dismissToast: () => set({ toast: null }),
  startCeremony: () => set({ ceremony: "firstwin" }),
  startLevelUp: () => set({ ceremony: "levelup" }),
  endCeremony: () => set({ ceremony: null }),
}));

export type { TrackId };