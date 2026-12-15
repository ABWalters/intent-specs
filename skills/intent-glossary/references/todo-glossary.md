# To-do list glossary example

People use “remove a task” to mean two different things: take it out of the
Active view, or delete its record. Record just enough vocabulary to distinguish
them. This example uses a table, not a required file format.

| Term | Meaning |
|---|---|
| Active | The task-list view for tasks that are not currently complete. |
| Completed | The task-list view for tasks marked complete. A completed task is not a deleted task. |
| Reopen | Mark a completed task as no longer complete. |

The glossary settles what **Completed** means. The requirement `tasks.complete`
still owns the rule that marking a task complete moves it from Active to
Completed without deleting it. The requirement `tasks.reopen` owns the reverse
move. A flow can say “Reopen the task from Completed” without defining those
terms again. If “remove” appears on a button, confirm what it does before
replacing or standardising its wording.

The table is enough here: it makes the important distinction easy to spot.
It does not need an alias column, required headings, or a schema.
