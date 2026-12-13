# Example

A tiny example of intent-specs: one flow, two spec files and one test file that names the
requirements it covers. Layout: `docs/specs/`, `docs/flows/`, `tests/`.

Lint it from the repo root:

```sh
npx -y -p github:ABWalters/intent-specs#v0.1.0 intent-specs-lint --root examples examples/docs/specs
```

The expected result is 0 errors, 0 warnings and 3 reports, and exit code 0.
