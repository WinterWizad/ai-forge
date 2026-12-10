"use client";

import { useGamificationStore } from "@/lib/state/useGamificationStore";
import { useProgressStore } from "@/lib/state/useProgressStore";
import { Button } from "@/lib/ui/Button";
import { Tag } from "@/lib/ui/Tag";

export function LeaderboardCard() {
  const optedIn = useGamificationStore((s) => s.leaderboardOptedIn);
  const rows = useGamificationStore((s) => s.leaderboardRows);
  const week = useGamificationStore((s) => s.leaderboardWeekKey);
  const setOptIn = useGamificationStore((s) => s.setLeaderboardOptIn);
  const artifacts = useProgressStore((s) => s.artifacts);
  const passedCheckpoints = useProgressStore((s) => s.passedCheckpoints);

  function toggle() {
    if (!optedIn) {
      setOptIn(true, {
        playerId: "you",
        label: "You",
        artifacts: artifacts.length,
        mastery: passedCheckpoints.length,
        isBot: false,
      });
    } else {
      setOptIn(false);
    }
  }

  return (
    <section className="border border-hairline bg-surface-1 p-4 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="label-mono text-text-muted">THE FLOOR · OPT-IN</p>
          <h3 className="mt-1 text-xl font-semibold tracking-tight">
            Weekly forge standings
          </h3>
          <p className="mt-1 max-w-sm text-sm text-text-secondary">
            Ranked by proven artifacts then mastery — never raw hours. Your own
            device only; nothing is ever sent anywhere.
          </p>
          <p className="label-mono mt-2 text-[10px] text-text-muted">
            week {week} · purely local
          </p>
        </div>
        <Button variant={optedIn ? "secondary" : "brand"} size="sm" onClick={toggle}>
          {optedIn ? "Leave the floor" : "Join the floor"}
        </Button>
      </div>

      {optedIn ? (
        <ol className="mt-4 space-y-1">
          {rows.map((row) => (
            <li
              key={row.playerId}
              className={`flex items-center justify-between gap-2 border px-3 py-2 ${
                row.isYou ? "border-brand bg-surface-2" : "border-hairline bg-surface-0"
              }`}
            >
              <span className="flex min-w-0 items-center gap-2">
                <span className="numeric w-5 shrink-0 text-sm text-text-muted">{row.rank}</span>
                <span
                  className={`shrink-0 border px-1.5 py-0.5 font-mono text-[10px] ${
                    row.isYou ? "border-brand text-brand" : "border-hairline-strong text-text-secondary"
                  }`}
                >
                  {row.label.slice(0, 3).toUpperCase()}
                </span>
                <span className={`truncate text-sm ${row.isYou ? "font-semibold" : ""}`}>
                  {row.label}
                </span>
                {row.isYou ? <Tag tone="brand">YOU</Tag> : null}
              </span>
              <span className="flex shrink-0 items-center gap-3 text-xs text-text-secondary">
                <span className="numeric">{row.mastery} gate{row.mastery === 1 ? "" : "s"}</span>
                <span className="numeric">{row.artifacts} art.</span>
                <span className="numeric w-16 text-right text-sm font-semibold">{row.score}</span>
              </span>
            </li>
          ))}
          {rows.length === 0 ? (
            <li className="border border-hairline bg-surface-0 px-3 py-2 text-sm text-text-secondary">
              No standings yet — forge an artifact to appear.
            </li>
          ) : null}
        </ol>
      ) : (
        <div className="mt-4 border border-hairline bg-surface-0 px-3 py-2 text-sm text-text-secondary">
          Off by default. Join to see a local weekly board seeded with four honest{" "}
          {"\u201Ccanned\u201D"} peers. You can leave anytime — standings reset each Monday.
        </div>
      )}
    </section>
  );
}