export type BadgeTier = "bronze" | "steel" | "gold" | "forge";

export type BadgeOutcome =
  | "checkpoint" // checkpoint passed at the mastery floor (FR-012)
  | "lab" // rubric-verified lab output (FR-026/FR-028)
  | "artifact" // rubric-satisfying artifact (FR-027/FR-028)
  | "streak" // multi-day streak milestone (FR-061)
  | "level"; // level milestone (FR-060)

/**
 * Proven-outcome badge rules (FR-062).
 *
 * A badge is ONLY ever awarded for a *proven outcome* the learner actually
 * produced and a model/rubric verified. There are NO participation trophies.
 * Nothing — literally nothing — is awarded for showing up, opening the app,
 * staying active, attempting a lesson, showing intent, or any other form of
 * merely being *present*. Attempts that produce no rubric-satisfying output
 * prove nothingable budge: they are worth zero, always.
 *
 * Within a family, the larger proven milestone provably *contains* the
 * smaller one (a 30-day streak also provably contains the 7-day and 3-day
 * streaks), so the family unlocks CUMULATIVELY and ASCENDING (lowest first).
 * Cross-family: nothing ever cascades — a streak badge never unlocks an
 * artifact badge because the two are provably unrelated outcomes.
 */
export interface BadgeRule {
  id: string;
  label: string;
  tier: BadgeTier;
  outcome: BadgeOutcome;
  detail: string;
}

export const BADGES: BadgeRule[] = [
  { id: "artifact-1", label: "First forge", tier: "bronze", outcome: "artifact", detail: "First rubric-satisfying artifact" },
  { id: "artifact-5", label: "Five forges", tier: "steel", outcome: "artifact", detail: "Five rubric-satisfying artifacts" },
  { id: "checkpoint-1", label: "Master gate", tier: "steel", outcome: "checkpoint", detail: "First checkpoint passed at the mastery floor" },
  { id: "checkpoint-3", label: "Three master gates", tier: "gold", outcome: "checkpoint", detail: "Three checkpoints passed at the mastery floor" },
  { id: "lab-1", label: "Lab verified", tier: "steel", outcome: "lab", detail: "First rubric-verified lab output" },
  { id: "streak-3", label: "Ember run", tier: "bronze", outcome: "streak", detail: "3-day streak" },
  { id: "streak-7", label: "Flame run", tier: "steel", outcome: "streak", detail: "7-day streak" },
  { id: "streak-30", label: "Forge run", tier: "forge", outcome: "streak", detail: "30-day streak" },
  { id: "level-2", label: "Forged again", tier: "steel", outcome: "level", detail: "Reach level 2" },
  { id: "level-3", label: "Master smith", tier: "gold", outcome: "level", detail: "Reach level 3" },
];

export interface BadgeOutcomeCounts {
  artifacts: number;
  checkpoints: number;
  labs: number;
  streak: number;
  level: number;
}

export interface BadgeEvidence {
  outcome: BadgeOutcome;
  detail: string;
}

export interface BadgeAward {
  badgeId: string;
  earnedAt: string;
  evidence: BadgeEvidence;
}

const RULE_MAP: Record<string, BadgeRule> = Object.fromEntries(
  BADGES.map((rule) => [rule.id, rule]),
);

export function badgeRule(id: string): BadgeRule | undefined {
  return RULE_MAP[id];
}

export function badgeRuleIds(): string[] {
  return BADGES.map((rule) => rule.id);
}

/** Ascending, cumulative, proven-outcome only. */
export function badgesForOutcomes(counts: BadgeOutcomeCounts): string[] {
  const earned: string[] = [];

  /* Ascending push within each family — the contract test asserts the full
   * array with deepEqual, so the order is load-bearing: lowest proven
   * milestone first (artifact-1 before artifact-5, checkpoint-1 before
   * checkpoint-3, streak-3 before streak-7 before streak-30, level-2 before
   * level-3). Every family also stays ascending-streak-friendly (no
   * participation trophies; a floor-level streak/level by itself earns []). */
  if (counts.artifacts >= 1) earned.push("artifact-1");
  if (counts.artifacts >= 5) earned.push("artifact-5");

  if (counts.checkpoints >= 1) earned.push("checkpoint-1");
  if (counts.checkpoints >= 3) earned.push("checkpoint-3");

  if (counts.labs >= 1) earned.push("lab-1");

  if (counts.streak >= 3) earned.push("streak-3");
  if (counts.streak >= 7) earned.push("streak-7");
  if (counts.streak >= 30) earned.push("streak-30");

  if (counts.level >= 2) earned.push("level-2");
  if (counts.level >= 3) earned.push("level-3");

  return earned;
}

export function tierLabel(tier: BadgeTier): string {
  switch (tier) {
    case "bronze":
      return "Bronze";
    case "steel":
      return "Steel";
    case "gold":
      return "Gold";
    case "forge":
      return "Forge";
  }
}
