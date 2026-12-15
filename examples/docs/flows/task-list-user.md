# Task List User Flows

Persona: a person keeping track of errands in a to-do list.

## Flow: Finish an errand

Goal: Finish an errand and confirm it is recorded

### Main success scenario

1. The user marks "Buy milk" complete. [tasks.complete]
2. The user is back on the Active list. [tasks.after-complete]
3. The user finds "Buy milk" in Completed. [tasks.complete]

### Extensions

- **3a.** The task was marked complete by mistake:
  1. The user reopens "Buy milk". [tasks.reopen]
  2. The user sees "Buy milk" at the top of the Active list. [tasks.reopen-position]
- **3b.** The user no longer wants a record of the task:
  1. The user deletes "Buy milk". [tasks.delete]

[tasks.after-complete]: ../specs/tasks.md#requirement-return-to-the-active-list-after-completing-tasksafter-complete
[tasks.complete]: ../specs/tasks.md#requirement-complete-a-task-taskscomplete
[tasks.delete]: ../specs/tasks.md#requirement-delete-a-task-tasksdelete
[tasks.reopen]: ../specs/tasks.md#requirement-reopen-a-task-tasksreopen
[tasks.reopen-position]: ../specs/tasks.md#requirement-place-a-reopened-task-tasksreopen-position
