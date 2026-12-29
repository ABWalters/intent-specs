# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## Unreleased

### Changed

- `intent-specs` asks before changing a requirement that a bug report contradicts.
- `intent-specs` asks you to confirm behaviour found only in code before adding it to a spec.
- The linter skips `README.md` (any case) when it scans a specs or flows folder.
- A `####` heading under a requirement is a scenario only with a WHEN or GIVEN step and a
  THEN step. Without them it is now an error that says what is missing.
- The duplicate-ID check covers every spec file under `--root`, not just the selected files.
- `AGENTS.md` has a public repo section with the rules for this public repo.

## 0.1.0 - 2026-12-15

### Added

- Initial release: the `intent-specs` and `intent-flows` agent skills.
- The `intent-specs-lint` linter for behaviour specs, flows and the tests that cover them.
- Examples under `examples/` and docs under `docs/`.
