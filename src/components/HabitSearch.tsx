import { motion } from "framer-motion";
import type { HabitFilter } from "../models/habitModel";

interface HabitSearchProps {
  query: string;
  filter: HabitFilter;
  onQueryChange: (q: string) => void;
  onFilterChange: (f: HabitFilter) => void;
}

const FILTERS: { id: HabitFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "done", label: "Done" },
  { id: "pending", label: "Pending" },
];

export function HabitSearch({
  query,
  filter,
  onQueryChange,
  onFilterChange,
}: HabitSearchProps) {
  return (
    <div className="bg-surface rounded-xl2 shadow-card p-4 flex flex-col sm:flex-row sm:items-center gap-3">
      <div className="relative flex-1">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-subtle">
          🔍
        </span>
        <input
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search habits..."
          className="w-full pl-9 pr-4 py-2.5 rounded-btn border border-border-default bg-surface text-ink placeholder-subtle outline-none focus:border-primary focus:ring-2 focus:ring-primary-soft transition"
        />
      </div>

      <div
        role="tablist"
        aria-label="Filter habits"
        className="relative flex items-center gap-1 bg-surface-muted rounded-btn p-1"
      >
        {FILTERS.map((f) => {
          const active = f.id === filter;
          return (
            <button
              key={f.id}
              role="tab"
              aria-selected={active}
              onClick={() => onFilterChange(f.id)}
              className={`relative px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
                active ? "text-white" : "text-secondary hover:text-ink"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 bg-primary rounded-md"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">{f.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
