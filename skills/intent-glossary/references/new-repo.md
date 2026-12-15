# Add a glossary to a repo that has none

1. **Create the file** with no intro prose: `GLOSSARY.md` at the repo root, or
   `apps/<app>/GLOSSARY.md` for each app in a multi-app repo. Use
   [the template](entry-template.md).
2. **Link it from `AGENTS.md`** (or the nearest one that governs the app), using the line
   in the template. Do this first, so agents use the file from the start.
3. **Seed it** with the first few contested terms. Read the specs and flows and pick
   terms with several names, or one name with several meanings. Ask the owner about any
   open choice. Do not list every word.
4. **Link from specs and flows.** When a spec or flow uses a glossary term, link to it
   by slug (`GLOSSARY.md#story-file`). Do not define the term again.
5. **Keep it current.** Update the glossary in the same change that intentionally
   changes a term's meaning.

For a repo with existing conflicting names, also follow [existing app](existing-app.md).
