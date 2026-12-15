# Add or clean up a glossary in an existing app

Use this when specs, flows, UI copy and code already exist and use inconsistent names.

1. **Find candidates.** Search specs, flows, UI copy, code identifiers and PR or issue
   titles. Look for one concept with several names, or one name for several concepts.
2. **Rank** by ambiguity cost: where a mix-up causes wrong behaviour, rework or support
   questions. Do the top few first, not every word.
3. **Resolve** each with the owner. Do not treat code names or current copy as proof of
   the intended meaning.
4. **Record** the result as entries: the chosen term, with Is not and Replaces for the
   conflict. Make sure `AGENTS.md` links the glossary.
5. **Sweep** specs, flows and code names to the agreed terms, and link them to the
   glossary. Make this a separate, reviewed change from the glossary entries. If the sweep
   changes a user-visible label or a product rule, review that as a behaviour change.
