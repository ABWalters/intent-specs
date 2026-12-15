# intent-specs

This repo provides three skills for working with agents. They keep your terminology consistent
and track product intent and key flows alongside the code.

- `intent-specs`: write down the intended behaviour, one requirement per behaviour.
- `intent-flows`: write down key user flows, citing the requirements they use.
- `intent-glossary`: one standard set of words for people and agents.

I tried [OpenSpec](https://github.com/Fission-AI/OpenSpec), GitHub Spec Kit and similar tools.
The one thing I got from them was a canonical set of specs that define how the product
behaves. That set helps when planning new features, fixing bugs and describing what the app
does. OpenSpec inspired the format here. If you wonder why not just read the code, see
[Why not just read the code?](docs/why-not-just-read-the-code.md).

A small linter checks the specs, flows and test tags. The examples below come from the bundled
[to-do list example](examples/).

## intent-specs

Write down what the app should do. Each requirement has a stable ID, and tests cite it with
`covers: <id>`. Update the spec in the same pull request as the change it describes.

```md
### Requirement: Complete a task `tasks.complete`

When the user marks a task complete, the to-do list SHALL move it from Active to Completed
without deleting it.

#### Scenario: Complete an active task

- **GIVEN** "Buy milk" in Active
- **WHEN** the user marks it complete
- **THEN** it no longer appears in Active
- **AND** it appears in Completed

### Requirement: Keep completed tasks `tasks.keep-completed`

The to-do list SHALL keep a completed task until the user deletes it.

#### Scenario: Never removed automatically

- **GIVEN** "Buy milk" was completed 90 days ago
- **WHEN** the user opens Completed
- **THEN** "Buy milk" appears in Completed

### Requirement: Place a reopened task `tasks.reopen-position`

When the user reopens a task, the to-do list SHALL put it at the top of the Active list.

#### Scenario: Reopen into a busy list

- **GIVEN** "Call Sam" and "Pay rent" in Active
- **AND** "Buy milk" in Completed
- **WHEN** the user reopens "Buy milk"
- **THEN** the first task in Active is "Buy milk"
```

## intent-flows

Write down the key journeys of one kind of user. Each step cites the requirement that defines
it, so a step with no citation shows a gap in the specs.

```md
1. The user marks the task complete. [tasks.complete]
2. The user is back on the Active list. [tasks.after-complete]
3. The user finds the task in Completed. [tasks.complete]

- **3a.** The task was marked complete by mistake:
  1. The user reopens the task. [tasks.reopen]
  2. The user finds the task back in Active. [tasks.reopen-position]
```

Excerpt of the "Finish an errand" flow: the main steps, then one extension.

## intent-glossary

Give each product term one name, and say which names to avoid. Specs, flows, docs and code use
that name. This skill is optional and needs no Node or linter.

```md
### Completed

A task the user has finished. The user can see it in the Completed list and reopen it. It
stays there until the user deletes it.

- **Is not:** Deleted. A Completed task is kept and visible; a deleted task is gone.
- **Replaces:** "done" (the name in code and the button label), "finished", "archived".

### Done

The label on the button that completes a task. It names a button, not a state. Specs, flows and
docs say Completed. Code may keep the name `done`.

- **Is not:** a separate state. It is the same thing as Completed.

### Archive

A storage detail. Code may move a task to an archive, but the user never sees one. The
product has no archived state.

- **Is not:** Completed. A Completed task is visible and can be reopened. An archive is not
  something the user can reach.
```

Excerpts of three entries, without their Related lines.

## Why

[Why intent specs](docs/why-intent-specs.md) gives the reasoning, evidence and related work. You
can install each skill on its own. `intent-flows` needs requirements to cite.

## Install

**Any agent, via [skills](https://skills.sh)** (pick any when prompted):

```sh
npx skills add ABWalters/intent-specs
npx skills add ABWalters/intent-specs --skill intent-specs   # just one
```

**Claude Code marketplace:**

```
/plugin marketplace add ABWalters/intent-specs
/plugin install intent-specs@intent-specs
/plugin install intent-flows@intent-specs
/plugin install intent@intent-specs       # both
```

**OpenCode and others, by hand.** Copy `skills/intent-specs`, `skills/intent-flows` and/or
`skills/intent-glossary` into `~/.agents/skills/`. OpenCode reads that folder.

## Lint

**From this checkout**, lint [the bundled example](examples/) from the repository root:

```sh
npm run lint:examples
```

**From GitHub**, with no checkout. Run it from the same directory:

```sh
npx -y -p github:ABWalters/intent-specs intent-specs-lint --root examples examples/docs/specs
```

Both commands need Node 20+. The GitHub command needs network access on the first run.

The demo checks the spec, flow citations and `covers:` tags. It does not run product tests.
When the linter reports a requirement with no matching `covers:` tag, a test may still cover it
without the tag. The linter also reports flow steps with no citation. Reports do not fail
linting; errors exit with code 1. The `--fix` option writes each flow's link footer.

## Contents

- `skills/` holds the three skills and `lint/` the linter.
- `examples/` holds the to-do glossary, spec, flow and illustrative tests, which CI lints.
- `docs/` holds [writing specs](docs/writing-specs.md), [writing flows](docs/writing-flows.md)
  and the two "why" pages.

Default layout in your project: `docs/specs/<capability>.md` and `docs/flows/<persona>.md`.
OpenSpec's `openspec/specs/<capability>/spec.md` layout works too.

Related projects: [OpenSpec](https://github.com/Fission-AI/OpenSpec),
[GitHub Spec Kit](https://github.com/github/spec-kit),
[mdschema](https://github.com/jackchuka/mdschema).

[CHANGELOG](CHANGELOG.md) · [MIT license](LICENSE)
