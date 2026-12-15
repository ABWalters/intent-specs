# Example

A small to-do list example with a [glossary](GLOSSARY.md), a [spec](docs/specs/tasks.md), a
[persona flow](docs/flows/task-list-user.md), and an illustrative
[test sample](tests/tasks.test.ts). The test snippets show coverage annotations; they do not
execute product tests.

The [case study](../docs/why-not-just-read-the-code.md) walks through two bugs using these files.

Lint the example from the repo root:

```sh
npx -y -p github:ABWalters/intent-specs intent-specs-lint --root examples examples/docs/specs
```

To use the linter in this checkout instead of fetching it, run `npm run lint:examples`.
The expected result is 0 errors, 0 warnings and 0 reports, and exit code 0. The linter checks
the spec, flow and test annotations; it does not run the test snippets.
