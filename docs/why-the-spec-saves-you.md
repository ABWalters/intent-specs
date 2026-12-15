# A worked example: what the spec saves you

Two small stories from the [to-do list example](../examples/). The code in them is short
pseudocode, not a real module. Both stories show the same thing: code says what it does, and
only a spec says what it was meant to do.

## Case 1: completed tasks silently disappear

### The code alone

A developer writes this:

```text
markDone(task):
  task.done = true
  archive(task)

nightly job:
  purgeArchive(olderThan: 30 days)
```

Read it by itself. Nothing looks wrong. Archives grow, so a cleanup job is a sensible chore.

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
old tasks? The code does what its author meant, so who is wrong?

With the spec, there is nothing to argue about. `tasks.keep-completed` says the app keeps a
completed task until the user deletes it. The nightly job breaks that rule. The code is wrong.

The fix is one line:

```text
nightly job:
- purgeArchive(olderThan: 30 days)
```

And a test now guards the requirement. It is in the
[example tests](../examples/tests/tasks.test.ts):

```text
// covers: tasks.keep-completed
// task = addCompletedTask("Buy milk", completedAt: 90 days ago)
// runAllBackgroundJobs()
// expect task in Completed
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

Two developers filled the gap in two ways. One put the reopened task at the top of the list.
The other put it back in its original position. Both followed `tasks.reopen`. Both were fine
by the spec, and the app behaved differently depending on who wrote the code.

The gap showed up when someone wrote the flow step "The user reopens Buy milk and sees it
...". The sentence could not be finished without a decision.

This was a product decision, so the owner made it: a reopened task goes to the top of the
Active list, because the user just chose to look at it again. The spec gained
`tasks.reopen-position`, the flow gained a step that cites it, and the tests followed:

```text
// covers: tasks.reopen-position
// addTask("Call Sam"); addTask("Pay rent")
// task = addCompletedTask("Buy milk")
// reopen(task)
// expect first(Active) == task
```

One developer's code now changed to match. That is the right direction. The spec changed
because intent was missing, not to describe whatever the code happened to do.

## What to take from this

- Code tells you what happens. A spec tells you what was meant, so a mismatch is a bug and
  not a debate.
- One name per concept. When the code, the UI and the team each use a different word, the
  glossary says which one the spec uses.
- The linter checks the paperwork: IDs, citations and `covers:` tags. Tests check the
  behaviour. You need both.
- Change a spec when intent was missing or has changed. Never change it to match what the
  code happens to do.
