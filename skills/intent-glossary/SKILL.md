---
name: intent-glossary
description: Write, split and maintain product glossaries (one canonical name per concept) for a large app, find conflicting names in specs, flows, UI copy and code, and link each glossary from AGENTS.md. Use for vocabulary, naming or terminology work.
license: MIT
---

# intent-glossary

A glossary is a real file in the project that says what each product term means. It keeps
people, specs, flows, UI copy and code on the same names. It holds vocabulary only. Rules
and outcomes belong in specs; sequences of user actions belong in flows.

No linter, schema or other skill is required.

## Layout

- One file per product area: `docs/glossary/<area>.md`. The project may choose another
  location; use the existing one if there is a glossary already.
- Split a file when it grows past about 100 lines or serves different audiences.
- Open with a short intro: each term is defined once, and specs, decisions and code use
  these names.
- Group terms in `##` sections (for example Things, Lifecycle, Roles). Order by concept,
  not alphabet. Use `Term | Meaning` tables.
- Each term has one owning file. Other files link to it; they do not copy it.

See [a worked multi-section glossary](references/orders-glossary.md).

## Writing an entry

- Use the canonical term. Name an alias to avoid only if it really occurs in the code,
  copy or docs.
- Say what the term is not when that settles a real confusion.
- Say which parts are stored and which are derived, when that matters.
- Link to the spec that owns a rule. Do not restate the rule.
- Skip obvious words, code inventories and meanings that only repeat the term.
- Do not publish a guess. Ask the owner about unresolved choices.

## Process for an existing large app

1. **Find candidates.** Search specs, flows, UI copy, code identifiers and PR or issue
   titles. Look for one concept with several names, or one name for several concepts.
2. **Rank** by ambiguity cost: where a mix-up causes wrong behaviour, rework or support
   questions. Do the top few first, not every word.
3. **Resolve** each with the owner. Do not treat code names or current copy as proof of
   the intended meaning.
4. **Record** the agreed terms in the glossary.
5. **Sweep** specs, flows and code names to the agreed terms. Make this a separate,
   reviewed change from the glossary entry. If the sweep changes a user-visible label or
   a product rule, review that as a behaviour change.

## Link it from AGENTS.md (required)

A glossary that agents do not know about is not used. After you add or split a glossary,
add or confirm one line in the repo's `AGENTS.md`, or in the nearest `AGENTS.md` that
governs the area. Point at each glossary file. For example:

```md
- When you change order terminology in UI, code or specs, use the
  [Orders glossary](docs/glossary/orders.md) and update it when semantics intentionally change.
```

See [before and after](references/orders-glossary.md#agentsmd-line) for a full example.

## Maintain it

- Update the glossary in the same change that intentionally changes a term's meaning.
- A changed term is a vocabulary change. Review it separately from behaviour.
- Specs and flows use the glossary terms and link to them. They do not define them again.
  If the project has `intent-specs` or `intent-flows`, their requirements and steps follow
  this rule; neither skill is needed.
