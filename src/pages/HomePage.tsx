import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import type { Habit, HabitFilter } from "../models/habitModel";
import {
  createHabit,
  deleteHabit,
  getHabits,
  isDuplicateName,
  refreshDailyState,
  toggleComplete,
} from "../services/habitService";
import { HabitForm } from "../components/HabitForm";
import { HabitSearch } from "../components/HabitSearch";
import { HabitStats } from "../components/HabitStats";
import { HabitList } from "../components/HabitList";

export function HomePage() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<HabitFilter>("all");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const raw = await getHabits();
        const rolled = await refreshDailyState(raw);
        if (!cancelled) {
          setHabits(rolled);
          setLoading(false);
        }
      } catch (e) {
        if (!cancelled) {
          setError(
            e instanceof Error ? e.message : "Failed to load habits."
          );
          setLoading(false);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  async function handleAdd(name: string): Promise<void> {
    try {
      const created = await createHabit(name);
      setHabits((prev) => [...prev, created]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to add habit.");
    }
  }

  async function handleToggle(habit: Habit): Promise<void> {
    try {
      const updated = await toggleComplete(habit);
      setHabits((prev) => prev.map((h) => (h.id === habit.id ? updated : h)));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to toggle habit.");
    }
  }

  async function handleDelete(habit: Habit): Promise<void> {
    try {
      await deleteHabit(habit.id);
      setHabits((prev) => prev.filter((h) => h.id !== habit.id));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to delete habit.");
    }
  }

  const visibleHabits = useMemo(() => {
    const q = query.trim().toLowerCase();
    return habits.filter((h) => {
      const matchesQuery = q.length === 0 || h.name.toLowerCase().includes(q);
      if (!matchesQuery) return false;
      if (filter === "done") return h.completed;
      if (filter === "pending") return !h.completed;
      return true;
    });
  }, [habits, query, filter]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25 }}
      className="max-w-2xl mx-auto px-4 py-8 space-y-4"
    >
      <header className="text-center py-2">
        <h1 className="text-3xl font-bold text-ink flex items-center justify-center gap-2">
          <span role="img" aria-label="brain">
            🧠
          </span>
          Habit Tracker
        </h1>
        <p className="text-muted text-sm mt-1">
          Calm, focused daily follow-through.
        </p>
      </header>

      <HabitForm
        onAdd={handleAdd}
        isDuplicate={(n) => isDuplicateName(n, habits)}
      />

      <HabitSearch
        query={query}
        filter={filter}
        onQueryChange={setQuery}
        onFilterChange={setFilter}
      />

      <HabitStats habits={habits} />

      {error && (
        <div className="bg-red-50 border border-red-200 text-danger rounded-lg px-4 py-2 text-sm">
          {error}
        </div>
      )}

      {loading ? (
        <div className="bg-card rounded-xl2 shadow-card p-8 text-center text-muted">
          Loading habits...
        </div>
      ) : (
        <HabitList
          habits={visibleHabits}
          onToggle={handleToggle}
          onDelete={handleDelete}
          emptyMessage={
            habits.length === 0
              ? "No habits yet — add one above to get started."
              : "No habits match this search / filter."
          }
        />
      )}
    </motion.div>
  );
}
