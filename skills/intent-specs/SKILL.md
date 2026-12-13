---
name: intent-specs
description: Write, update and lint canonical behaviour specs (requirements with stable area.slug IDs, SHALL statements and scenarios that describe what a product is meant to do). Use when asked for a "product behaviour spec", when work cites or adds "requirement IDs", when folding a story or change into the specs, or before changing behaviour a spec covers. Not for implementation plans, task lists, design docs or decision records.
license: MIT
compatibility: Node 20+ and network access on first lint (npx fetches the linter from GitHub)
metadata:
  version: "0.1.0"
---

# intent-specs

Specs are the **canonical statement of intended product behaviour**, shipped or not.
Tests show what is built; flows show which journeys the specs cover. Git history is the
changelog: no proposals, deltas, change folders, sync or archive steps.

Specs hold behaviour only: no status, design rationale, decisions or tasks. Unknowns and open
questions go in the issue tracker or a design doc, never in a spec.

The format follows OpenSpec's spec files (RFC 2119 keywords plus scenarios) without its
change workflow.

## Layout

- One capability per file, lowercase kebab-case: `docs/specs/<capability>.md`. A capability
  that outgrows 300 lines becomes a folder, `docs/specs/<capability>/index.md` plus area files
  (`viewed.md`, `reading.md`); `index.md` holds the core requirements.
- Persona flows live in `docs/flows/<persona>.md` (see the `intent-flows` skill, optional).
- OpenSpec projects: `openspec/specs/<capability>/spec.md` works with the linter. Follow the
  project's own layout and schema if it has one.
- mdschema (optional): copy `references/mdschema.yml` to `docs/specs/.mdschema.yml`. The
  project owns the copy.

## Procedure

1. **Read first.** Find the specs covering the area (grep requirement names and IDs). If code
   and spec disagree, decide which is wrong, fix it, and say which.
2. **New capability:** copy `references/template.md`; keep the title `# <Name> Specification`.
3. **Merge a story or change.** Fold its behaviour into the capability's requirements in the
   same PR that ships it, then drop the narrative: no "As a…" text, no per-story spec. Edit in
   place; no ADDED, MODIFIED, REMOVED or "previously" markers.
4. **Lint** (below), then commit the specs with the code change.

Skip specs for pure refactors and internal changes with no visible effect.

## Writing rules

- **Behaviour only.** Read `references/writing-rules.md` before writing a line that names a
  field, size, status code, name or visual. Tool names, UI labels, commands and user-facing
  messages are behaviour; class, file, function and library names are not. Self-check: could
  this line change without a user noticing? Then it isn't spec material.
- `## Purpose`: one or two sentences on what the capability is for.
- `### Requirement: <name> \`area.slug\``: a short unique name, then **one** normative
  statement with SHALL or MUST in capitals. When there is a trigger, lead with it (When, While,
  If…then, Where; table in the writing rules). Split compound requirements.
- **Requirement IDs.** Every requirement heading ends with its ID in a code span: `area.slug`,
  lowercase, hyphens allowed. IDs are unique across the specs tree and never renamed, even when
  the name changes; a removed requirement's ID is not reused.
- `#### Scenario: <name>`: at least one per requirement, covering errors and edge cases.
  Bullets with bold keywords: `**GIVEN**`/`**WHEN**`, `**THEN**`, `**AND**`. Outcomes are
  observable (what the user sees or what is refused); exact values live in the code.
- Size: a file over 300 lines is a warning, over 500 an error. Split by area.
- Tests cite the requirement they check with a comment, `covers: area.slug` (a comma list
  covers several).

## Lint

Run the linter after every spec edit. It covers what schemas miss.

```sh
npx -y -p github:ABWalters/intent-specs#v0.1.0 intent-specs-lint docs/specs
```

Usage: `intent-specs-lint [--fix] [--flows <dir>] [--tests <path>] [--root <dir>] [--summary]
<spec.md|specs-dir>...`. It finds `docs/flows/` next to a `specs/` folder (`--flows <dir>`
otherwise). Tests are files named `*.test.*`, `*.spec.*`, `*_test.*` or `test_*.py`;
`--tests <path>` (repeatable) scans a file or directory instead. `--summary` hides the report
lines and keeps errors, warnings and the counts. Prefer the project's own task if one exists.

Output is `file:line level message`. Errors exit 1 (bad usage exits 2): missing, malformed or
duplicate IDs, compound requirements, files over 500 lines, dangling `covers:` or flow `[id]`
references, stale flow footers. Reports exit 0: requirements with no `covers:` test, and flow
steps with no `[id]`. `--fix` only rewrites flow footers. Fix every error and review warnings
and reports. Do not loosen a schema to make a spec pass unless the user agrees.

Optional structure check: an OpenSpec repo uses `openspec validate --specs --strict`.
Otherwise mdschema, pinned (`--schema` is required):

```sh
npx -y @jackchuka/mdschema@0.15.7 check --schema docs/specs/.mdschema.yml 'docs/specs/**/*.md'
```

## Further reading

- [Writing specs](https://github.com/ABWalters/intent-specs/blob/main/docs/writing-specs.md)
- [Why intent specs](https://github.com/ABWalters/intent-specs/blob/main/docs/why-intent-specs.md)
