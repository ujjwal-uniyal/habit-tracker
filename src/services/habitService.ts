import type { Habit } from "../models/habitModel";

const API = "http://localhost:3001";

export const todayISO = (): string => {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
};

const daysBetween = (aISO: string, bISO: string): number => {
  const a = new Date(`${aISO}T00:00:00`);
  const b = new Date(`${bISO}T00:00:00`);
  const ms = a.getTime() - b.getTime();
  return Math.round(ms / 86_400_000);
};

export async function getHabits(): Promise<Habit[]> {
  const res = await fetch(`${API}/habits`);
  if (!res.ok) throw new Error(`GET /habits failed: ${res.status}`);
  return (await res.json()) as Habit[];
}

export async function getHabit(id: string): Promise<Habit> {
  const res = await fetch(`${API}/habits/${id}`);
  if (!res.ok) throw new Error(`GET /habits/${id} failed: ${res.status}`);
  return (await res.json()) as Habit;
}

export async function createHabit(name: string): Promise<Habit> {
  const payload = {
    name: name.trim(),
    completed: false,
    streak: 0,
    lastCompletedDate: null,
  };
  const res = await fetch(`${API}/habits`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`POST /habits failed: ${res.status}`);
  return (await res.json()) as Habit;
}

export async function updateHabit(habit: Habit): Promise<Habit> {
  const res = await fetch(`${API}/habits/${habit.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(habit),
  });
  if (!res.ok) throw new Error(`PUT /habits/${habit.id} failed: ${res.status}`);
  return (await res.json()) as Habit;
}

export async function deleteHabit(id: string): Promise<void> {
  const res = await fetch(`${API}/habits/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error(`DELETE /habits/${id} failed: ${res.status}`);
}

export function computeToggle(habit: Habit, today: string = todayISO()): Habit {
  const last = habit.lastCompletedDate;

  if (habit.completed && last === today) {
    return {
      ...habit,
      completed: false,
      streak: Math.max(0, habit.streak - 1),
    };
  }

  let nextStreak: number;
  if (last === today) {
    // Re-marking after an un-toggle on the same day: restore the streak.
    nextStreak = habit.streak + 1;
  } else if (last === null) {
    nextStreak = 1;
  } else if (daysBetween(today, last) === 1) {
    nextStreak = habit.streak + 1;
  } else {
    nextStreak = 1;
  }

  return {
    ...habit,
    completed: true,
    streak: nextStreak,
    lastCompletedDate: today,
  };
}

export async function toggleComplete(habit: Habit): Promise<Habit> {
  const next = computeToggle(habit);
  if (next === habit) return habit;
  return updateHabit(next);
}

export function applyDailyRollover(
  habit: Habit,
  today: string = todayISO()
): Habit {
  const last = habit.lastCompletedDate;
  if (last === today) return habit;

  if (last === null) {
    return habit.completed ? { ...habit, completed: false } : habit;
  }

  const gap = daysBetween(today, last);
  if (gap <= 1) {
    return habit.completed ? { ...habit, completed: false } : habit;
  }
  return { ...habit, completed: false, streak: 0 };
}

export async function refreshDailyState(habits: Habit[]): Promise<Habit[]> {
  const today = todayISO();
  const results: Habit[] = [];
  for (const h of habits) {
    const rolled = applyDailyRollover(h, today);
    if (rolled !== h) {
      results.push(await updateHabit(rolled));
    } else {
      results.push(h);
    }
  }
  return results;
}

export function isDuplicateName(
  name: string,
  habits: readonly Habit[]
): boolean {
  const needle = name.trim().toLowerCase();
  return habits.some((h) => h.name.trim().toLowerCase() === needle);
}
