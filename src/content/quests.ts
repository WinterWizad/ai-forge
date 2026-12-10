import type { QuestDef } from "@/types";

/**
 * FR-063 — Quest board: OPTIONAL side-quests that never gate the spine.
 * Completion is derived from proven outcomes (checkpoints passed, artifacts
 * forged, streaks run, projects submitted); a quest simply rewards XP once.
 */
export const QUESTS: QuestDef[] = [
  {
    id: "q-math-bridge",
    title: "Math bridge",
    family: "Math",
    prove: "Pass your first checkpoint — the probability/measure floor unlocks the reasoning behind every gate.",
    rewardXp: 40,
    needs: { checkpoints: 1 },
  },
  {
    id: "q-tooling",
    title: "Tooling quest",
    family: "Tooling",
    prove: "Forge 3 artifacts. Each forge is a real script or one-liner; three prove you can ship.",
    rewardXp: 40,
    needs: { artifacts: 3 },
  },
  {
    id: "q-rhythm",
    title: "Rhythm quest",
    family: "Discipline",
    prove: "Hold a 3-day streak. One honest session a day keeps the review queue warm.",
    rewardXp: 40,
    needs: { streak: 3 },
  },
  {
    id: "q-gate-run",
    title: "Gate runner",
    family: "Mastery",
    prove: "Pass 3 checkpoints at the 75% floor — gates, not vibes.",
    rewardXp: 50,
    needs: { checkpoints: 3 },
  },
  {
    id: "q-portfolio",
    title: "Portfolio starter",
    family: "Career",
    prove: "Submit your first project to the board. Resume signal starts here.",
    rewardXp: 60,
    needs: { projects: 1 },
  },
  {
    id: "q-streak-suite",
    title: "Streak suite",
    family: "Discipline",
    prove: "Hold a 7-day streak — the longest honest run before the forge-tier badges.",
    rewardXp: 80,
    needs: { streak: 7 },
  },
];