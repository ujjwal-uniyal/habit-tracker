import { AnimatePresence, motion } from "framer-motion";
import type { Habit } from "../models/habitModel";
import { HabitItem } from "./HabitItem";

interface HabitListProps {
  habits: readonly Habit[];
  onToggle: (habit: Habit) => void;
  onDelete: (habit: Habit) => void;
  emptyMessage?: string;
}

export function HabitList({
  habits,
  onToggle,
  onDelete,
  emptyMessage = "No habits yet — add one above to get started.",
}: HabitListProps) {
  if (habits.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-card rounded-xl2 shadow-card p-8 text-center text-muted"
      >
        {emptyMessage}
      </motion.div>
    );
  }

  return (
    <motion.div layout className="flex flex-col gap-3">
      <AnimatePresence initial={false}>
        {habits.map((h) => (
          <HabitItem
            key={h.id}
            habit={h}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
