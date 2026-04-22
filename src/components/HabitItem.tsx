import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import type { Habit } from "../models/habitModel";
import { todayISO } from "../services/habitService";

interface HabitItemProps {
  habit: Habit;
  onToggle: (habit: Habit) => void;
  onDelete: (habit: Habit) => void;
}

function pickIcon(name: string): string {
  const n = name.toLowerCase();
  if (n.includes("read") || n.includes("book")) return "📖";
  if (n.includes("exercise") || n.includes("run") || n.includes("gym"))
    return "🏃";
  if (n.includes("code") || n.includes("practice")) return "💻";
  if (n.includes("water") || n.includes("drink")) return "💧";
  if (n.includes("meditate") || n.includes("yoga")) return "🧘";
  if (n.includes("sleep")) return "😴";
  return "🎯";
}

export function HabitItem({ habit, onToggle, onDelete }: HabitItemProps) {
  const completedToday =
    habit.completed && habit.lastCompletedDate === todayISO();

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 8, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: -16, scale: 0.95 }}
      transition={{ type: "spring", stiffness: 300, damping: 28 }}
      className={`relative bg-surface rounded-xl2 shadow-card overflow-hidden transition-colors duration-200 ${
        completedToday
          ? "bg-[color:var(--success-soft)] ring-1 ring-[color:var(--success)]/20"
          : ""
      }`}
    >
      {completedToday && (
        <span
          aria-hidden
          className="absolute left-0 top-0 bottom-0 w-1 bg-success"
        />
      )}

      <header className="flex items-center gap-2 px-5 py-3 border-b border-border-default/60">
        <span className="text-xl" aria-hidden>
          {pickIcon(habit.name)}
        </span>
        <Link
          to={`/habits/${habit.id}`}
          className={`font-semibold transition-colors ${
            completedToday
              ? "line-through text-muted"
              : "text-ink hover:text-primary"
          }`}
        >
          {habit.name}
        </Link>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
        <div className="flex flex-col gap-1.5">
          <span className="inline-flex items-center gap-1.5 self-start px-2.5 py-1 rounded-chip bg-flame-soft text-flame-strong text-xs font-semibold tracking-wide">
            <span aria-hidden>🔥</span>
            <span className="nums">
              Streak: {habit.streak} {habit.streak === 1 ? "day" : "days"}
            </span>
          </span>
          {completedToday ? (
            <span className="inline-flex items-center gap-1.5 self-start px-2.5 py-1 rounded-chip bg-success-soft text-success text-xs font-semibold tracking-wide">
              <span aria-hidden>✅</span> Completed today
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 self-start px-2.5 py-1 rounded-chip bg-surface-muted text-secondary text-xs font-semibold tracking-wide">
              <span aria-hidden>⏳</span> Pending
            </span>
          )}
        </div>

        <div className="flex gap-2">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => onToggle(habit)}
            className={`px-4 py-2 rounded-btn text-sm font-semibold shadow-sm transition-colors ${
              completedToday
                ? "bg-surface-muted text-secondary hover:bg-border-default"
                : "bg-success text-white hover:brightness-110"
            }`}
          >
            {completedToday ? "Undo" : "Mark done"}
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => onDelete(habit)}
            className="px-4 py-2 rounded-btn bg-danger text-white text-sm font-semibold shadow-sm hover:brightness-110 transition"
          >
            Delete
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
