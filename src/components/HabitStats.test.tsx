import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import type { Habit } from "../models/habitModel";
import { HabitStats } from "./HabitStats";
import { todayISO } from "../services/habitService";

function makeHabit(overrides: Partial<Habit> = {}): Habit {
  return {
    id: "1",
    name: "Read",
    completed: false,
    streak: 0,
    lastCompletedDate: null,
    ...overrides,
  };
}

describe("HabitStats", () => {
  it("renders zero state for an empty list", () => {
    render(<HabitStats habits={[]} />);
    expect(screen.getByText(/total habits/i).nextSibling).toHaveTextContent("0");
    expect(screen.getByText(/completed today/i).nextSibling).toHaveTextContent(
      "0"
    );
    expect(screen.getByText(/best streak/i).nextSibling).toHaveTextContent("—");
  });

  it("counts totals, today's completions, and best streak", () => {
    const today = todayISO();
    const habits: Habit[] = [
      makeHabit({
        id: "1",
        name: "Read",
        completed: true,
        streak: 7,
        lastCompletedDate: today,
      }),
      makeHabit({
        id: "2",
        name: "Exercise",
        completed: false,
        streak: 2,
        lastCompletedDate: "2026-04-20",
      }),
      makeHabit({
        id: "3",
        name: "Meditate",
        completed: true,
        streak: 3,
        lastCompletedDate: today,
      }),
    ];

    render(<HabitStats habits={habits} />);

    expect(screen.getByText(/total habits/i).nextSibling).toHaveTextContent("3");
    expect(screen.getByText(/completed today/i).nextSibling).toHaveTextContent(
      "2"
    );
    expect(screen.getByText(/best streak/i).nextSibling).toHaveTextContent(/7/);
    expect(screen.getByText(/days/i)).toBeInTheDocument();
  });

  it("does not count completions from prior days as done today", () => {
    const habits: Habit[] = [
      makeHabit({
        id: "1",
        completed: true,
        streak: 4,
        lastCompletedDate: "2026-04-20",
      }),
    ];

    render(<HabitStats habits={habits} />);
    expect(screen.getByText(/completed today/i).nextSibling).toHaveTextContent(
      "0"
    );
  });
});
