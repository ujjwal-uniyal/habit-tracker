import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import type { Habit } from "../models/habitModel";
import { HabitItem } from "./HabitItem";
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

function renderItem(habit: Habit) {
  const onToggle = vi.fn();
  const onDelete = vi.fn();
  const view = render(
    <MemoryRouter>
      <HabitItem habit={habit} onToggle={onToggle} onDelete={onDelete} />
    </MemoryRouter>
  );
  return { ...view, onToggle, onDelete };
}

describe("HabitItem", () => {
  it("renders the pending affordance when not completed today", () => {
    renderItem(makeHabit({ name: "Read", streak: 2 }));

    expect(
      screen.getByRole("button", { name: /mark done/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/pending/i)).toBeInTheDocument();
    expect(screen.getByText(/streak: 2 days/i)).toBeInTheDocument();
  });

  it("singularizes the streak label for one day", () => {
    renderItem(makeHabit({ streak: 1, lastCompletedDate: todayISO(), completed: true }));
    expect(screen.getByText(/streak: 1 day$/i)).toBeInTheDocument();
  });

  it("renders the completed affordance when completed today", () => {
    renderItem(
      makeHabit({
        name: "Read",
        completed: true,
        streak: 3,
        lastCompletedDate: todayISO(),
      })
    );

    expect(screen.getByRole("button", { name: /undo/i })).toBeInTheDocument();
    expect(screen.getByText(/completed today/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /read/i })).toHaveClass(
      "line-through"
    );
  });

  it("does not show the completed affordance when lastCompletedDate is a prior day", () => {
    // Before daily rollover runs: habit can carry a stale completed=true
    // from yesterday. HabitItem should still treat it as pending today.
    renderItem(
      makeHabit({
        completed: true,
        streak: 4,
        lastCompletedDate: "2026-04-20",
      })
    );

    expect(
      screen.getByRole("button", { name: /mark done/i })
    ).toBeInTheDocument();
  });

  it("calls onToggle with the habit when the action button is clicked", async () => {
    const user = userEvent.setup();
    const habit = makeHabit({ name: "Read" });
    const { onToggle } = renderItem(habit);

    await user.click(screen.getByRole("button", { name: /mark done/i }));
    expect(onToggle).toHaveBeenCalledWith(habit);
  });

  it("calls onDelete with the habit when Delete is clicked", async () => {
    const user = userEvent.setup();
    const habit = makeHabit({ name: "Read" });
    const { onDelete } = renderItem(habit);

    await user.click(screen.getByRole("button", { name: /delete/i }));
    expect(onDelete).toHaveBeenCalledWith(habit);
  });

  it("links to the habit detail route", () => {
    renderItem(makeHabit({ id: "abc", name: "Read" }));
    expect(screen.getByRole("link", { name: /read/i })).toHaveAttribute(
      "href",
      "/habits/abc"
    );
  });
});
