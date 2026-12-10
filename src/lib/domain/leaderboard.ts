export interface LeaderboardEntry {
  playerId: string;
  label: string;
  artifacts: number; // rubric-satisfying artifacts (FR-027/FR-028, proven)
  mastery: number; // mastery-floor checkpoints (FR-012, proven)
  isBot: boolean;
}

export interface LeaderboardRow extends Omit<LeaderboardEntry, "isBot"> {
  rank: number;
  score: number;
  isYou: boolean;
}

export interface LeaderboardState {
  optedIn: boolean; // FR-064 opt-in, OFF by default
  weekKey: string; // current weekly window (Monday ISO key)
  you: LeaderboardEntry | null;
  botSeed: string;
}

export const LEADERBOARD_MASTERY_WINDOW = 25; // mastery contribution cap
export const LEADERBOARD_ARTIFACT_DOMINANCE = 1000; // 1 artifact beats any mastery-only stack
export const LEADERBOARD_BOT_COUNT = 4;
export const BOT_LABEL_PREFIX = "canned ";

/** Monday-key of the week containing `d` (ISO 8601, week starts Monday). */
export function weekKey(d: Date = new Date()): string {
  const copy = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const isoDow = (copy.getDay() + 6) % 7; // 0 = Monday
  copy.setDate(copy.getDate() - isoDow);
  const y = copy.getFullYear();
  const m = String(copy.getMonth() + 1).padStart(2, "0");
  const day = String(copy.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/** Composite proven-outcome score — artifacts dominate, mastery breaks ties. */
export function leaderboardScore(
  artifacts: number,
  mastery: number,
  artifactDominance: number = LEADERBOARD_ARTIFACT_DOMINANCE,
  masteryWindow: number = LEADERBOARD_MASTERY_WINDOW,
): number {
  return artifacts * artifactDominance + Math.min(mastery, masteryWindow) * 10;
}

/** FNV-1a digest — deterministic, no collision concern at 6-char scale. */
function digest(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Deterministic per-week bots (FR-064). Same weekKey ALWAYS yields the same
 * bots, so standings within a week never shift between renders; a new week
 * reshuffles. Labels are honest — "canned", never hidden as real peers.
 */
export function botRowsForWeek(
  week: string,
  count: number = LEADERBOARD_BOT_COUNT,
): LeaderboardEntry[] {
  const bots: LeaderboardEntry[] = [];
  for (let i = 0; i < count; i++) {
    const seed = digest(`${week}#bot-${i}`);
    const artifacts = 1 + (seed % 3); // 1..3
    const mastery = 5 + ((seed >> 4) % 46); // 5..50
    bots.push({
      playerId: `canned-${i}`,
      label: `${BOT_LABEL_PREFIX}journeyman ${i + 1}`,
      artifacts,
      mastery,
      isBot: true,
    });
  }
  return bots;
}

/**
 * Build the ranked local board. You always appear when opted in (even at 0/0:
 * an honest 0 proven is rank last, beating nobody). Bots are ranked alongside
 * but honestly labeled; deterministic within the week.
 */
export function leaderboardRows(
  state: LeaderboardState,
): LeaderboardRow[] {
  const rows: LeaderboardRow[] = [];

  /* FR-064 opt-in gate: OFF by default. A learner who never opted in is
   * neither ranked nor compared to a single bot. There is no board, no
   * seeded bots, no hidden ladder — the local weekly layer stays silent
   * until the learner provably asks to join it. */
  if (!state.you) {
    return rows;
  }

  if (state.you) {
    rows.push({
      playerId: state.you.playerId,
      label: state.you.label,
      artifacts: state.you.artifacts,
      mastery: state.you.mastery,
      rank: 0,
      score: leaderboardScore(state.you.artifacts, state.you.mastery),
      isYou: true,
    });
  }

  for (const bot of botRowsForWeek(state.botSeed)) {
    rows.push({
      playerId: bot.playerId,
      label: bot.label,
      artifacts: bot.artifacts,
      mastery: bot.mastery,
      rank: 0,
      score: leaderboardScore(bot.artifacts, bot.mastery),
      isYou: false,
    });
  }

  rows.sort((a, b) => b.score - a.score);
  for (let i = 0; i < rows.length; i++) {
    rows[i].rank = i + 1;
  }

  return rows;
}
