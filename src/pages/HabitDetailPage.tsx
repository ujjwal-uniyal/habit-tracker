import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import type { Habit } from "../models/habitModel";
import { getHabit, todayISO } from "../services/habitService";

export function HabitDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [habit, setHabit] = useState<Habit | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    (async () => {
      try {
        const data = await getHabit(id);
        if (!cancelled) {
          setHabit(data);
          setLoading(false);
        }
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : "Failed to load habit.");
          setLoading(false);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id]);

  const completedToday =
    habit !== null &&
    habit.completed &&
    habit.lastCompletedDate === todayISO();

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25 }}
      className="max-w-2xl mx-auto px-4 py-8 space-y-4"
    >
      <Link
        to="/"
        className="inline-flex items-center gap-1 text-brand-600 hover:text-brand-700 font-medium text-sm"
      >
        ← Back to all habits
      </Link>

      {loading && (
        <div className="bg-card rounded-xl2 shadow-card p-8 text-center text-muted">
          Loading habit...
        </div>
      )}

      {error && !loading && (
        <div className="bg-red-50 border border-red-200 text-danger rounded-lg px-4 py-3 text-sm">
          {error}
        </div>
      )}

      {habit && !loading && (
        <article className="bg-card rounded-xl2 shadow-card p-6 space-y-4">
          <h1 className="text-2xl font-bold text-ink">{habit.name}</h1>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-orange-50 border border-orange-100">
              <div className="text-sm text-slate-600">Current streak</div>
              <div className="text-3xl font-bold text-flame">
                🔥 {habit.streak}
              </div>
              <div className="text-xs text-slate-500 mt-1">
                {habit.streak === 1 ? "day" : "days"} in a row
              </div>
            </div>
            <div
              className={`p-4 rounded-lg border ${
                completedToday
                  ? "bg-green-50 border-green-100"
                  : "bg-slate-50 border-slate-100"
              }`}
            >
              <div className="text-sm text-slate-600">Status today</div>
              <div
                className={`text-2xl font-bold ${
                  completedToday ? "text-success" : "text-slate-500"
                }`}
              >
                {completedToday ? "✅ Completed" : "⏳ Pending"}
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 text-sm text-slate-600">
            Last completed:{" "}
            <span className="font-medium text-ink">
              {habit.lastCompletedDate ?? "Never"}
            </span>
          </div>
        </article>
      )}
    </motion.div>
  );
}
