import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface HabitFormProps {
  onAdd: (name: string) => Promise<void> | void;
  isDuplicate: (name: string) => boolean;
}

export function HabitForm({ onAdd, isDuplicate }: HabitFormProps) {
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [shakeKey, setShakeKey] = useState(0);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = name.trim();
    if (trimmed.length === 0) {
      setError("Habit name cannot be empty.");
      setShakeKey((k) => k + 1);
      return;
    }
    if (isDuplicate(trimmed)) {
      setError("You already have a habit with this name.");
      setShakeKey((k) => k + 1);
      return;
    }
    setError(null);
    await onAdd(trimmed);
    setName("");
  }

  return (
    <motion.div
      key={shakeKey}
      animate={error ? { x: [0, -8, 8, -6, 6, 0] } : { x: 0 }}
      transition={{ duration: 0.35 }}
      className="bg-surface rounded-xl2 shadow-card p-4"
    >
      <form onSubmit={handleSubmit} className="flex gap-3">
        <input
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (error) setError(null);
          }}
          placeholder="Enter new habit..."
          className="flex-1 px-4 py-3 rounded-btn border border-border-default bg-surface text-ink placeholder-subtle outline-none focus:border-primary focus:ring-2 focus:ring-primary-soft transition"
          aria-invalid={error !== null}
        />
        <motion.button
          whileTap={{ scale: 0.96 }}
          type="submit"
          className="px-6 py-3 rounded-btn bg-primary hover:bg-primary-hover text-white font-semibold shadow-sm transition-colors"
        >
          Add
        </motion.button>
      </form>
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="text-danger text-sm mt-2"
            role="alert"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
