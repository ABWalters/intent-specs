# intent-specs

This gives you three skills you can use to work with your agents and your code base. They keep a
short, current record of what your product is meant to do, so agents and people build the same
thing.

- `intent-specs`: write down the intended behaviour, one requirement per behaviour.
- `intent-flows`: write down key user flows, citing the requirements they use.
- `intent-glossary`: one standard set of words for people and agents.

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
```

## intent-flows

Write down the key journeys of one kind of user. Each step cites the requirement that defines
it, so a step with no citation shows a gap in the specs.

```md
1. The user marks the task complete. [tasks.complete]
2. The user is back on the Active list. [tasks.after-complete]
3. The user finds the task in Completed. [tasks.complete]
```

Excerpt of the "Finish an errand" flow.

## intent-glossary

Give each product term one name, and say which names to avoid. Specs, flows, docs and code use
that name. This skill is optional and needs no Node or linter.

```md
### Completed

A task the user has finished. The user can see it in the Completed list and reopen it. It
stays there until the user deletes it.

- **Is not:** Deleted. A Completed task is kept and visible; a deleted task is gone.
- **Replaces:** "done" (the name in code and the button label), "finished", "archived".
```

Excerpt of the entry.

## Why

- [Why intent specs](docs/why-intent-specs.md) gives the reasoning, evidence and related work.
- [Why not just read the code?](docs/why-not-just-read-the-code.md) shows a bug the code could
  not explain and the spec could.

You can install each skill on its own. `intent-flows` needs requirements to cite.

## Install

The GitHub-based install commands are for after the repository goes public.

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

**After the repository goes public**, you can fetch the linter from GitHub instead. Run it from
the same directory:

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

[OpenSpec](https://github.com/Fission-AI/OpenSpec) inspired the format. Related projects:
[mdschema](https://github.com/jackchuka/mdschema),
[GitHub Spec Kit](https://github.com/github/spec-kit).

[CHANGELOG](CHANGELOG.md) · [MIT license](LICENSE)
