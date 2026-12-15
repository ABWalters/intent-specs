# Add a glossary to a project

Works for a new project and for a large existing app.

1. **Create the file** with no intro prose: `GLOSSARY.md` at the repo root, or
   `apps/<app>/GLOSSARY.md` for each app in a multi-app repo. Start from
   [the entry template](entry-template.md).
2. **Link it from `AGENTS.md`** (or the nearest one that governs the app), using the line
   in the template. Do this before anything else, so agents use the file from the start.
3. **Find the terms to define.**
   - With existing material, search specs, flows, UI copy, code identifiers and PR or
     issue titles. Look for one concept with several names, or one name with several
     meanings. Rank them by ambiguity cost: where a mix-up causes wrong behaviour, rework
     or support questions. Take the top few, not every word.
   - In a brand-new project, start with the first few terms that are already contested.
4. **Resolve** each with the owner. Do not treat code names or current copy as proof of
   the intended meaning. Do not publish a guess.
5. **Record** the result as entries: the chosen term, with Is not and Replaces for the
   conflict.
6. **Sweep** specs, flows and code names to the agreed terms, and link them to the glossary
   by slug (`GLOSSARY.md#story-file`). Make this a separate, reviewed change from the
   entries. If the sweep changes a user-visible label or a product rule, review that as a
   behaviour change.
