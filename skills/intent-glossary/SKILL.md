---
name: intent-glossary
description: Use when a team needs to agree on product terms or make vocabulary consistent across intent specs and user flows.
license: MIT
---

# Maintain a product glossary

Record a shared meaning for terms that people could reasonably use or read
differently. Keep vocabulary separate from product behaviour.

## Agree on terms

1. Read the relevant specs and flows, if present. Collect terms with more than
   one meaning, competing names for the same concept, or a boundary that matters.
2. Compare how people use each term in real examples. Do not treat code names
   or existing copy as proof of the intended meaning.
3. Propose a preferred term and a short definition. Add a contrast or an alias
   only if it resolves a real ambiguity. Ask the owner about unresolved choices;
   do not publish guesses as definitions.

## Record and use them

- Update the project's existing glossary. If there is none, suggest a small
  Markdown table with **Term** and **Meaning** in a location the project chooses.
- Put rules and outcomes in specs, and sequences of user actions in flows.
  Link to those documents when a definition needs context; do not restate them.
- Use the agreed terms when editing specs and flows. If agreement changes a
  product rule or a user-visible label, review that change separately rather
  than silently treating it as a vocabulary edit.
- Keep entries that resolve ambiguity. Skip obvious words, code inventories,
  and definitions that merely paraphrase the term.

See [the to-do list example](references/todo-glossary.md) for a worked contrast.
No linter, schema, or other skill is required.
