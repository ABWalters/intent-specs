---
name: intent-flows
description: Write, maintain and lint per-persona user flows (Cockburn-style main success scenario plus lettered extensions) whose steps cite behaviour-spec requirement IDs, so uncited steps show up as coverage gaps. Use when asked for a "user flow", a "persona journey", "coverage gaps" in the specs, or when a change adds or alters a user journey. Not for implementation plans, task lists, design docs or decision records.
license: MIT
compatibility: Node 20+ and network access on first lint (npx fetches the linter from GitHub)
metadata:
  version: "0.1.0"
---

# intent-flows

A flow is one persona reaching one goal across several capabilities. It adds no behaviour of
its own: each step cites the requirement that defines it, so a step that cites nothing is a
gap in the specs. Flows sit on top of behaviour specs; git history is the changelog.

## What a flow cites

Requirements live in spec files (`docs/specs/<capability>.md`, or a folder with `index.md`).
Each has a heading ending in a unique ID in a code span, `area.slug` (lowercase, hyphens
allowed, never renamed):

```md
### Requirement: Submit message `redline.submit`
```

A flow cites that ID as `[redline.submit]`. If the specs don't exist yet, write the flow with
uncited steps: they are the gap list. Specs are written under the `intent-specs` skill, if
installed.

## Layout

- `docs/flows/<persona>.md`: one file per persona, holding many flows. Copy
  `references/flows-template.md`; a worked file is `references/example-reviewer.md`.
- The linter finds `docs/flows/` next to a `docs/specs/` folder. An OpenSpec project
  (`openspec/specs/<capability>/spec.md`) works too; keep flows at `openspec/flows/` only if
  the project wants them there, and pass `--flows <dir>`.
- Optional mdschema: copy `references/flows.mdschema.yml` to `docs/flows/.mdschema.yml`.

## Rules

Read `references/flows.md` for the full rules. In short:

- `## Flow: <goal>` with a `Goal:` line, then `### Main success scenario` as numbered steps
  and `### Extensions` as lettered items (`3a`, `3b`) naming the condition, each with numbered
  sub-steps.
- A step is one sentence of intent, not a UI walkthrough. Cite the requirement as `[area.slug]`
  after the sentence or on the next line; a step may cite several.
- An uncited step is a coverage gap. Do not mark it; the lint lists it on every run. Never
  write status words (done, TODO, WIP) in a flow.
- A flow cites requirements only. It never restates behaviour.
- **Footer.** The reference-link footer at the end of the file
  (`[redline.submit]: ../specs/redline/index.md#requirement-submit-message-redlinesubmit`) is
  written only by `--fix`, sorted by ID. Never edit it by hand. After adding, removing or
  renaming a citation, or renaming a requirement, run `--fix`. The anchor is GitHub's slug of
  the requirement heading, ID included, with backticks and the dot dropped.
- **Maintain in the same PR.** A change that adds or alters a journey edits the persona's flow
  in that PR. Removing a requirement means removing or retargeting the steps that cite it.
- Tests that cover a requirement carry a comment `covers: area.slug`; the lint reports
  requirements with no covering test. A flow says what is specified, a test what is built.

## Lint and gap reports

```sh
npx -y -p github:ABWalters/intent-specs#v0.1.0 intent-specs-lint docs/specs
npx -y -p github:ABWalters/intent-specs#v0.1.0 intent-specs-lint --fix docs/specs
```

Usage: `intent-specs-lint [--fix] [--flows <dir>] [--tests <path>] [--root <dir>] [--summary]
<spec.md|specs-dir>...`. Output is `file:line level message`; errors exit 1, bad usage exits 2.
Errors: dangling `[id]` citations, stale or hand-edited footers, and spec errors such as
duplicate IDs. Reports (exit 0): flow steps with no `[id]` and requirements with no `covers:`
test. Run once without `--fix` to read the gaps, then with `--fix` to write footers.

To give a gap report, list each uncited step as `persona flow, step number: what is missing`
and say whether it needs a new requirement or is out of scope. Don't invent requirements
unasked; propose them.

Optional structure check (`--schema` is required):

```sh
npx -y @jackchuka/mdschema@0.15.7 check --schema docs/flows/.mdschema.yml 'docs/flows/*.md'
```

## Further reading

- [Writing flows](https://github.com/ABWalters/intent-specs/blob/main/docs/writing-flows.md)
