import { describe, it, expect } from "vitest";
import type { Habit } from "../models/habitModel";
import {
  applyDailyRollover,
  computeToggle,
  isDuplicateName,
  todayISO,
} from "./habitService";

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

describe("todayISO", () => {
  it("returns a yyyy-mm-dd string", () => {
    expect(todayISO()).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});

describe("computeToggle", () => {
  const today = "2026-04-22";
  const yesterday = "2026-04-21";
  const threeDaysAgo = "2026-04-19";

  it("starts a streak at 1 when habit has never been completed", () => {
    const h = makeHabit({ completed: false, streak: 0, lastCompletedDate: null });
    const next = computeToggle(h, today);
    expect(next).toMatchObject({
      completed: true,
      streak: 1,
      lastCompletedDate: today,
    });
  });

  it("increments the streak when last completion was yesterday", () => {
    const h = makeHabit({
      completed: false,
      streak: 4,
      lastCompletedDate: yesterday,
    });
    const next = computeToggle(h, today);
    expect(next).toMatchObject({
      completed: true,
      streak: 5,
      lastCompletedDate: today,
    });
  });

  it("resets the streak to 1 when a day was skipped", () => {
    const h = makeHabit({
      completed: false,
      streak: 10,
      lastCompletedDate: threeDaysAgo,
    });
    const next = computeToggle(h, today);
    expect(next).toMatchObject({
      completed: true,
      streak: 1,
      lastCompletedDate: today,
    });
  });

  it("un-toggles same-day completion and decrements the streak by 1", () => {
    const h = makeHabit({
      completed: true,
      streak: 3,
      lastCompletedDate: today,
    });
    const next = computeToggle(h, today);
    expect(next).toMatchObject({
      completed: false,
      streak: 2,
      lastCompletedDate: today,
    });
  });

  it("never drives the streak negative on un-toggle", () => {
    const h = makeHabit({
      completed: true,
      streak: 0,
      lastCompletedDate: today,
    });
    const next = computeToggle(h, today);
    expect(next.streak).toBe(0);
    expect(next.completed).toBe(false);
  });

  it("restores the streak when re-marking after a same-day un-toggle", () => {
    // lastCompletedDate === today but completed === false happens right
    // after an un-toggle. Re-marking should symmetrically reverse the
    // un-toggle — bump the streak back by 1.
    const h = makeHabit({
      completed: false,
      streak: 2,
      lastCompletedDate: today,
    });
    const next = computeToggle(h, today);
    expect(next).toMatchObject({
      completed: true,
      streak: 3,
      lastCompletedDate: today,
    });
  });

  it("does not mutate the input habit", () => {
    const h = makeHabit({
      completed: false,
      streak: 1,
      lastCompletedDate: yesterday,
    });
    const snapshot = { ...h };
    computeToggle(h, today);
    expect(h).toEqual(snapshot);
  });
});

describe("applyDailyRollover", () => {
  const today = "2026-04-22";
  const yesterday = "2026-04-21";
  const threeDaysAgo = "2026-04-19";

  it("returns the same reference when last completion was today", () => {
    const h = makeHabit({
      completed: true,
      streak: 5,
      lastCompletedDate: today,
    });
    expect(applyDailyRollover(h, today)).toBe(h);
  });

  it("clears the completed flag when last completion was yesterday, preserving streak", () => {
    const h = makeHabit({
      completed: true,
      streak: 5,
      lastCompletedDate: yesterday,
    });
    const rolled = applyDailyRollover(h, today);
    expect(rolled).toMatchObject({
      completed: false,
      streak: 5,
      lastCompletedDate: yesterday,
    });
  });

  it("resets streak to 0 when a day was skipped", () => {
    const h = makeHabit({
      completed: true,
      streak: 10,
      lastCompletedDate: threeDaysAgo,
    });
    const rolled = applyDailyRollover(h, today);
    expect(rolled).toMatchObject({
      completed: false,
      streak: 0,
    });
  });

  it("clears completed on habits that have never been completed but are somehow marked", () => {
    const h = makeHabit({
      completed: true,
      streak: 0,
      lastCompletedDate: null,
    });
    const rolled = applyDailyRollover(h, today);
    expect(rolled.completed).toBe(false);
  });

  it("is a no-op for pending habits that have never been completed", () => {
    const h = makeHabit({
      completed: false,
      streak: 0,
      lastCompletedDate: null,
    });
    expect(applyDailyRollover(h, today)).toBe(h);
  });
});

describe("isDuplicateName", () => {
  const habits: Habit[] = [
    makeHabit({ id: "1", name: "Read" }),
    makeHabit({ id: "2", name: "Exercise" }),
  ];

  it("detects exact match", () => {
    expect(isDuplicateName("Read", habits)).toBe(true);
  });

  it("is case-insensitive", () => {
    expect(isDuplicateName("READ", habits)).toBe(true);
    expect(isDuplicateName("read", habits)).toBe(true);
  });

  it("ignores surrounding whitespace", () => {
    expect(isDuplicateName("  Exercise  ", habits)).toBe(true);
  });

  it("returns false for unique names", () => {
    expect(isDuplicateName("Meditate", habits)).toBe(false);
  });

  it("returns false on an empty list", () => {
    expect(isDuplicateName("Read", [])).toBe(false);
  });
});
