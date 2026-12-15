## Things

### Task

One errand the user wants to track, such as "Buy milk". A task is either Active or Completed
until the user deletes it.

- **Related:** [Active](#active), [Completed](#completed), [Delete](#delete).

### Home page

The first screen the user sees. It shows the Active list.

- **Is not:** the Completed list. The user has to open that one.
- **Related:** [Active](#active), [Completed](#completed).

## Lifecycle

### Active

A task the user still has to do. Active tasks appear on the Home page.

- **Is not:** Completed. A task is in one of the two, never both.
- **Related:** [Completed](#completed), [Home page](#home-page), [Reopen](#reopen).

### Completed

A task the user has finished. The user can see it in the Completed list and reopen it. It
stays there until the user deletes it.

- **Is not:** Deleted. A Completed task is kept and visible; a deleted task is gone.
- **Replaces:** "done" (the name in code and the button label), "finished", "archived".
- **Related:** [Delete](#delete), [Active](#active), [Done](#done), [Archive](#archive),
  [Reopen](#reopen).

### Reopen

Move a Completed task back to Active, for example after completing it by mistake.

- **Related:** [Completed](#completed), [Active](#active).

### Delete

Remove a task for good. It is the only way a task leaves the list.

- **Is not:** completing a task. A Completed task is kept.
- **Related:** [Completed](#completed), [Task](#task).

## Words to keep out of specs

### Done

The label on the button that completes a task. It names a button, not a state. Specs, flows and
docs say Completed. Code may keep the name `done`.

- **Is not:** a separate state. It is the same thing as Completed.
- **Related:** [Completed](#completed).

### Archive

A storage detail. Code may move a task to an archive, but the user never sees one. The
product has no archived state.

- **Is not:** Completed. A Completed task is visible and can be reopened. An archive is not
  something the user can reach.
- **Is not:** Delete. Archiving a task does not remove it for good.
- **Related:** [Completed](#completed), [Delete](#delete).
