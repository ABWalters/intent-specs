# Why intent specs

Keep one short, current spec of what the product is meant to do. Check the code against it.

Code shows what the system does today. An intent spec states what people should be able to
do or rely on, so there is a separate reference when actual and intended behaviour differ.

## What an intent spec is

- A canonical, current-state statement of **intended** product behaviour, organised by feature
  area. Shipped or not, it says what the product should do.
- Written at the level a user notices: what they see, what is refused, what is kept.
- Edited in place. Git history is the changelog. There are no proposals, deltas or archives.
- Checked against the product with tests. If the spec calls for three options and the code
  offers two, the third option might not be built yet, the code might have a bug, or the spec
  might be wrong.

One line of intent ("a user without a valid role cannot use the API") stands for the many
lines across a codebase that enforce it. A spec sits at a different level of visibility than
code, and that is why it is worth keeping next to it. This is our argument; no source below
states it.

## Problems it solves

For agents:

- **Context.** An agent starting a task has to rediscover behaviour from code, or guess. A
  spec gives the agent a short statement of the contract. As [GitHub's introduction to Spec
  Kit][skblog] puts it, language models are good at pattern completion, "but not at mind reading."
- **A target.** "Make it match the spec" is a checkable instruction. "Make it work" is not.
- **A focused diff.** A requirement diff shows what changes in the spec. [OpenSpec][ospec]
  describes the benefit of spec deltas this way: reviewers see the change without the unchanged
  context.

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

- Flows cite it: `[tasks.complete]`.
- Tests cite it: `covers: tasks.complete`.
- The linter reports requirements with no matching `covers:` tag and flow steps with no
  citation. It cannot tell whether an untagged test covers a requirement. No matrix or status
  field needs upkeep.

Heading slugs alone fail here: rename a heading and every citation breaks silently. An ID keeps
citations stable and makes a dangling one an error.

## The same-PR rule

The PR that ships a behaviour change merges that behaviour into the requirements. Then the
narrative is dropped: no "As a user, I want...", no per-story spec.

There is a precedent in pre-agent practice. [Adzic][adz14] recommends moving tests and specs
into the relevant functional area on delivery. Fowler describes how the [Nashville
team][nash] ended up with one coherent suite instead of tests per story. Once several stories
have changed the same capability, grouping by capability lets readers find its current
behaviour without reconstructing the sequence of changes.

## Flows as a coverage lens

A flow is one persona reaching one goal across several capabilities, in Cockburn's use-case
shape: a main success scenario plus extensions ([Cockburn][cockburn]). Each step cites the
requirement that defines it.

Flows rely on specs and add no behaviour. They answer "does the spec cover this journey end to
end?" A step that cites nothing is a visible gap. We found no standard for linking flow steps
to requirements.
Use cases, story maps ([Patton][patton]) and user flows ([NN/g][nng]) come closest, and none
of them is checkable. Here the linter checks it.

## What this is not

- **Not documentation of the code.** Code-derived docs repeat the code and go stale with it.
- **Not stories, tickets or plans.** Those describe a change. A spec describes the product.
- **Not design.** No rationale, decisions or tasks. Those go in decision records and tickets.
- **Not status.** No "planned" or "shipped". Use tests to check what's implemented.
- **Not an API reference.** Field lists, size caps and response shapes live in the code's
  schema, or in a reference generated from it.
- **Not a tool's workflow.** No change folders, sync or archive steps.

## What the evidence says

In [Adzic's 2020 survey][adz20], 57% of respondents used a task tracker as the primary source
of truth and 12% used text files in version control. Practices from living documentation
include checking executable examples and organising them by functional area
([Serenity][serenity], [Cucumber][cuke]).

Agent-era evidence is thin:

- In a study of 266 repositories, 81.5% of spec files had a single recorded commit. That
  figure includes archived change files as well as living specs. Separately, practitioners
  raised concerns about specs going stale as code changed ([arXiv][arxiv]).
- A study of 88,052 PRs across 119 open-source repositories found no support for its five
  hypotheses about defect introduction, rework and, for AI-tagged PRs, code churn (lines
  added or deleted).
  The artifacts were overwhelmingly issue and ticket references; none of the sampled
  repositories committed output from spec-driven development tools ([ESEM 2026][esem]).
- Thoughtworks rates spec-driven development "Assess" ([Radar][radar1]) and warns of a "big
  ball of documentation mud" ([Radar][radar2]). Marmelab calls it waterfall ([Marmelab][marmelab]).

Keep specs short and focused on what users rely on, merge changes on delivery, and check
links to flows and tests mechanically. See [Writing specs](writing-specs.md) for a worked
example of what belongs in a spec. Review burden is a risk: in one exploration, Kiro turned a
small bug into "4 'user stories' with a total of 16 acceptance criteria" ([Böckeler][bockeler]).

## Related work

| Work | Relation |
|---|---|
| [OpenSpec][ospec] | Canonical `specs/` plus change deltas. We keep the format, not the workflow. |
| [EARS][ears] | Requirement sentence openers (When, While, If-then, Where). We use them. |
| [Cockburn use cases][cockburn] | The shape of our flows. |
| [Spec Kit][sk], Kiro, Tessl | Tools with different approaches to using specs with coding agents. |
| BDD, living documentation | Executable examples in version control; same merge lesson. |
| [SAFe Solution Intent][safe] | One repository of current and intended behaviour; no format. |

## Limits

- The case for specs rests mostly on vendors and practitioners. Evidence from use is thin.

[sk]: https://github.com/github/spec-kit
[skblog]: https://blog.github.com/ai-and-ml/generative-ai/spec-driven-development-with-ai-get-started-with-a-new-open-source-toolkit/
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
