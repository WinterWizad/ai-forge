"use client";

import {
  Bar,
  BarChart,
  Cell,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { XpPoint } from "@/lib/state/useGamificationStore";

const TRACK_COLORS: Record<string, string> = {
  T1: "var(--p-brand)",
  T2: "#38bdf8",
  T3: "#a3e635",
  T4: "#fbbf24",
  T5: "#a78bfa",
  T6: "#2dd4bf",
  T7: "#fb7185",
};

const tooltipStyle = {
  background: "var(--surface-1)",
  border: "1px solid var(--hairline)",
  borderRadius: 0,
  fontSize: 12,
  color: "var(--ink)",
} as const;

/** FR-080: cumulative XP over time — client-only, offline-safe. */
export function XpLineChart({ points }: { points: XpPoint[] }) {
  const data = points.filter((p) => Number.isFinite(p.xp));
  if (data.length === 0) return null;
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <XAxis
          dataKey="day"
          tick={{ fontSize: 10, fill: "var(--text-muted)" }}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          tick={{ fontSize: 10, fill: "var(--text-muted)" }}
          tickLine={false}
          axisLine={false}
          width={44}
        />
        <Tooltip contentStyle={tooltipStyle} labelStyle={{ color: "var(--ink)" }} />
        <Line
          type="monotone"
          dataKey="xp"
          stroke="var(--p-brand)"
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 3 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

/** FR-080: per-track checkpoint mastery % — client-only, offline-safe. */
export function MasteryBars({ data }: { data: Array<{ track: string; mastery: number }> }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <XAxis
          dataKey="track"
          tick={{ fontSize: 10, fill: "var(--text-muted)" }}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          tick={{ fontSize: 10, fill: "var(--text-muted)" }}
          tickLine={false}
          axisLine={false}
          width={44}
          domain={[0, 100]}
        />
        <Tooltip
          contentStyle={tooltipStyle}
          labelStyle={{ color: "var(--ink)" }}
          formatter={(value) => [`${value}%`, "mastery"]}
        />
        <Bar dataKey="mastery" radius={[0, 0, 0, 0]}>
          {data.map((d) => (
            <Cell key={d.track} fill={TRACK_COLORS[d.track] ?? "var(--p-brand)"} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}