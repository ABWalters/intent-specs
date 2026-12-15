---
name: intent-glossary
description: Write and maintain a product glossary (one canonical name per concept), resolve conflicting names across specs, flows, UI copy and code, and link the glossary from AGENTS.md. Use for vocabulary, naming or terminology work.
license: MIT
---

# intent-glossary

A glossary holds the shared meaning of product terms, kept separate from behaviour. Rules
belong in specs and user action sequences in flows. No linter or schema is required.

## Where

- A single-app repo: `GLOSSARY.md` at the repo root. A multi-app repo: one
  `apps/<app>/GLOSSARY.md` per app. The project may choose another place.
- Each term is defined in one file only. Other files link to it; they do not copy it.
- The file has no intro prose. Group terms under `##` sections (for example Things,
  Lifecycle, Roles), ordered by concept, not alphabet.
- The glossary does not link to specs, decisions or flows. They link here.
- **Required:** link every glossary from the repo's `AGENTS.md`, or the nearest one that
  governs the app, wherever the glossary is. The line tells agents to use its names and to
  update it when meaning intentionally changes. See
  [the template](references/entry-template.md#agentsmd-line).

## Entry format

Every glossary uses one entry per term. Leave a part out only when it is truly empty.
Copy [the template](references/entry-template.md).

- **Heading:** `### Story file`. The slug is the anchor GitHub infers from the heading
  (`#story-file`), so there is no Slug field and no HTML. Link as `GLOSSARY.md#story-file`
  from specs, flows, docs, code and Related. Name the heading so it infers a clean slug:
  avoid punctuation, and write a literal form such as a path inside the definition.
  Renaming a heading changes the slug. Treat a rename as a vocabulary change and sweep
  the links.
- **Definition:** a plain paragraph under the heading, 1–3 sentences: what the term is,
  what it contains or is for. It has no label.
- **Is not:** (bullet) the neighbouring thing people confuse it with, and why they differ.
  Only where a real confusion exists.
- **Replaces:** (bullet) aliases and older or competing names this term supersedes, to be
  avoided. Only names that really occur in the code, copy or docs.
- **Related:** (bullet, last) a link to a term the reader is easily confused with, or needs
  to understand or use this term next. List a confusable term first, and link back from it.
  Write each as a Markdown link, such as `[Order line](#order-line)`. Links are untyped and
  otherwise one-way. Four is a ceiling, not a target. If no link qualifies, drop the field.

### Writing rules

- One canonical term. Aliases go in Replaces, not in new entries.
- Settle a naming conflict inside the entries with Is not and Replaces, not in a separate
  "Naming conflicts" section. When a conflict names two terms, put each in the other's
  Related.
- No rules in the entry. A spec owns the rule and links here.
- Skip obvious words and meanings that only repeat the term. Do not publish a guess.

### Checks

By eye or by script:

- Every Related link resolves to a heading.
- No Related field has more than four links.
- Any term named in an Is not is in that entry's Related and lists it back.
- An entry nothing links to is a hint to check it earns its place, not an error.

## Maintain it

- Update the glossary in the same change that intentionally changes a term's meaning.
- A changed term is a vocabulary change. Review it separately from behaviour.
- Specs and flows use the glossary terms and link to them. They do not define them again.
  This holds with or without `intent-specs` and `intent-flows`.

## Start from the repo you have

- The repo already has specs, code and copy: [existing app](references/existing-app.md).
- The repo has no glossary yet: [new repo](references/new-repo.md).
