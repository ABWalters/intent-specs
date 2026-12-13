# Writing specs

Recommendations, each with a reason. The linter enforces the mechanical ones. The rest is
judgement, and this page is where the judgement lives. Why specs at all:
[why-intent-specs.md](why-intent-specs.md). Flows: [writing-flows.md](writing-flows.md).

## The one-line test

Could this line change without a user noticing? Then it is not spec material. Every rule
below is a case of that test.

## Intent only: no code names

Name what the user sees. Tool names, UI labels, commands and user-facing messages are
behaviour, because a user would notice if they changed. Class, file, function and library names
are not.

| Bad | Good |
|---|---|
| `ReviewSerializer` SHALL emit the message | Submit review SHALL send one message |
| The `clipboard.writeText` call SHALL succeed | The clipboard SHALL hold the review |
| Redux state SHALL hold the drafts | The panel SHALL keep drafts after a reload |

Reason: names rot at the speed of refactors, and a refactor is the one change a spec should
ignore.

## No status

Never write planned, shipped, pending, done, "v2" or "not yet". A spec states intent. Tests
show what is built.

Bad: `The panel SHALL support dark mode (planned).`
Good: `The panel SHALL follow the system colour scheme.`

Reason: status needs upkeep, and stale status is worse than none. Tests and flows show the
gap without anyone editing a field.

## No rationale, decisions or tasks

"Because users complained" is rationale and "we chose a menu over two buttons" is a decision:
both go in a decision record. "Add retry logic" is a task, and an open question is not
behaviour yet: ticket or PR. A requirement lives as long as the behaviour; a rationale is
true on the day it is written.

## One SHALL per requirement

A requirement has one SHALL or MUST. The linter fails a second one.

Bad: `The panel SHALL send the review and SHALL clear the drafts.`
Good, split in two: `Submit review SHALL send the review.` and
`After a review is sent, the panel SHALL mark its comments submitted.`

No hedging either: "should probably" is SHALL or nothing. If the scenarios need a table to
read, it is several requirements.

Reason: a compound requirement fails half-true, and a test can only `covers:` one thing.

## Trigger first

Lead with the condition, so the reader learns when it applies before what happens. This
follows [EARS][ears] and is guidance, not linted.

| Situation | Opener | Example |
|---|---|---|
| Always true | none | The panel SHALL keep drafts after a reload. |
| An event | When ... | When the user presses Submit, the panel SHALL send one message. |
| A state | While ... | While a file loads, the panel SHALL NOT let it be marked viewed. |
| A refusal | If ..., then ... | If the clipboard refuses, then the panel SHALL show why. |
| An optional feature | Where ... | Where a prompt box exists, the menu SHALL offer Insert. |

## Scenarios with observable outcomes

Every requirement has at least one scenario, and error cases get their own. Outcomes are what
the user sees or what is refused.

Bad:
```md
- **WHEN** the user chooses Copy
- **THEN** `copyToClipboard()` is called with the serialised bundle
```

Good:
```md
- **WHEN** the user chooses Copy to clipboard
- **THEN** the clipboard holds exactly the message Submit review would send now
- **AND** the session receives no message
```

Reason: a scenario is a test's blueprint. Name a call and only one implementation passes.

## IDs: `area.slug`

Every requirement heading ends with its ID in a code span:

```md
### Requirement: Copy to clipboard `redline.copy`
```

- Lowercase, hyphens allowed. Unique across the whole specs tree.
- **Never rename.** Retitle the requirement freely; the ID stays.
- **Never reuse.** A removed requirement's ID stays retired.

Reason: citations in flows and tests point at the ID. A renamed or reused ID breaks them, or
worse, silently points them at different behaviour.

## The same-PR rule

The PR that ships a behaviour change merges that behaviour into the capability's requirements.
Then the narrative goes.

Bad: `specs/2026-12-add-copy-button.md` with "As a reviewer, I want to copy the review..."
Good: three requirements added to `specs/redline/send.md`, and no new story file.

No ADDED, MODIFIED or "previously" markers: edit in place, git has the history. Skip specs
for refactors and internal changes with no visible effect.

Reason: it keeps specs current. A spec updated "later" is updated never.

## Sizing

One capability per file, kebab-case: `docs/specs/<capability>.md`. Past 300 lines the linter
warns, and past 500 it errors. Split into a folder: `<capability>/index.md` for the core
requirements, plus area files (`send.md`, `viewed.md`). A long spec goes unreviewed.

## `covers:` in tests

A test names the requirement it checks in a comment. A comma list covers several.

```ts
// covers: redline.copy
test('copy puts the review on the clipboard', () => {});
```

The linter errors on an ID that does not exist and reports requirements with no test. That
report is your coverage. A test with no `covers:` is fine; a requirement with none is a prompt.

## What goes elsewhere

| Content | Home |
|---|---|
| Field lists, size caps, status codes, response bodies | The code's schema, plus tests |
| Character and naming rules | The code |
| Visuals and animation | Design files |
| A public API contract | A reference generated from the schema, such as OpenAPI |
| Story narrative ("As a user...") | Nowhere. Merge the behaviour in; drop the story |

Say the user-visible consequence ("an oversized value is refused and nothing is written");
leave the number to the schema. One source per fact.

[ears]: https://alistairmavin.com/ears/
