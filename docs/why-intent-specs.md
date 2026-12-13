# Why intent specs

Keep one short, current spec of what the product is meant to do. Check the code against it.

The code already says what the system does. It cannot say what the system should do, so a
bug has nothing to be measured against. An intent spec fills that gap, and nothing else.

## What an intent spec is

- A canonical, current-state statement of **intended** product behaviour, organised by feature
  area. Shipped or not, it says what the product should do.
- Written at the level a user notices: what they see, what is refused, what is kept.
- Edited in place. Git history is the changelog. There are no proposals, deltas or archives.
- Compared against tests, which show what is built. If the spec says three options and the
  code offers two, the mismatch is visible, and it is a bug or a spec error.

One line of intent ("a user without a valid role cannot use the API") stands for the many
lines across a codebase that enforce it. A spec sits at a different level of visibility than
code, and that is why it is worth keeping next to it. This is our argument; no source below
states it.

## Problems it solves

For agents:

- **Context.** An agent starting a task has to rediscover behaviour from code, or guess. A
  spec is a small, accurate statement of the contract. Agents are "not mind reading"
  ([GitHub Spec Kit][sk]).
- **A target.** "Make it match the spec" is a checkable instruction. "Make it work" is not.
- **Smaller reviews.** A requirement diff shows what a change alters in behaviour, before or
  without reading the code ([OpenSpec][ospec]).

For humans:

- **Current state, not history.** Tickets record the order work happened in, not how the
  system behaves now. Adzic's advice: "throw user stories away after they are delivered"
  ([Adzic 2014][adz14]).
- **Shared language** between whoever asks for behaviour and whoever builds it
  ([Evans][evans]: ubiquitous language).
- **Coverage.** You can ask what the product is meant to do, and which of that is built.

The goal is coverage of features, not defect reduction. We make no claim that specs cut bugs.

## IDs and coverage

Every requirement has a stable ID: `area.slug`. The ID is never renamed and never reused.

- Flows cite it: `[redline.submit]`.
- Tests cite it: `covers: redline.submit`.
- Coverage is derived, not tracked. A requirement no test covers, and a flow step that cites
  nothing, both show up on every lint run. No matrix or status field needs upkeep.

Heading slugs alone fail here: rename a heading and every citation breaks silently. An ID keeps
citations stable and makes a dangling one an error.

## The same-PR rule

The PR that ships a behaviour change merges that behaviour into the requirements. Then the
narrative is dropped: no "As a user, I want...", no per-story spec.

This is the step that kept pre-agent specs alive. Adzic's teams moved tests into the functional
area on delivery ([Adzic 2014][adz14]). Fowler's Nashville team ended up with one coherent
suite instead of tests per story ([Nashville][nash]). Organising by story works for a few
months, then it hurts ([Adzic 2014][adz14]). Organising by capability does not.

## Flows as a coverage lens

A flow is one persona reaching one goal across several capabilities, in Cockburn's use-case
shape: a main success scenario plus extensions ([Cockburn][cockburn]). Each step cites the
requirement that defines it.

Flows add no behaviour. They answer "does the spec cover this journey end to end?" A step that
cites nothing is a visible gap. We found no standard for linking flow steps to requirements.
Use cases, story maps ([Patton][patton]) and user flows ([NN/g][nng]) come closest, and none
of them is checkable. Here the linter checks it.

## What this is not

- **Not documentation of the code.** Code-derived docs repeat the code and go stale with it.
- **Not stories, tickets or plans.** Those describe a change. A spec describes the product.
- **Not design.** No rationale, decisions or tasks. Those go in decision records and tickets.
- **Not status.** No "planned" or "shipped". Tests show what is built.
- **Not an API reference.** Field lists, size caps and response shapes live in the code's
  schema, or in a reference generated from it.
- **Not a tool's workflow.** No change folders, sync or archive steps.

## What the evidence says

Pre-agent practice suggests a spec stays current only when it is executable and a merge step
folds each story in on delivery. Non-executable living docs decayed. Even executable ones
mostly lost to the issue tracker: in Adzic's 2020 survey (self-selected), 57% use a task
tracker as the source of truth and 12% use text files in version control ([Adzic 2020][adz20]).

What worked: executable specs in version control, run in CI; a merge step on delivery; a
functional-area tree with a readme per area ([Serenity][serenity], [Cucumber][cuke]).

Agent-era evidence is thin:

- In a study of 266 repos, most spec files have a single recorded commit and went stale as code
  changed ([arXiv][arxiv]).
- A study of 88,052 PRs found "None of the five hypotheses are supported" ([ESEM 2026][esem]).
  Its spec artifacts were mostly issue references, so it does not test SDD tools.
- Thoughtworks rates spec-driven development "Assess" ([Radar][radar1]) and warns of a "big
  ball of documentation mud" ([Radar][radar2]). Marmelab calls it waterfall ([Marmelab][marmelab]).

These are the reasons for the rules in [writing-specs.md](writing-specs.md): keep specs short,
keep them intent-only, merge on delivery, and check them mechanically. Review burden is the
real risk. Kiro turned a small bug into "4 'user stories' with a total of 16 acceptance
criteria" ([Böckeler][bockeler]).

## Related work

| Work | Relation |
|---|---|
| [OpenSpec][ospec] | Canonical `specs/` plus change deltas. We keep the format, not the workflow. |
| [EARS][ears] | Requirement sentence openers (When, While, If-then, Where). We use them. |
| [Cockburn use cases][cockburn] | The shape of our flows. |
| [Spec Kit][sk], Kiro, Tessl | Spec-driven tools. Mostly spec-first; persistence varies. |
| BDD, living documentation | Executable examples in version control; same merge lesson. |
| [SAFe Solution Intent][safe] | One repository of current and intended behaviour; no format. |

## Limits

- The case for specs rests mostly on vendors and practitioners. Evidence from use is thin.
- Not verified: why SRS use declined, and whether Shape Up pitches are merged after shipping.
- The ESEM paper's outcome measure is not recorded here. Do not cite it on defects.

[sk]: https://raw.githubusercontent.com/github/spec-kit/main/spec-driven.md
[ospec]: https://raw.githubusercontent.com/Fission-AI/OpenSpec/main/docs/concepts.md
[adz14]: https://gojko.net/2014/03/25/throw-user-stories-away-after-they-are-delivered/
[adz20]: https://gojko.net/2020/03/17/sbe-10-years.html
[evans]: https://fabiofumarola.github.io/nosql/readingMaterial/Evans03.pdf
[nash]: https://martinfowler.com/bliki/NashvilleProject.html
[cockburn]: https://alistaircockburn.com/Unifying%20us%20uc%20sm.pdf
[patton]: https://jpattonassociates.com/story-mapping/
[nng]: https://www.nngroup.com/articles/user-journeys-vs-user-flows/
[serenity]: https://serenity-bdd.github.io/docs/reporting/living_documentation
[cuke]: https://cucumber.io/blog/bdd/solving-how-to-organise-feature-files/
[arxiv]: https://arxiv.org/html/2608.25202v4
[esem]: https://doi.org/10.4230/lipics.esem.2026.84
[radar1]: https://thoughtworks.com/en-us/radar/techniques/spec-driven-development
[radar2]: https://thoughtworks.com/radar/techniques/ai-driven-documentation-sprawl
[marmelab]: https://marmelab.com/blog/2025/11/12/spec-driven-development-waterfall-strikes-back.html
[bockeler]: https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html
[ears]: https://alistairmavin.com/ears/
[safe]: https://framework.scaledagile.com/solution-intent/
