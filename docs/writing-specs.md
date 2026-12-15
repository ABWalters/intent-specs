# Writing specs

Use the spec to settle what someone should be able to do or rely on. Start with a moment that
matters to a user, then ask what they should see afterwards and what must not be lost.

## Decide what belongs

Suppose someone checks off “Buy milk”. “The task disappears” leaves room for two very different
results: it moves out of the way, or it is deleted. If people need a record of what they did,
write that outcome down: completing a task moves it from Active to Completed without deleting
it. That is the promise in the [example requirement][complete].

| Where | What to put there |
|---|---|
| Spec | The task leaves Active and can still be found in Completed. |
| Code | How the app saves completion and filters each list. |
| Plan or issue | How to build the Completed view, or the open question of whether to let people undo completion. |
| Test | Mark “Buy milk” complete, then check it is absent from Active and present in Completed. Cite `covers: tasks.complete`. |

Once you agree on a new behaviour, put it in the spec. The plan can then close without taking
the decision about how the product should behave with it.

State the requirement in general terms, such as "a task". Scenario values (names, dates,
counts) are examples; only the requirement text binds.

The linter skips `README.md` (any case) when it scans a specs or flows folder, so a README can
hold an index or ID map. Requirement IDs must be unique across the whole `--root` tree, not
only the files you pass to it.

## Check the outcome, not the method

Try reading the requirement with someone who hasn't seen the code. Can they tell whether the
result is right if the task is still in Active, or if it can't be found anywhere? Both should
fail. A test that checks only the saved completion flag misses both cases. Read the assertions,
not just the `covers:` tag: the tag links the check to the requirement, but does not judge it.

Use [a flow](writing-flows.md) to check what happens before and after the requirement. See
[Why intent specs](why-intent-specs.md) for when keeping a canonical spec is useful.

[complete]: ../examples/docs/specs/tasks.md#requirement-complete-a-task-taskscomplete
