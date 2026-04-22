import { describe, it, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { HabitForm } from "./HabitForm";

describe("HabitForm", () => {
  it("calls onAdd with the trimmed name when valid", async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn().mockResolvedValue(undefined);
    render(<HabitForm onAdd={onAdd} isDuplicate={() => false} />);

    await user.type(screen.getByPlaceholderText(/enter new habit/i), "  Read  ");
    await user.click(screen.getByRole("button", { name: /add/i }));

    expect(onAdd).toHaveBeenCalledTimes(1);
    expect(onAdd).toHaveBeenCalledWith("Read");
  });

  it("clears the input after a successful add", async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn().mockResolvedValue(undefined);
    render(<HabitForm onAdd={onAdd} isDuplicate={() => false} />);

    const input = screen.getByPlaceholderText(/enter new habit/i);
    await user.type(input, "Meditate");
    await user.click(screen.getByRole("button", { name: /add/i }));

    expect(input).toHaveValue("");
  });

  it("blocks empty submissions and shows an inline error", async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<HabitForm onAdd={onAdd} isDuplicate={() => false} />);

    await user.click(screen.getByRole("button", { name: /add/i }));

    expect(onAdd).not.toHaveBeenCalled();
    expect(await screen.findByRole("alert")).toHaveTextContent(/empty/i);
  });

  it("blocks duplicate names and shows an inline error", async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<HabitForm onAdd={onAdd} isDuplicate={() => true} />);

    await user.type(screen.getByPlaceholderText(/enter new habit/i), "Read");
    await user.click(screen.getByRole("button", { name: /add/i }));

    expect(onAdd).not.toHaveBeenCalled();
    expect(await screen.findByRole("alert")).toHaveTextContent(
      /already have a habit with this name/i
    );
  });

  it("clears the error as soon as the user starts editing", async () => {
    const user = userEvent.setup();
    render(<HabitForm onAdd={vi.fn()} isDuplicate={() => false} />);

    await user.click(screen.getByRole("button", { name: /add/i }));
    expect(await screen.findByRole("alert")).toBeInTheDocument();

    await user.type(screen.getByPlaceholderText(/enter new habit/i), "R");
    await waitFor(() =>
      expect(screen.queryByRole("alert")).not.toBeInTheDocument()
    );
  });
});
