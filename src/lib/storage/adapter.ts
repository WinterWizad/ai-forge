export interface StorageAdapter {
  get(key: string): Promise<string | null>;
  set(key: string, value: string): Promise<void>;
  remove(key: string): Promise<void>;
  keys(): Promise<string[]>;
}

export const STORAGE_KEYS = {
  app: "ai_forge:app",
  onboarding: "ai_forge:onboarding",
  progress: "ai_forge:progress",
  gamification: "ai_forge:gamification",
  settings: "ai_forge:settings",
  reviews: "ai_forge:reviews",
  projects: "ai_forge:projects",
  gemini: "ai_forge:gemini",
} as const;