"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";
import { useAppStore } from "@/lib/state/useAppStore";
import { useViewStore } from "@/lib/state/useViewStore";
import { useOnboardingStore } from "@/lib/state/useOnboardingStore";
import { useProgressStore } from "@/lib/state/useProgressStore";
import { useGamificationStore } from "@/lib/state/useGamificationStore";
import { useProjectsStore } from "@/lib/state/useProjectsStore";
import { useSettingsStore } from "@/lib/state/useSettingsStore";
import { useReviewStore } from "@/lib/state/useReviewStore";
import { isOnboardingComplete } from "@/lib/domain/onboarding";
import { questDone } from "@/lib/domain/projects";
import {
  buildReminderPlan,
  DAILY_REMINDER_HOUR,
  dueReviewCount,
  remindersEligible,
} from "@/lib/domain/reminders";
import { todayKey } from "@/lib/domain/streak";
import { registerLifecycleHandlers } from "@/lib/lifecycle";
import { requestPermission, syncReminders } from "@/lib/notifications/notify";
import { QUESTS } from "@/content/quests";
import { bootstrap } from "@/lib/bootstrap";
import { SplashScreen } from "./SplashScreen";
import { TabBar } from "./TabBar";
import { ToastHost } from "./Toast";
import { FirstWinCeremony } from "./FirstWinCeremony";
import { LevelUpCeremony } from "./LevelUpCeremony";

/** NFR-PERF: every route is a lazy chunk so the offline bundle only loads what a screen needs. */
const load = (fn: () => Promise<{ default: React.ComponentType }>) => dynamic(fn, { ssr: false });

const OnboardingScreen = load(() => import("@/features/onboarding/OnboardingScreen").then((m) => ({ default: m.OnboardingScreen })));
const HomeScreen = load(() => import("@/features/home/HomeScreen").then((m) => ({ default: m.HomeScreen })));
const MapScreen = load(() => import("@/features/map/MapScreen").then((m) => ({ default: m.MapScreen })));
const SettingsScreen = load(() => import("@/features/settings/SettingsScreen").then((m) => ({ default: m.SettingsScreen })));
const LessonScreen = load(() => import("@/features/lesson/LessonScreen").then((m) => ({ default: m.LessonScreen })));
const PracticeScreen = load(() => import("@/features/practice/PracticeScreen").then((m) => ({ default: m.PracticeScreen })));
const CheckpointScreen = load(() => import("@/features/checkpoint/CheckpointScreen").then((m) => ({ default: m.CheckpointScreen })));
const LabScreen = load(() => import("@/features/lab/LabScreen").then((m) => ({ default: m.LabScreen })));
const StudyScreen = load(() => import("@/features/study/StudyScreen").then((m) => ({ default: m.StudyScreen })));
const PracticeCenterScreen = load(() => import("@/features/practice/PracticeCenterScreen").then((m) => ({ default: m.PracticeCenterScreen })));
const ProjectsScreen = load(() => import("@/features/projects/ProjectsScreen").then((m) => ({ default: m.ProjectsScreen })));
const ProjectDetailScreen = load(() => import("@/features/projects/ProjectDetailScreen").then((m) => ({ default: m.ProjectDetailScreen })));

/** FR-063: quests self-award the moment their proven need is met — never twice. */
function useQuestSweep(hydrated: boolean) {
  const passed = useProgressStore((s) => s.passedCheckpoints.length);
  const artifacts = useProgressStore((s) => s.artifacts.length);
  const streak = useGamificationStore((s) => s.streakCount);
  const submitted = useProjectsStore((s) => Object.keys(s.submissions).length);
  const completeQuests = useGamificationStore((s) => s.completeQuests);

  useEffect(() => {
    if (!hydrated) return;
    if (passed === 0 && artifacts === 0 && streak === 0 && submitted === 0) return;
    const done = QUESTS.filter((q) =>
      questDone(q, { checkpoints: passed, artifacts, streak, projects: submitted }),
    ).map((q) => q.id);
    const rewards = Object.fromEntries(QUESTS.map((q) => [q.id, q.rewardXp]));
    const xp = completeQuests(done, rewards);
    if (xp > 0) useViewStore.getState().showToast(`Quest XP +${xp}`, "success");
  }, [hydrated, passed, artifacts, streak, submitted, completeQuests]);
}

/** FR-090: schedule only after opt-in + permission + first win; toggle off cancels. */
function useRemindersSync(hydrated: boolean) {
  const optedIn = useSettingsStore((s) => s.notificationsEnabled);
  const streak = useGamificationStore((s) => s.streakCount);
  const cards = useReviewStore((s) => s.cards);
  const firstWin = useProgressStore((s) => s.artifacts.length > 0);

  useEffect(() => {
    if (!hydrated) return;
    if (!optedIn || !firstWin) {
      void syncReminders([]);
      return;
    }
    let cancelled = false;
    void (async () => {
      const permission = await requestPermission();
      if (cancelled) return;
      const plan = buildReminderPlan({
        eligible: remindersEligible({
          optedIn,
          permissionGranted: permission === "granted",
          firstWin,
        }),
        streak,
        reviewDue: dueReviewCount(cards, todayKey()),
        hour: DAILY_REMINDER_HOUR,
        now: new Date(),
      });
      await syncReminders(plan);
    })();
    return () => {
      cancelled = true;
    };
  }, [hydrated, optedIn, firstWin, streak, cards]);
}

export function App() {
  const hydrated = useAppStore((s) => s.hydrated);
  const onboarding = useOnboardingStore();
  const route = useViewStore((s) => s.route);

  useEffect(() => registerLifecycleHandlers(), []);

  useEffect(() => {
    if (!hydrated) void bootstrap();
  }, [hydrated]);

  useQuestSweep(hydrated);
  useRemindersSync(hydrated);

  if (!hydrated) return <SplashScreen />;

  if (!isOnboardingComplete(onboarding)) return <OnboardingScreen />;

  return (
    <>
      {route === "lesson" ? (
        <LessonScreen />
      ) : route === "practice" ? (
        <PracticeScreen />
      ) : route === "practice-center" ? (
        <PracticeCenterScreen />
      ) : route === "checkpoint" ? (
        <CheckpointScreen />
      ) : route === "lab" ? (
        <LabScreen />
      ) : route === "study" ? (
        <StudyScreen />
      ) : route === "projects" ? (
        <ProjectsScreen />
      ) : route === "project-detail" ? (
        <ProjectDetailScreen />
      ) : route === "map" ? (
        <MapScreen />
      ) : route === "settings" ? (
        <SettingsScreen />
      ) : (
        <HomeScreen />
      )}
      {route !== "lesson" &&
        route !== "practice" &&
        route !== "practice-center" &&
        route !== "checkpoint" &&
        route !== "lab" &&
        route !== "study" &&
        route !== "project-detail" && <TabBar />}
      <ToastHost />
      <FirstWinCeremony />
      <LevelUpCeremony />
    </>
  );
}