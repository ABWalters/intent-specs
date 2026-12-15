# Flows: how a persona moves through the specs

A flow is one persona reaching one goal across several capabilities. It adds no behaviour of
its own; it points at the requirements that define each step, so a step that points nowhere
shows a gap in the specs.

## Where and shape

- `docs/flows/<persona>.md`, one file per persona holding many flows. Copy
  `flows-template.md`; the schema is `flows.mdschema.yml`.
- `## Flow: <goal>` with a `Goal:` line, then `### Main success scenario` as numbered steps and
  `### Extensions` as lettered items (`3a`, `3b`) naming the condition, each with numbered
  sub-steps.
- Name things by the term the specs use ("the task"), not by sample data; concrete values
  belong in scenarios and tests.
- A step is one sentence of intent, not a UI walkthrough. Cite the requirement that defines it
  as `[area.slug]`, after the sentence or on the next line. One step may cite several.
- A step with no citation is a coverage gap. Do not mark it; the lint lists it on every run.
  Never write status words (done, TODO, WIP) in a flow.
- A flow cites requirements only. It never restates a requirement's behaviour.

## Requirements being cited

A requirement is a heading in a spec file whose last token is its ID in a code span:
``### Requirement: Complete a task `tasks.complete` ``. IDs are `area.slug`, lowercase with
hyphens, unique across the specs tree and never renamed or reused.

## Citations and the footer

- Cite with a reference link: `[tasks.complete]`. Do not write the URL.
- The footer is the block of `[tasks.complete]: ../specs/tasks.md#<github-slug>`
  lines at the end of the file. `intent-specs-lint --fix` writes it, sorted by ID. Never edit
  it by hand; after adding, removing or renaming a citation, run `--fix`.
- The anchor is GitHub's heading slug of the requirement heading, with the ID included and
  its backticks and dot dropped: ``### Requirement: Complete a task `tasks.complete` `` becomes
  `#requirement-complete-a-task-taskscomplete`. Renaming a requirement's name changes the
  anchor, which `--fix` repairs; the ID never changes.

## Tests

Tests name the requirement they check with a comment, `covers: tasks.complete` (a comma
list covers several). The lint reports requirements no test covers and errors on a `covers:`
ID that does not exist. The tag links a test to intent; it does not say whether the test passes.

## Maintaining

- Merging a change that adds or alters a journey: edit the persona's flow in the same PR.
- Removing a requirement: remove or retarget the flow steps that cite it (the lint errors on a
  dangling citation).
