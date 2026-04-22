import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { HabitSearch } from "./HabitSearch";

describe("HabitSearch", () => {
  it("emits the query on every keystroke", async () => {
    const user = userEvent.setup();
    const onQueryChange = vi.fn();
    render(
      <HabitSearch
        query=""
        filter="all"
        onQueryChange={onQueryChange}
        onFilterChange={vi.fn()}
      />
    );

    await user.type(screen.getByPlaceholderText(/search habits/i), "read");
    expect(onQueryChange).toHaveBeenCalledTimes(4);
    expect(onQueryChange).toHaveBeenLastCalledWith("d");
  });

  it("marks the active filter tab as selected", () => {
    render(
      <HabitSearch
        query=""
        filter="done"
        onQueryChange={vi.fn()}
        onFilterChange={vi.fn()}
      />
    );

    const done = screen.getByRole("tab", { name: /done/i });
    const all = screen.getByRole("tab", { name: /all/i });
    expect(done).toHaveAttribute("aria-selected", "true");
    expect(all).toHaveAttribute("aria-selected", "false");
  });

  it("emits the filter id on tab click", async () => {
    const user = userEvent.setup();
    const onFilterChange = vi.fn();
    render(
      <HabitSearch
        query=""
        filter="all"
        onQueryChange={vi.fn()}
        onFilterChange={onFilterChange}
      />
    );

    await user.click(screen.getByRole("tab", { name: /pending/i }));
    expect(onFilterChange).toHaveBeenCalledWith("pending");
  });
});
