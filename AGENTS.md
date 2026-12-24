# AGENTS.md

intent-specs is a set of agent skills, plus a linter, for writing behaviour specs and user flows.

Use the example glossary names (Task, Active, Completed) from
[examples/GLOSSARY.md](examples/GLOSSARY.md).

## Public repo

This repo is public (or will be).

- Keep personal config, details and data out of everything, including mocks, designs, fixtures
  and sample data. Use made-up examples.
- Never commit secrets or personal or sensitive information.
- Design secrets handling, CI workflows and automation to resist attack, including from
  untrusted pull requests and input.

## Layout

- `skills/`: the `intent-specs`, `intent-flows` and `intent-glossary` skills.
- `lint/`: the `intent-specs-lint` CLI (`lint/cli.mjs`, `lint/lib/`) and its tests.
- `examples/`: a worked example (specs, flows, a covering test, glossary).
- `docs/`: guides. `scripts/`: the release script and its tests.

## Checks

- `npm test`: the linter and release-script tests.
- `npm run lint:examples`: must stay at 0 errors, 0 warnings, 0 reports.
- `npm run check:pins`: the install pins and versions match `package.json`.

## Examples and docs

- The examples are the single source for the README excerpts. Change the example first,
  then update the excerpt to match.
- Scenario values are examples; requirements state the general case ("a task").
- Flows say "the task", not a named person or item.
- No private or work references anywhere: this repo is public.

## Release

- Use semver. Add each change to `CHANGELOG.md` under `Unreleased`.
- Release PR: set the version in `package.json`, rename `Unreleased` in the CHANGELOG, then run
  `npm run release`. It rewrites every `github:ABWalters/intent-specs#vX.Y.Z` pin in the two
  `SKILL.md` files, `README.md`, `examples/README.md` and `docs/*.md`. It also sets the
  `metadata.version` in both `SKILL.md` files and in `.claude-plugin/marketplace.json`.
- Flags: `--check` writes nothing and exits 1 on a stale pin or version (`npm run check:pins`);
  `--strict` also fails on a missing file or field (CI uses it); `--root <dir>` runs on
  another tree.
- Tag `vX.Y.Z` only after the release PR merges, and only when the owner says so. The
  marketplace version and the skills' pins must match the tag.
