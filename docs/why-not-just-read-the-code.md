# Why not just read the code?

Because code says what the app does, not what it was meant to do. When the two differ, the code
cannot tell you which one is wrong. A short spec can.

Two small stories from the [to-do list example](../examples/) show this. The code in the
stories is short and imagined, not a real app.

## Case 1: completed tasks silently disappear

### The code alone

An AI agent is asked to let users finish tasks and keep the list tidy. It writes this:

```text
markDone(task):
  task.done = true
  archive(task)

nightly job:
  purgeArchive(olderThan: 30 days)
```

Read it by itself. Nothing looks wrong. Archives grow, so a cleanup job is a sensible chore.
The agent had no reason to doubt it.

The trouble is the words. The code says `done` and `archive`. The button says "Done". A
teammate says "completed". The user sees one thing: a task they finished. Three words for one
idea, and no way to tell from the code which behaviour was meant.

### What was meant

The [glossary](../examples/GLOSSARY.md) settles the words:

- [Completed](../examples/GLOSSARY.md#completed) is the state the user sees. "Done" is only
  the button label, and `done` is only a code name.
- [Archive](../examples/GLOSSARY.md#archive) is a storage detail. The user never sees one.

The [spec](../examples/docs/specs/tasks.md) says what the user can count on:

- `tasks.complete`: completing a task moves it to Completed, without deleting it.
- `tasks.keep-completed`: the to-do list SHALL keep a completed task until the user deletes it.
- `tasks.delete`: deleting is the only way a task is removed for good.

The [flow](../examples/docs/flows/task-list-user.md) shows the user's side: they finish an
errand, find it in Completed, and can reopen it.

### The mismatch becomes a bug

A user writes: "My completed tasks from last month are gone."

Without a spec, the team argues. Is a 30-day cleanup fine? Did anyone promise to keep
old tasks? The code does what the agent chose to do, so who is wrong?

With the spec, there is nothing to argue about. `tasks.keep-completed` says the app keeps a
completed task until the user deletes it. The nightly job breaks that rule. The code is wrong.

The agent fixes it with one line:

```text
nightly job:
- purgeArchive(olderThan: 30 days)
```

A test now guards the requirement. It is in the
[example tests](../examples/tests/tasks.test.ts), which are illustrative and not run against
an app:

```ts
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
```

### Could the linter have caught this?

No. The linter checks that requirement IDs are unique, that flow steps cite real IDs, and
that each requirement has a `covers:` tag somewhere in the tests. It does not run the tests.
It does not read the code. It cannot tell that a nightly job breaks a requirement.

What the spec gave you was a clear answer when the report came in, and a requirement to
write the test against. The test is what catches the next purge.

### The small win: one name per thing

The glossary lists `done` and "Done" as aliases of Completed. Specs and flows say
Completed. The code may keep `done`, and the button may keep "Done", but nobody mixes them up
in a review any more. A comment like "this purges done tasks" now has a clear meaning.

## Case 2: the spec was silent

The spec said that reopening a task moves it back to Active. It did not say where it goes.

Two agents, given the same task in separate runs, filled the gap in two ways. One put the
reopened task at the top of the list. The other put it back in its original position. Both
followed `tasks.reopen`. Both were fine by the spec, and the app behaved differently
depending on which run wrote the code.

The gap showed up when someone wrote the flow step "The user reopens the task and sees it
...". The sentence could not be finished without a decision.

This was a product decision, so the owner made it: a reopened task goes to the top of the
Active list, because the user just chose to look at it again. The spec gains one requirement
and one scenario. This is the text added to `examples/docs/specs/tasks.md`:

```diff
 ### Requirement: Reopen a task `tasks.reopen`

 When the user reopens a task, the to-do list SHALL move it from Completed back to Active.
 ...
+
+### Requirement: Place a reopened task `tasks.reopen-position`
+
+When the user reopens a task, the to-do list SHALL put it at the top of the Active list.
+
+#### Scenario: Reopen into a busy list
+
+- **GIVEN** "Call Sam" and "Pay rent" in Active
+- **AND** "Buy milk" in Completed
+- **WHEN** the user reopens "Buy milk"
+- **THEN** the first task in Active is "Buy milk"
```

The flow gains a step that cites the new ID, and a test guards it:

```ts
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
```

The agent whose code put the task back in its old position now changes it. That is the right
direction. The spec changed because intent was missing, not to describe whatever the code
happened to do.

## What to take from this

- Code tells you what happens. A spec tells you what was meant, so a mismatch is a bug and
  not a debate.
- One name per concept. When the code, the UI and the team each use a different word, the
  glossary says which one the spec uses.
- The linter checks the paperwork: IDs, citations and `covers:` tags. Tests check the
  behaviour. You need both.
- Change a spec when intent was missing or has changed. Never change it to match what the
  code happens to do.
