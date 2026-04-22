export interface Habit {
  id: string;
  name: string;
  completed: boolean;
  streak: number;
  lastCompletedDate: string | null;
}

export type HabitFilter = "all" | "done" | "pending";
