# Entry template

Copy this into `GLOSSARY.md`. Replace the placeholders. Delete any part that is empty.

```md
## <Section: a group of related concepts>

### <Term name>

<Definition: what the term is, what it contains or is for. One to three plain sentences.>

- **Is not:** <The neighbouring term people confuse it with, and why they differ.>
- **Replaces:** "<alias>", "<older name>".
- **Related:** [<Confusable term>](#<confusable-term>), [<Next term>](#<next-term>).
```

The slug is the anchor GitHub infers from the heading: `### Term name` is `#term-name`.

## How a spec links to a term

A requirement links to the glossary by slug instead of defining the term, for example:
`A [<term>](../GLOSSARY.md#<term-name>) can <do something> until <condition>.`

## AGENTS.md line

Before: no pointer, so agents invent their own names.

```md
## Work
- Run the tests before you push.
```

After:

```md
## Work
- Run the tests before you push.
- When you change product terminology in UI, code or specs, use the
  [glossary](GLOSSARY.md) and update it when semantics intentionally change.
```

In a multi-app repo, put each app's line in that app's `AGENTS.md`, or list every glossary
in the root one.
