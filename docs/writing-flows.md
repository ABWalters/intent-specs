# Writing flows

A flow follows one kind of user towards one goal. Use it to ask **whether the existing
requirements cover the whole journey**. A flow does not define behaviour; it points to the
[requirements](writing-specs.md) that do.

## Walk through the goal

The [to-do list flow][example] follows someone who wants to finish an errand and confirm it is
recorded. The main path is short:

```md
1. The user marks the task complete. [tasks.complete]
2. The user finds the task in Completed. [tasks.complete]
```

The same requirement covers both steps. If the person checked off the wrong task, they might
reopen it instead. Write that alternative as an extension of step 2 (`2a`), and cite
`[tasks.reopen]`. This is [Cockburn's use-case shape][cockburn]: a main path plus alternatives
attached to the step they change.

Name things by the term the specs use ("the task"), not by sample data. Describe the
person's action, not the position or colour of the checkbox. Keep each product
promise in the requirement rather than repeating it in the flow.

## Check what the journey depends on

Read each step and follow its citation. Does the requirement actually promise the outcome
the person needs? If the person needs to search completed tasks but no requirement promises
that, leave that step uncited. The linter will report it. Decide whether to add a requirement
or change the flow; don't cite the nearest match just to clear the report.

Keep one file per persona in `docs/flows/`. Within each flow, cite IDs as `[area.slug]`. Run
the linter with `--fix` to generate the link definitions at the end of the file. If you retitle
a requirement, the ID stays the same and `--fix` updates the link.

A citation connects a step to a requirement. A `covers:` tag connects a test to one. Neither
signal tells you whether the test passes or whether the requirement covers everything the
person needs.

[example]: ../examples/docs/flows/task-list-user.md
[cockburn]: https://alistaircockburn.com/Unifying%20us%20uc%20sm.pdf
