# Task List User Flows

Persona: a person keeping track of errands in a to-do list.

## Flow: Finish an errand

Goal: Finish an errand and confirm it is recorded

### Main success scenario

1. The user marks "Buy milk" complete. [tasks.complete]
2. The user finds "Buy milk" in Completed. [tasks.complete]

### Extensions

- **2a.** The task was marked complete by mistake:
  1. The user reopens "Buy milk". [tasks.reopen]

[tasks.complete]: ../specs/tasks.md#requirement-complete-a-task-taskscomplete
[tasks.reopen]: ../specs/tasks.md#requirement-reopen-a-task-tasksreopen
