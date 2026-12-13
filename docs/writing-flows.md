# Writing flows

A flow is one persona reaching one goal across several capabilities. It adds no behaviour. It
points at the requirements that define each step, so a step that points nowhere is a gap in
the specs. Requirements: [writing-specs.md](writing-specs.md). Why:
[why-intent-specs.md](why-intent-specs.md).

## Where and shape

One file per persona, many flows per file: `docs/flows/<persona>.md`.

```md
# Reviewer Flows

Persona: the person reading what an agent produced and sending feedback to its session.

## Flow: Send a review to the agent

Goal: get the comments written on a bundle in front of the agent.

### Main success scenario

1. The user presses Submit review and the session receives the review as one message.
   [redline.submit]

### Extensions

- **1a.** The user wants the text outside the session:
  1. The user copies the review to the clipboard and the session receives nothing.
     [redline.copy]
```

This is [Cockburn's use-case shape][cockburn]: a goal, a main success scenario, and lettered
extensions (`1a`, `1b`) that name a condition and branch from a numbered step.

Reason for one file per persona: flows are read as "what can this person do", not "what does
this feature do". Capabilities already cover the second.

## A step is one sentence of intent

Write what the person is doing, not where they click.

Bad: `3. The user clicks the ▾ at the right edge of the blue button, then clicks the second item.`
Good: `3. The user inserts the review into the prompt box and adjusts the wording.`

Reason: UI walkthroughs break on every redesign. Intent survives it, and the requirement owns
the exact labels.

## Cite with `[id]`, let `--fix` write the footer

Cite a requirement as `[area.slug]` after the sentence or on the next line. One step may cite
several. Never write the URL.

The footer is the block of reference definitions at the end of the file:

```md
[redline.copy]: ../specs/redline/send.md#requirement-copy-to-clipboard-redlinecopy
[redline.submit]: ../specs/redline/index.md#requirement-submit-message-redlinesubmit
```

Run the linter with `--fix` and it writes the footer, sorted by ID. Never edit it by hand.
Retitling a requirement changes its anchor, and `--fix` repairs the link. The ID does not change.

Reason: hand-kept URLs drift. A generated footer makes a stale one a lint error, not a 404.

## Gaps are visible, not marked

A step with no citation is a coverage gap. Do not annotate it. The linter lists it every run.

Bad: `4. The user is told which comments the agent resolved. (TODO: spec this)`
Good: `4. The user is told which comments the agent resolved.`

Reason: a marker is status, and status goes stale. An uncited step cannot be missed, and
it disappears the moment someone writes the requirement and cites it.

## No status words

No planned, done, TODO, WIP, "v2". The same rule as specs, for the same reason.

## Never restate behaviour

A flow cites. It does not describe what the requirement does.

Bad:
```md
2. The user opens the send menu, which lists "Copy to clipboard" and "Insert into
   prompt box" and closes on Escape. [redline.send-menu]
```

Good:
```md
2. The user would rather edit the review first, so they open the send menu.
   [redline.send-menu]
```

Reason: two statements of one behaviour will disagree. The requirement is canonical.

## Flows say specified; tests say built

A flow step tells you what is **specified**. A test with `covers: area.slug` tells you what is
**built**. Neither carries a status field.

| Signal | Means |
|---|---|
| A step cites a requirement | The journey is specified at that step |
| A step cites nothing | Gap in the specs |
| A requirement has a `covers:` test | Built and checked |
| A requirement has no test | Specified, not (provably) built |

Reason: the lint derives all four, so nobody maintains a status matrix.

## Maintaining flows

- A PR that adds or alters a journey edits the persona's flow in the same PR.
- Removing a requirement: remove or retarget the steps that cite it. The linter errors on a
  dangling citation.
- A new persona is a new file. Do not widen a persona to fit a stranger's journey.
- Run `--fix` before committing.

## Anti-patterns

- **A flow per feature.** That is a spec with extra steps. Flows follow goals.
- **Step-by-step UI scripts.** See above.
- **Extensions as a bug list.** Extensions are valid alternatives the persona hits, not a
  catalogue of everything that can fail. Error behaviour belongs in requirement scenarios.
- **Citing a requirement to look thorough.** Cite the requirement that defines the step.

[cockburn]: https://alistaircockburn.com/Unifying%20us%20uc%20sm.pdf
