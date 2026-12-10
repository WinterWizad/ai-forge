export type TrackId = "T1" | "T2" | "T3" | "T4" | "T5" | "T6" | "T7";

export type NodeState = "locked" | "ready" | "active" | "done" | "gate" | "boss";

export type MotivationVoice = "achiever" | "explorer";

export type ThemeName = "light" | "dark";

export type ModulePhase = "A" | "B" | "C" | "D" | "E";

export type ItemKind = "mcq" | "order" | "classify" | "fill";

export type ScaffoldLevel = "high" | "medium" | "low";

export type Verifier =
  | { kind: "regexes"; patterns: Array<{ re: string; points?: number; label: string }> }
  | { kind: "json" };

export interface FieldNote {
  takeaway: string;
  source: string;
}

export interface StudyPointer {
  label: string;
  href: string;
  why?: string;
}

export interface StudyCard {
  keyTerms: Array<{ term: string; def: string }>;
  cheatLines: string[];
  runBook: string[];
  pointers: StudyPointer[];
}

export interface UpdateNote {
  verifiedAt: string;
  against: string;
  whatChanged?: string;
}

export interface Track {
  id: TrackId;
  title: string;
  short: string;
  glyph: string;
  colorKey: string;
  phase: "core" | "branch";
  estWeeks: number;
  prereqs: TrackId[];
  graduationBar: string;
  jobSignal: string;
  flagship?: boolean;
  modules: string[];
  content?: boolean;
}

export type LessonBlock =
  | { kind: "text"; text: string }
  | { kind: "code"; lang: string; code: string; caption?: string }
  | { kind: "example"; title: string; body: string }
  | { kind: "callout"; variant: "note" | "tip" | "currentness"; text: string }
  | { kind: "diagram"; src: string; alt: string; caption?: string };

export interface Lesson {
  id: string;
  order: number;
  title: string;
  minutes: number;
  oneLineArtifactPrompt: string;
  blocks: LessonBlock[];
}

export interface PracticeOption {
  text: string;
  correct: boolean;
}

export interface QuizItem {
  id: string;
  kind: ItemKind;
  prompt: string;
  options: PracticeOption[];
  hints: [string, string];
  explode: string;
  retroTrack?: TrackId;
  bloom: 1 | 2 | 3 | 4 | 5 | 6;
}

export interface CheckpointApplication {
  brief: string[];
  verifier: Verifier;
}

export interface Checkpoint {
  id: string;
  title: string;
  items: QuizItem[];
  application: CheckpointApplication | null;
  passBar: number;
  seedPool: number[];
}

export interface LabRequirement {
  line: string;
  hint: string;
}

export interface Lab {
  id: string;
  title: string;
  scaffold: ScaffoldLevel;
  brief: string[];
  verifier: Verifier;
  requirements: LabRequirement[];
  tradeoffPrompt: string;
}

export interface ContentModule {
  id: string;
  trackId: TrackId;
  phase: ModulePhase;
  title: string;
  outcome: string;
  estMinutesPerSession: number;
  sessionsPerWeek: number;
  lessons: Lesson[];
  practices: QuizItem[];
  lab?: Lab;
  checkpoint: Checkpoint;
  study: StudyCard;
  fieldNotes: FieldNote[];
  updateNote: UpdateNote;
  oneLineArtifactPrompt: string;
}

/* M6 — project ladder, capstone kits, portfolio (FR-052/053/080) */

export interface RubricCriterion {
  id: string;
  criterion: string;
  weight: number;
  pass: string;
  excellent: string;
}

export type ProjectStage = "mid" | "capstone";

export interface AcademyProject {
  id: string;
  stage: ProjectStage;
  trackId: TrackId;
  title: string;
  demoSkill: string;
  brief: string;
  submissionPrompt: string;
  checklist: string[];
  rubric: RubricCriterion[];
  prereqModuleIds: string[];
  prereqProjectIds?: string[];
  capstoneKitId?: string;
}

export interface CapstoneKit {
  id: string;
  trackId: TrackId;
  version: string;
  rotatedOn: string;
  verifiedAt: string;
  persona: string;
  dataset: string;
  slos: string[];
  ambition: string;
}

export interface QuestDef {
  id: string;
  title: string;
  family: string;
  prove: string;
  rewardXp: number;
  needs: { checkpoints?: number; artifacts?: number; streak?: number; projects?: number };
}

export interface ProjectSubmission {
  projectId: string;
  kitVersion: string | null;
  rubricScores: Record<string, number>;
  checklist: string[];
  pasted: string;
  submittedAt: string;
  provenance: string;
}