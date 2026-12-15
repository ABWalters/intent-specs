# Task List User Flows

Persona: a person keeping track of errands in a to-do list.

## Flow: Finish an errand

Goal: Finish an errand and confirm it is recorded

### Main success scenario

1. The user marks the task complete. [tasks.complete]
2. The user is back on the Active list. [tasks.after-complete]
3. The user finds the task in Completed. [tasks.complete]

### Extensions

- **3a.** The task was marked complete by mistake:
  1. The user reopens the task. [tasks.reopen]
  2. The user finds the task back in Active. [tasks.reopen-position]
- **3b.** The user no longer wants a record of the task:
  1. The user deletes the task. [tasks.delete]

[tasks.after-complete]: ../specs/tasks.md#requirement-return-to-the-active-list-after-completing-tasksafter-complete
[tasks.complete]: ../specs/tasks.md#requirement-complete-a-task-taskscomplete
[tasks.delete]: ../specs/tasks.md#requirement-delete-a-task-tasksdelete
[tasks.reopen]: ../specs/tasks.md#requirement-reopen-a-task-tasksreopen
[tasks.reopen-position]: ../specs/tasks.md#requirement-place-a-reopened-task-tasksreopen-position
