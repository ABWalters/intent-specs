# Writing rules: what a behaviour spec holds

A spec holds intended, observable behaviour and guarantees. Everything else lives elsewhere.

## Holds

- What the user sees, what is refused, and what is kept, e.g. "an unknown field, a
  wrong type or an oversized value is refused and nothing is written"; "a stale edit
  never overwrites".
- The interface surface a user or agent touches: tool names, UI labels, commands and the
  exact user-facing messages. A user would notice if these changed, so they are behaviour.

## Never holds, and where it goes

- Status (draft, shipped, pending), design rationale, decisions, tasks → the issue tracker,
  a design doc or the tests. Open questions → the issue tracker or a design doc, never the
  spec.
- Field lists, size caps, exact status codes or response bodies → the code's
  request/response schema, with tests.
- Character or naming rules → the code.
- Visuals and animation → design files or mocks.
- The public contract consumers depend on (routes, methods, response shape) → the code's
  schema. For an externally called API, a reference generated from that schema (e.g. OpenAPI),
  not prose in a spec.
- Class, file, function or library names.
- Story narrative ("As a user, I want…"). Merge the behaviour in; drop the story.

## Self-check

Could this line change without a user noticing? Then it isn't spec material.

## One behaviour per requirement, trigger first

One SHALL or MUST per requirement statement (the lint fails a second one). When a
requirement has a trigger or condition, put it first. This is guidance, not linted.

| Situation | Opener | Example |
|---|---|---|
| Always true | none | The panel SHALL keep drafts after a reload. |
| An event | When … | When the user presses Submit, the panel SHALL send one message. |
| A state | While … | While a file is loading, the panel SHALL NOT let it be marked viewed. |
| A refusal | If …, then … | If the clipboard refuses, then the panel SHALL show the reason. |
| A feature that may be absent | Where … | Where a prompt box exists, the menu SHALL offer Insert. |

## Template

`template.md` models no field, size or status detail. Keep it that way when adapting it.
