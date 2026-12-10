import { create } from "zustand";
import { persist } from "zustand/middleware";
import { zustandStorage } from "@/lib/storage/zustand";
import { STORAGE_KEYS } from "@/lib/storage/adapter";
import { withMigration } from "@/lib/storage/migrations";
import {
  awardXp,
  levelForXp,
  DAILY_XP_CAP,
  XP_PER_LEVEL,
} from "@/lib/domain/xp";
import {
  streakAfterActivity,
  spendStreakSave,
  todayKey,
} from "@/lib/domain/streak";
import { badgesForOutcomes, type BadgeOutcomeCounts } from "@/lib/domain/badges";
import { freshQuestXp } from "@/lib/domain/projects";
import {
  leaderboardRows,
  weekKey,
  type LeaderboardRow,
  type LeaderboardEntry,
} from "@/lib/domain/leaderboard";

export interface XpPoint {
  day: string;
  xp: number;
}

export interface AwardXpResult {
  granted: number;
  total: number;
  level: number;
  leveled: boolean;
}

export interface RegisterActivityResult {
  count: number;
  broken: boolean;
}

export interface GamificationStore {
  xpTotal: number;
  xpToday: number;
  xpDayKey: string;
  xpHistory: XpPoint[];
  streakCount: number;
  lastActiveDay: string | null;
  streakSavesUsed: number;
  streakWindowStart: string;
  badges: string[];
  questCompletions: string[];

  /* FR-064: leaderboard is a local, weekly, OPT-IN layer (off by default). */
  leaderboardOptedIn: boolean;
  botSeed: string;
  leaderboardWeekKey: string;
  youRows: LeaderboardRow[];
  leaderboardRows: LeaderboardRow[];

  recordXp(amount: number): AwardXpResult;
  registerActivity(): RegisterActivityResult;
  awardBadges(counts: BadgeOutcomeCounts): { awarded: string[] };
  spendStreakSave(broken: boolean): { saved: boolean; verified: boolean };
  setLeaderboardOptIn(optedIn: boolean, you?: LeaderboardEntry | null): void;
  completeQuests(questIds: string[], rewardXp: Record<string, number>): number;
  reconcile(): void;
  reset(): void;
}

type GamificationState = Omit<
  GamificationStore,
  | "recordXp"
  | "registerActivity"
  | "awardBadges"
  | "spendStreakSave"
  | "setLeaderboardOptIn"
  | "completeQuests"
  | "reconcile"
  | "reset"
>;

const initialState: GamificationState = {
  xpTotal: 0,
  xpToday: 0,
  xpDayKey: todayKey(),
  xpHistory: [],
  streakCount: 0,
  lastActiveDay: null,
  streakSavesUsed: 0,
  streakWindowStart: todayKey(),
  badges: [],
  questCompletions: [],
  leaderboardOptedIn: false,
  botSeed: "local-week",
  leaderboardWeekKey: weekKey(),
  youRows: [],
  leaderboardRows: [],
};

