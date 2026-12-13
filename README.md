# intent-specs

Two agent skills for keeping a short, current spec of what your product is meant to do, and a
linter that checks it.

The code shows what the system does. It can't show what it should do, so a bug has nothing to
be measured against. An intent spec states the intended behaviour, one requirement per
behaviour, each with a stable ID. Tests cite the ID, flows cite the ID, and the linter reports
what's uncovered. The PR that ships a change merges its behaviour in, so the spec never lags.
The full argument, with sources, is in [docs/why-intent-specs.md](docs/why-intent-specs.md).

## The skills

| Skill | What it's for |
|---|---|
| `intent-specs` | Write, update and lint requirements: IDs, scenarios, `covers:` tags. |
| `intent-flows` | Write persona flows that cite requirements, so gaps in the specs show up. |

Use either alone. `intent-flows` is pointless without specs to cite.

## Install

**Any agent, via [skills](https://skills.sh)** (pick either or both when prompted):

```sh
npx skills add ABWalters/intent-specs
npx skills add ABWalters/intent-specs --skill intent-flows   # just one
```

**Claude Code marketplace:**

```
/plugin marketplace add ABWalters/intent-specs
/plugin install intent-specs@intent-specs
/plugin install intent-flows@intent-specs
/plugin install intent@intent-specs       # both
```

**OpenCode and others, by hand.** Copy `skills/intent-specs` and/or `skills/intent-flows` into
`~/.agents/skills/`. OpenCode reads that folder.

## 60-second example

A requirement, in `docs/specs/redline/send.md`:

```md
### Requirement: Copy to clipboard `redline.copy`

When the user chooses Copy to clipboard, the panel SHALL put the message that Submit review
would send on the system clipboard, without sending it.

#### Scenario: Copy

- **GIVEN** a bundle with draft comments
- **WHEN** the user chooses Copy to clipboard
- **THEN** the clipboard holds exactly the message Submit review would send now
- **AND** the session receives no message
```

A flow step that cites it, in `docs/flows/reviewer.md`:

```md
- **2a.** The user wants the text outside the session:
  1. The user copies the review to the clipboard and the session receives nothing.
     [redline.copy]
```

A test that covers it: `// covers: redline.copy`. Then lint the whole tree:

```sh
npx -y -p github:ABWalters/intent-specs#v0.1.0 intent-specs-lint --root examples examples/docs/specs
```

Add `--fix` to write each flow's link footer. Errors exit 1. Steps with no citation and
requirements with no test are reported, not failed.

Needs Node 20+, and network on the first run (npx fetches the linter from GitHub).

## Layout

Default: `docs/specs/<capability>.md` (or a folder with `index.md` past 300 lines) and
`docs/flows/<persona>.md`. OpenSpec's `openspec/specs/<capability>/spec.md` layout is
supported too.

## Docs

- [Why intent specs](docs/why-intent-specs.md): the argument, evidence and related work.
- [Writing specs](docs/writing-specs.md): recommendations, with good and bad examples.
- [Writing flows](docs/writing-flows.md): personas, steps, citations.
- [examples/](examples/): a small spec tree, one flow file and a test, which CI lints.

[CHANGELOG](CHANGELOG.md) · [MIT license](LICENSE)
