import { motion } from "framer-motion";
import type { Habit } from "../models/habitModel";
import { todayISO } from "../services/habitService";

interface HabitStatsProps {
  habits: readonly Habit[];
}

interface StatTotals {
  total: number;
  doneToday: number;
  bestStreak: number;
}

function computeTotals(habits: readonly Habit[]): StatTotals {
  const today = todayISO();
  return habits.reduce<StatTotals>(
    (acc, h) => ({
      total: acc.total + 1,
      doneToday:
        acc.doneToday + (h.completed && h.lastCompletedDate === today ? 1 : 0),
      bestStreak: Math.max(acc.bestStreak, h.streak),
    }),
    { total: 0, doneToday: 0, bestStreak: 0 }
  );
}

export function HabitStats({ habits }: HabitStatsProps) {
  const { total, doneToday, bestStreak } = computeTotals(habits);

  return (
    <div className="bg-surface rounded-xl2 shadow-card overflow-hidden">
      <div className="text-center py-2 bg-surface-muted border-b border-border-default text-muted font-medium text-xs uppercase tracking-[0.15em]">
        Stats
      </div>
      <div className="grid grid-cols-3 divide-x divide-border-default/70 text-center">
        <Stat tone="neutral" label="Total Habits" value={String(total)} />
        <Stat
          tone={doneToday > 0 ? "success" : "neutral"}
          label="Completed Today"
          value={String(doneToday)}
        />
        <Stat
          tone="flame"
          label="Best Streak"
          value={bestStreak > 0 ? `🔥 ${bestStreak}` : "—"}
          suffix={bestStreak > 0 ? "days" : undefined}
        />
      </div>
    </div>
  );
}

type Tone = "neutral" | "success" | "flame";

function Stat({
  label,
  value,
  suffix,
  tone,
}: {
  label: string;
  value: string;
  suffix?: string;
  tone: Tone;
}) {
  const valueClass =
    tone === "success"
      ? "text-success"
      : tone === "flame"
      ? "text-flame-strong"
      : "text-ink";
  return (
    <div className="py-4 px-3">
      <div className="text-muted text-xs uppercase tracking-wide">{label}</div>
      <motion.div
        key={value}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className={`font-bold text-xl mt-1 nums ${valueClass}`}
      >
        {value}
        {suffix && (
          <span className="ml-1 text-sm font-semibold text-muted">
            {suffix}
          </span>
        )}
      </motion.div>
    </div>
  );
}
