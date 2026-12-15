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
- Open with one line: each term is defined once, and others use these names. Do not
  describe the product; that belongs in the README and AGENTS.md.
- Group terms in `##` sections (for example Things, Lifecycle, Roles). Order by concept,
  not alphabet.
- Each term has one owning file. Other files link to it by slug; they do not copy it.
- The glossary does not link to specs, decisions or flows. They link here.

## Entry format

A small app may use a plain `Term | Meaning` table. A large app should use one entry per
term, as in [the worked example](references/orders-glossary.md). Leave a part out only
when it is truly empty.

- **Heading with slug:** `### Storyboard (storyboard)`. The slug in parentheses is the
  kebab-case of the term name, unless a different stable id is genuinely needed. It never
  changes when the wording changes. Put an anchor line directly above the heading, so
  `docs/glossary/<area>.md#<slug>` works (GitHub builds anchors from the whole heading):

  ```md
  <a id="storyboard"></a>
  ### Storyboard (storyboard)
  ```

  Refer to the term by that link from specs, flows, docs, code comments and links.
- **Definition:** a plain paragraph under the heading, 1–3 sentences: what the term is,
  what it contains or is for. It has no label.
- **Is not:** (bullet) the neighbouring thing people confuse it with, and why they differ.
  Only where a real confusion exists.
- **Replaces:** (bullet) aliases and older or competing names this term supersedes, to be
  avoided. Only names that really occur in the code, copy or docs.
- **Related:** (bullet) slugs of closely related terms, and how they connect.

### Checklist for an entry

- One canonical term. Aliases go in Replaces, not in new entries.
- A naming conflict is resolved inside the entries with Is not and Replaces. Do not add a
  separate "Naming conflicts" section.
- No rules in the entry. A spec owns the rule and links here by slug.
- Skip obvious words, code inventories and meanings that only repeat the term.
- Do not publish a guess. Ask the owner about unresolved choices.

## Process for an existing large app

1. **Find candidates.** Search specs, flows, UI copy, code identifiers and PR or issue
   titles. Look for one concept with several names, or one name for several concepts.
2. **Rank** by ambiguity cost: where a mix-up causes wrong behaviour, rework or support
   questions. Do the top few first, not every word.
3. **Resolve** each with the owner. Do not treat code names or current copy as proof of
   the intended meaning.
4. **Record** the result in the entries: the chosen term, with Is not and Replaces for
   the conflict.
5. **Sweep** specs, flows and code names to the agreed terms, and link them to slugs.
   Make this a separate, reviewed change from the glossary entry. If the sweep changes a
   user-visible label or a product rule, review that as a behaviour change.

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
  Keep the slug.
- A changed term is a vocabulary change. Review it separately from behaviour.
- Specs and flows use the glossary terms and link to them by slug. They do not define
  them again. If the project has `intent-specs` or `intent-flows`, their requirements and
  steps follow this rule; neither skill is needed.
