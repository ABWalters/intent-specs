# intent-specs

Agent skills for keeping a short, current spec of what your product is meant to do, and a
linter that checks it.

An intent spec records what the product should do, one requirement per behaviour, each with
a stable ID. Tests and user flows cite those IDs, and the linter reports gaps. Update the spec
in the same pull request as the change it describes.

[OpenSpec](https://github.com/Fission-AI/OpenSpec) inspired the format. I wanted one canonical
place for behaviour specs without adopting a full spec-driven process. See
[Why intent specs](docs/why-intent-specs.md) for the reasoning and evidence.

## The skills

| Skill | What it's for |
|---|---|
| `intent-specs` | Write, update and lint requirements: IDs, scenarios, `covers:` tags. |
| `intent-flows` | Write persona flows that cite requirements, so gaps in the specs show up. |
| `intent-glossary` | Optional. Keep one canonical name per product term, for specs, flows, docs and code. |

You can install the skills independently. `intent-flows` still needs requirements to cite, but
you do not need the `intent-specs` skill if those specs already exist. `intent-glossary` is
optional and needs no Node or linter.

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

**OpenCode and others, by hand.** Copy `skills/intent-specs`, `skills/intent-flows` and/or `skills/intent-glossary` into
`~/.agents/skills/`. OpenCode reads that folder.

## 60-second example

In a to-do list, completing an errand should get it out of the way without losing the record.
Here's the requirement, in [`docs/specs/tasks.md`](examples/docs/specs/tasks.md):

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

A flow step cites the requirement by ID, for example:

```md
1. The user marks "Buy milk" complete. [tasks.complete]
```

The implementation might look like this:

```text
task.completed = true
save(task)
```

That saves the flag, but it does not say where the task should appear. Both views could use
the wrong filter and still save the right flag. A test tagged `// covers: tasks.complete`
should check both lists, not just the saved value.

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
linting; errors exit with code 1.

The linter's `--fix` option writes each flow's link footer.

## Layout

Default: `docs/specs/<capability>.md` (or a folder with `index.md` past 300 lines) and
`docs/flows/<persona>.md`. OpenSpec's `openspec/specs/<capability>/spec.md` layout is
supported too.

## Docs

- [Why intent specs](docs/why-intent-specs.md): the argument, evidence and related work.
- [Writing specs](docs/writing-specs.md): choose what to record and check the user outcome.
- [Writing flows](docs/writing-flows.md): personas, steps, citations.
- [A worked example](docs/why-not-just-read-the-code.md): two stories where the code alone misleads
  and the spec settles it.
- [examples/](examples/): a to-do list glossary, spec, flow and illustrative tests. CI lints it.

## Related projects

- [mdschema](https://github.com/jackchuka/mdschema): validate Markdown against a schema.
- [OpenSpec](https://github.com/Fission-AI/OpenSpec): manage capability specs and change proposals.
- [GitHub Spec Kit](https://github.com/github/spec-kit): a spec-driven development toolkit.

[CHANGELOG](CHANGELOG.md) · [MIT license](LICENSE)