export const useGamificationStore = create<GamificationStore>()(
  persist(
    (set, get) => ({
      ...initialState,

      /** FR-060: proven XP only — daily-capped via the domain engine. */
      recordXp: (amount) => {
        const day = todayKey();
        const dayReset = get().xpDayKey !== day;
        const earnedToday = dayReset ? 0 : get().xpToday;
        const before = get().xpTotal;
        const result = awardXp(before, amount, earnedToday, DAILY_XP_CAP);
        const level = levelForXp(result.total, XP_PER_LEVEL);
        const xpHistory =
          result.granted > 0 ? appXpPoint(get().xpHistory, day, result.total) : get().xpHistory;
        set({
          xpTotal: result.total,
          xpToday: earnedToday + result.granted,
          xpDayKey: day,
          xpHistory,
        });
        return {
          granted: result.granted,
          total: result.total,
          level,
          leveled: level > levelForXp(before, XP_PER_LEVEL),
        };
      },

      /** FR-061: streak bookkeeping — fires the domain engine, never fabricates. */
      registerActivity: () => {
        const result = streakAfterActivity(
          { count: get().streakCount, lastActiveDay: get().lastActiveDay },
          todayKey(),
        );
        set({ streakCount: result.count, lastActiveDay: result.lastActiveDay });
        return { count: result.count, broken: result.broken };
      },

      /** FR-062: proven-outcome badges only — the domain returns what's honestly earned. */
      awardBadges: (counts) => {
        const earned = badgesForOutcomes(counts);
        const fresh = earned.filter((id) => !get().badges.includes(id));
        if (fresh.length > 0) {
          set({ badges: [...get().badges, ...fresh] });
        }
        return { awarded: fresh };
      },

      /** FR-061: spend a streak save ONLY when the streak provably broke. */
      spendStreakSave: (broken) => {
        const result = spendStreakSave({
          broken,
          savesUsed: get().streakSavesUsed,
          windowStart: get().streakWindowStart,
        });
        if (result.saved) {
          set({
            streakSavesUsed: result.savesUsed,
            streakWindowStart: result.windowStart,
          });
        }
        return { saved: result.saved, verified: true };
      },

      /** FR-064: opt-in gate — OFF by default; nothing is ever ranked until asked. */
      setLeaderboardOptIn: (optedIn, you) => {
        const rows = optedIn && you
          ? leaderboardRows({
              optedIn,
              weekKey: get().leaderboardWeekKey,
              you,
              botSeed: get().botSeed,
            })
          : [];
        set({ leaderboardOptedIn: optedIn, leaderboardRows: rows });
      },

      /** FR-063: quests never gate the spine; they only award XP once each. */
      completeQuests: (questIds, rewardXp) => {
        const { fresh, xp } = freshQuestXp(questIds, get().questCompletions, rewardXp);
        if (fresh.length === 0) return 0;
        if (xp > 0) get().recordXp(xp);
        set({ questCompletions: [...get().questCompletions, ...fresh] });
        return xp;
      },

      /** FR-091: on resume, recompute "today" vs the pre-suspend day key. */
      reconcile: () =>
        set((s) => {
          const day = todayKey();
          if (s.xpDayKey === day) return s;
          return { xpToday: 0, xpDayKey: day };
        }),

      reset: () => set({ ...initialState }),
    }),
    {
      name: STORAGE_KEYS.gamification,
      version: 1,
      storage: zustandStorage(),
      migrate: withMigration(STORAGE_KEYS.gamification, 1, {
        xpTotal: 0,
        xpToday: 0,
        xpDayKey: todayKey(),
        xpHistory: [],
        streakCount: 0,
        lastActiveDay: null,
        streakSavesUsed: 0,
        streakWindowStart: todayKey(),
        badges: [],
        questCompletions: [],
        leaderboardOptedIn: false,
        botSeed: "local-week",
        leaderboardWeekKey: weekKey(),
        leaderboardRows: [],
      }),
      partialize: (s) => ({
        xpTotal: s.xpTotal,
        xpToday: s.xpToday,
        xpDayKey: s.xpDayKey,
        xpHistory: s.xpHistory,
        streakCount: s.streakCount,
        lastActiveDay: s.lastActiveDay,
        streakSavesUsed: s.streakSavesUsed,
        streakWindowStart: s.streakWindowStart,
        badges: s.badges,
        questCompletions: s.questCompletions,
        leaderboardOptedIn: s.leaderboardOptedIn,
        botSeed: s.botSeed,
        leaderboardWeekKey: s.leaderboardWeekKey,
      }),
    },
  ),
);

/** Cumulative XP history per UTC day — feeds the portfolio line chart (FR-080). */
function appXpPoint(history: XpPoint[], day: string, total: number): XpPoint[] {
  const idx = history.findIndex((p) => p.day === day);
  if (idx === -1) return [...history, { day, xp: total }];
  const next = [...history];
  next[idx] = { day, xp: total };
  return next;
}
