// Illustrative only: `createTodoList` is an imagined API and no example app runs these tests.
// The linter reads the `covers:` comments; it does not run the tests.
import { describe, it, expect, vi, afterEach } from "vitest";
import { createTodoList } from "./todo-list";

const DAY = 24 * 60 * 60 * 1000;

afterEach(() => vi.useRealTimers());

describe("tasks", () => {
  // covers: tasks.complete
  it("moves a completed task from Active to Completed", () => {
    const list = createTodoList();
    list.add("Buy milk");

    list.complete("Buy milk");

    expect(list.active()).not.toContain("Buy milk");
    expect(list.completed()).toContain("Buy milk");
  });

  // covers: tasks.after-complete
  it("shows the Active list after a task is completed", () => {
    const list = createTodoList();
    list.add("Buy milk");
    list.add("Call Sam");

    list.complete("Buy milk");

    expect(list.currentView()).toBe("active");
    expect(list.active()).toEqual(["Call Sam"]);
  });

  // covers: tasks.keep-completed
  it("never removes a completed task automatically", () => {
    vi.useFakeTimers();
    const list = createTodoList();
    list.add("Buy milk");
    list.complete("Buy milk");

    vi.advanceTimersByTime(90 * DAY);
    list.runNightlyJobs();

    expect(list.completed()).toContain("Buy milk");
  });

  // covers: tasks.reopen
  it("moves a reopened task from Completed to Active", () => {
    const list = createTodoList();
    list.add("Buy milk");
    list.complete("Buy milk");

    list.reopen("Buy milk");

    expect(list.completed()).not.toContain("Buy milk");
    expect(list.active()).toContain("Buy milk");
  });

  // covers: tasks.reopen-position
  it("puts a reopened task at the top of Active", () => {
    const list = createTodoList();
    list.add("Buy milk");
    list.complete("Buy milk");
    list.add("Call Sam");
    list.add("Pay rent");

    list.reopen("Buy milk");

    expect(list.active()[0]).toBe("Buy milk");
  });

  // covers: tasks.delete
  it("removes a deleted task for good", () => {
    const list = createTodoList();
    list.add("Buy milk");
    list.complete("Buy milk");

    list.delete("Buy milk");

    expect(list.active()).not.toContain("Buy milk");
    expect(list.completed()).not.toContain("Buy milk");
  });
});
