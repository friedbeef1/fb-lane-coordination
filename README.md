# Flow Builder (FB)

**Start in Product/BFM.** Tell it what you want once. Product works out who
can help, what depends on what and what to do first. Speak directly with
a specialist whenever you like.

> “Let trainers import a lesson and preview it.” Design works through the
> screens and error states. Tech checks which files are safe to accept.
> Product brings both answers back to you as one plan.

[See how routing works](docs/fb/start.md#start-in-productbfm) · [Use FB](#use-fb)

Discuss freely. Say `$bfm` in Product/BFM when you want implementation.
**Push Live** stays a separate release decision.

**Deep conversations. Coordinated delivery.**

[View the 19-slide introduction](docs/media/slides/flow-builder-introduction.pdf) · [Presentation and sharing guide](docs/media/slides/README.md)

The presentation includes matched problem/response tables, a real pre-build
queue preview, priority trade-offs, and step-by-step setup. The PDF is hosted
in this repository and does not require Google access.

**Know what to do next—and what changes when priorities change.**

FB helps product managers bring findings from separate AI conversations into
one clear delivery queue: what should proceed, what must happen first, what is
blocked, and what should wait. **You set the business priorities. Product/BFM
works through the delivery implications.** Codex still plans the technical work
and writes the code.

**Think deeply in each workstream—not just once.** Keep returning to the same
chats to ask follow-up questions, challenge assumptions, explore alternatives
and revisit earlier conclusions. Discuss design while another workstream
investigates technical constraints. You can keep exploring even when nothing
is being built; a conversation does not have to produce a task.

When something becomes actionable, capture its decisions, evidence and open
questions in a handoff. Product/BFM connects those conclusions when you invoke
`$bfm`; it does not replace the deep conversations or start building because
you sent a handoff. Results return to the workstreams to inform the next
discussion. Durable records preserve important conclusions—not every message
or a promise of unlimited chat memory.

You can use separate Codex chats and native plan mode without this plugin.
FB packages a consistent way to connect their findings, decisions and outcomes;
it does not make parallel conversations possible or guarantee better decisions.

## Before and after: without FB Lanes / with FB Lanes

**Your conversations can each be excellent. The difficulty is managing what
they mean together.** These are the coordination problems when separate chats
have no shared process—not inevitable failures of Codex.

| Situation | Before — without FB Lanes: the problem | After — with FB Lanes: the response |
|---|---|---|
| Deep, ongoing discussion | After several useful conversations, what is still an idea, what was decided, and what should become work? There is no shared view unless you arrange one. | Handoffs distinguish findings, decisions, assumptions and open questions; Product/BFM brings actionable conclusions into one proposed queue. |
| Recommendations across chats | A useful Design recommendation may depend on blocked Tech work. That relationship can remain outside either chat's immediate context. | Product/BFM reconciles recorded recommendations and dependencies before sequencing implementation. |
| What goes first? | Several requests are worthwhile, but which can run together and which must wait? Combining their constraints becomes another coordination task. | The proposed plan explains order, prerequisites, blockers and deferrals—not just a list of tasks. |
| “The CEO needs this first” | What does it displace, and does it actually have everything needed to proceed? Moving it to the top does not answer either question. | FB calls for an impact assessment: displaced commitments, prerequisites, affected work and unresolved decisions. |
| Still exploring | A recommendation is not necessarily a decision to build. Without an explicit boundary, that intention is unclear. | Handoffs wait for Product/BFM intake. Notifications do not authorize execution. |
| Returning to an earlier discussion | Delivery happened elsewhere. Was this recommendation implemented, blocked, deferred or rejected? The original conversation may not contain the answer. | The result-return process records the outcome, evidence and next action, and reports any failure to deliver the update. |

Codex can perform these coordination tasks when instructed. FB makes them a
consistent working process rather than something you have to arrange anew.
It helps reduce confusion about how conclusions become coordinated work; it
does not guarantee perfect decisions or measured time savings.

See the [priority-change example](docs/why-fb.md#when-a-priority-is-forced-in)
and [new explainer script](docs/media/fb-priorities-explainer.md). The script is
not a rendered video; the [older video](codex-lane-demo/README.md) is historical.

The graph is the product-delivery map. Workstream loops investigate and improve
parts of it. Product/BFM navigates the graph, and Codex executes its approved
sequence.

[Overview](README.md) · [Agile Teams](docs/fb-for-agile-teams.md) · [Why FB](docs/why-fb.md) · [Full Loop](docs/fb/full-loop.md)

**Graph Engineering for Everyday People**

[GitHub main](https://github.com/friedbeef1/fb-lane-coordination/tree/main) is the single release source. [Install, upgrade and check for drift](docs/setup.md#keep-flow-builder-in-sync-with-github).

GitHub package · **FB 0.11.6-beta**
(`0.11.6-beta+codex.20261228123158`).

**FB is an open-source Codex plugin that turns scattered AI conversations into
a living product-delivery graph.** It has six evidence-producing workstreams
plus one Product/BFM control centre and seven pinned repository-scoped Codex
tasks. `$bfm` reconciles and prioritizes ready recommendations in Product/BFM,
directs Codex implementation, runs automated checks, and prepares the result
for release.

FB means **Flow Builder**. Previously called Focus Bridge, it connects deep
workstream discussions to a shared delivery plan. Product/BFM means **Build For Me**.

## What is graph engineering?

Graph engineering is the practical work of connecting the things a product
needs to move safely: workstreams, user decisions, assumptions, evidence,
dependencies, implementation, verification, and release state. It is a
repository-local delivery map—not a graph database, knowledge graph, or
GraphQL requirement.

The **graph is the map**. Workstream loops are how evidence and decisions move
and improve inside that map. **`$bfm` navigates and executes the graph. Push
Live authorizes release.**

FB 0.5 adds an optional repository-local
[generic agent control loop](docs/fb/control-loop.md): deterministic routing,
baseline comparison, layered QA gates, and bounded diagnosed configuration
evolution. These are capabilities inside the same six-workstream delivery
model, not additional mandatory agents.

## Measured repair-efficiency evidence

<details>
<summary>Historical experiments—not a promise about your project</summary>

In one prospective benchmark of **six paired historical tasks**, Efficient-Graph
FB used **23.6% less wall time** and **15.8% fewer provider-reported tokens**
than fresh Vanilla Codex runs. Repair tokens fell 69.3%, and accepted outcomes
were 3/6 versus 1/6. The saving came from preventing unnecessary repairs and
giving earned repairs fresh criterion-specific delta context—not from a cheaper
first pass.

This is directional evidence for that task mix, **not a universal claim** that
FB always wins. See the [method, fixture-level results, cost estimate, and
limits](docs/benchmarks/repair-efficiency/README.md).

A later three-pair Easy/Medium/Difficult directional simulation isolated the
context format: Efficient-Graph FB used **44.0% fewer raw provider tokens** and
**7.3% less wall time** than equal-fact flat Vanilla briefs, with both arms
passing every defined local outcome. The difficult Graph case was 18.2% slower,
so the evidence supports token efficiency more strongly than universal speed.
See the [measurements, calibration correction, and limits](docs/benchmarks/difficulty-tiers/TASK-059-directional-results.md).

</details>

These are product-delivery and coordination gaps that can arise around ordinary
Codex use, not defects in Codex itself.

| Codex issue | Codex problem solved by FB |
|---|---|
| Important decisions remain scattered across chats | FB turns actionable decisions and evidence into repository-local handoff MD files. |
| Codex may start building before the goal and boundaries are clear | FB queues ready handoffs for Product intake; `$bfm` then freezes the intake, reconciles it, and records the consolidated Project Start Brief and Build Brief before execution. |
| User evidence, decisions, and AI assumptions can become mixed together | User records each category separately before implementation. |
| Outputs from several Codex tasks must be combined manually | `$bfm` scans ready handoffs across all six workstreams, reconciles conflicts, and sequences the work. |
| Failed checks can return responsibility to the user | FB runs automated checks and owns bounded diagnosis and repair. |
| Progress and readiness can be difficult to interpret | FB reports Current, Next, Blocked, optional review links, and Ready to ship. |
| Codex can perform a merge or deployment when instructed, but product approval may be unclear | FB reserves merge and deployment authority for the explicit phrase **Push Live**. |

## Problems FB solves

| Common problem | What FB does |
|---|---|
| Product decisions are scattered across chats | Actionable findings become durable handoff MD files. |
| User evidence and assumptions get mixed together | User labels evidence, decisions, and assumptions separately. |
| Teams build before resolving important unknowns | Discovery investigates uncertainty before implementation. |
| Bug reports lack reproduction or severity | Bugs turns reports into observable, prioritized evidence. |
| Business, design, and technical advice conflicts | Product reconciles it during `$bfm`. |
| Users must manually combine agent output | `$bfm` scans and sequences all six workstreams. |
| Tests fail and responsibility returns to the user | FB owns bounded diagnosis and repair. |
| Nobody knows whether work is ready | FB reports automated verification, optional links, and **Ready to ship**. |
| AI releases without final approval | Only **Push Live** authorizes merge or deployment. |

See the [Why FB evidence](docs/why-fb.md#pain-points-fb-is-designed-to-address)
behind these problem mappings.

## The product-delivery graph

The everyday path is intentionally simple:

> **Goal → Split → only the relevant workstreams → Verify evidence → Merge
> findings → Implement → Verify candidate → One clear result.**

FB chooses the relevant workstreams from the goal; it does not make all six
participate. Each selected workstream investigates its distinct question. When
working directly in a specialist chat, you can say **Send this to
Product.** After you invoke `$bfm`, Product/BFM verifies the evidence, merges the findings into one plan,
and runs the approved implementation. It then records the outcome in each
acted-on handoff, refreshes the originating workstream card, and returns one
passive kickoff plus one passive result summary to each materially involved
workstream so the lane can see what Product/BFM owns and what happened when
reopened. These notices do not activate the lane. “Merge findings” means synthesis into the
Product plan—not a Git merge. Git merge and deployment still require **Push
Live**.

| Workstream | Its question |
|---|---|
| User | What user outcome should we deliver? |
| Business | Should and how can this succeed commercially? |
| Design | How should the experience work and feel? |
| Tech | How can this be built safely and reliably? |
| Discovery | What do we still need to learn? |
| Bugs | What is broken and how do we prove it? |

Each relevant workstream follows:

For the human-team interpretation, see [Agile Teams](docs/fb-for-agile-teams.md).

```text
Question → Investigate → Gather evidence → Recommend → Send this to Product
```

```mermaid
flowchart LR
    G["1. Goal in Product/BFM"] --> S["2. Split into relevant questions"]
    S --> W["3. Relevant workstreams<br/>investigate in parallel"]
    W --> V["4. Verify evidence"]
    V --> M["5. Merge findings<br/>with $bfm in Product"]
    M --> I["6. Implement<br/>bounded slices"]
    I --> C["7. Verify candidate<br/>fresh integrated proof"]
    C --> R["8. One clear result<br/>Ready to ship"]
    R --> L{"Push Live?"}
    L -->|"Yes"| D["Git merge and deploy"]
    D --> F["Results and feedback"]
    F --> G
```

[Full FB Graph Diagram](docs/fb/full-loop.md) — handoff states, post-`$bfm`
Product reconciliation, repair, review, and release.

A workstream with nothing useful does not invent work merely to participate;
record **None relevant** only when a six-workstream scan/report requires it.

Workstreams can also hand planning to each other when you ask. For example,
Discovery can create a queued research handoff for Design. Design receives
**“Discovery handoff queued for Design — planning only; waiting for you”** and
does not start automatically. When you continue it, Design investigates and
can later create a separate Product-ready handoff; the queued artifact itself
never enters `$bfm`.

In a specialist chat, **Send this to Product** queues the recommendation. In Product, skip that step. When ready, say `$bfm` in Product/BFM. The control centre then freezes an intake snapshot, dispositions every candidate, reconciles and
prioritizes the included work, and creates the Project Start Brief plus Build
Brief, then shows a [prioritized queue preview](docs/fb/workflow.md#queue-preview-and-approval).
An explicit `$bfm` shows the plan and proceeds within the requested scope without another okay. **Push Live** remains
separate; see [the start
contract](docs/fb/start.md). A ready handoff is queued for Product intake, not
approval or execution authority.

Routine orientation reads genuine current state through the compact board
packet and current workstream cards. Completed history is not discarded: when
it matters, FB follows the archive, handoff index, exact handoff, QA evidence,
and Git history on demand. See [durable records](docs/fb/records.md) and
[graph-directed historical retrieval](docs/fb/graph.md#historical-retrieval).
For substantial work, FB plans a dependency graph up front and breaks the
outcome into small verifiable slices. After queue approval, FB automatically creates or
reuses a linked worktree for every independent source-changing slice and can run
those agents in parallel; dependent or overlapping work stays sequential. You
do not need to create, choose, or organize implementation worktrees.
Planning-only workstreams do not receive worktrees. The overall job may run for
hours without repeatedly running broad tests between slices. After integration,
FB removes only clean, merged task worktrees; unsafe or unfinished worktrees
remain owned and visible instead of being force-deleted. See the
[automatic implementation worktree contract](docs/fb/workflow.md#automatic-implementation-worktrees).

## Install

Paste this into Codex while your project is open:

```text
Install or update FB from https://github.com/friedbeef1/fb-lane-coordination and set it up in this project.
```

Codex detects whether FB is already installed and performs only the missing
installation or upgrade steps. If the plugin was newly installed or refreshed,
Codex asks you to open a new task so the updated skills can load, then continues
with `$fb-setup`.

Manual fallback:

```bash
codex plugin marketplace add friedbeef1/fb-lane-coordination
codex plugin add fb-lane-coordination@fb-lane
```

## Use FB

1. Open your project in Codex and invoke `$fb-setup`. It bootstraps FB and
   reconciles the seven pinned repository tasks without duplicating existing
   setup.
2. Describe your goal once in Product/BFM. Product chooses the relevant workstreams.
3. Product records the agreed outcome and links related recommendations. In a specialist chat you can also say `Send this to Product.`
4. Say `$bfm` in Product/BFM. The control centre freezes the six-workstream intake, dispositions every candidate, reconciles conflicts, records one prioritized plan and Build Brief, and only then directs Codex implementation.
5. FB runs automated checks and owns bounded repair. Review optional links only when useful.
6. When FB reports **Ready to ship**, say **Push Live** to authorize merge and deployment.

After FB verifies a feature, it records what caused meaningful failure or
rework, repairs within the existing budget, and gives the next related task
only the proven lesson it needs. Helpful lessons are confirmed; ineffective
lessons are revised once or rejected. FB never turns continuous learning into
an endless repair loop. See [project-local continuous learning](docs/fb/learning.md).

Product/BFM handles routine internal closeout decisions—including faithful
changelog wording and one release checkpoint—without asking you. You are
interrupted only for a changed product decision, material scope, a sensitive
gate, or **Push Live**.

## Reliability gates in plain language

- **One project:** setup and `$bfm` mutate only the active canonical checkout.
- **Nothing silently missed:** before execution, `$bfm` shows a complete intake
  ledger for User, Business, Design, Tech, Discovery, Bugs, and the separate
  Product/BFM control centre. Missing, unreadable, drifting, or contradictory
  evidence stops the run.
- **Safe moves:** checkout changes use a transactional migration. FB inventories
  and dispositions every difference, atomically records one canonical root,
  rebinds the exact seven pinned project tasks, and keeps former roots
  quarantined and recoverable until explicit retirement approval.
- **Release stays yours:** Product/BFM may close routine internal wording and
  checkpoint gates under standing delegation, but only **Push Live** authorizes
  merge, publication, installation, or deployment.

## Comparison

| System | Good because | Gap | How FB addresses the gap |
|---|---|---|---|
| Vanilla Codex | Directly executes clear software tasks. | Decisions, evidence, priorities, verification, and release authority can remain scattered across chats. | FB captures durable handoffs, reconciles six workstreams, verifies the result, and preserves explicit release approval. |
| Git worktrees | Isolate branches and support parallel implementation. | Isolation does not determine what to build, resolve competing recommendations, or verify the product outcome. | FB connects worktree execution to approved priorities, coordinated implementation, and outcome verification. |
| Kurrent Capacitor | Automatically captures, recalls, observes, and evaluates agent sessions. | Session intelligence alone does not define the approved product outcome or own delivery authority and closeout. | FB connects curated evidence to the brief, user decisions, execution authority, testing, and closeout. |
| BMAD | Provides a broad role-based AI development methodology. | A broad methodology can require more process than a focused repository-local Codex delivery loop. | FB provides a smaller loop around ready handoffs, Codex implementation, automated verification, and explicit release approval. |
| FB | Connects six evidence-producing workstreams through one Product/BFM control centre to Codex implementation, verification, and delivery. | — | — |

References: [OpenAI Codex](https://openai.com/codex/), [Git
worktree](https://git-scm.com/docs/git-worktree), [Kurrent
Capacitor](https://capacitor.kurrent.io/docs/getting-started/what-is-capacitor/),
and [BMAD](https://github.com/bmad-code-org/BMAD-METHOD).

## When something else is genuinely a better fit

FB is optional. Native planning or an existing team workflow may already provide
the coordination you need; use FB when its shared conventions help your work.

| Condition | Better fit | Why |
|---|---|---|
| One clear task fits in one conversation, or your existing project instructions already coordinate the work well. | Vanilla Codex | Native planning and execution may be sufficient without another coordination framework. |
| A mature engineering organization already owns requirements, prioritization, CI, review, and release—and needs only native branch isolation. | Git worktrees | Worktrees provide isolation without introducing another coordination system. |
| The primary requirement is comprehensive or forensic capture of large volumes of agent-session activity across teams. | Kurrent Capacitor | Capacitor provides richer automatic session telemetry and history than FB’s curated records. |
| The organization explicitly wants a prescribed, role-heavy methodology with formal personas and lifecycle ceremonies. | BMAD | BMAD provides a broader formal methodology than FB’s repository-local delivery loop. |

These are ordinary alternatives, not exceptional failures. FB's value is a
consistent product workflow, not an exclusive capability to plan or use agents.

Describe the outcome and use FB normally. FB decides how much coordination, evidence, and verification the situation requires.

## How FB works with your existing stack

These are documented workflows, not built-in automatic adapters.

| Existing tool | Keep using it for | What FB adds | Integration boundary |
|---|---|---|---|
| Vanilla Codex | Reading, editing, running, testing, and explaining software work | Approved product context, coordinated handoffs, verification ownership, and release boundaries | FB is a Codex plugin; Codex remains the execution engine. |
| Git worktrees | Native branch and filesystem isolation for parallel changes | Priorities, ownership, locks, sequencing, and outcome verification | FB may use ordinary Git worktrees; it does not replace Git. |
| Kurrent Capacitor | Automatic session capture, recall, telemetry, and cross-agent history | Curated product truth tied to decisions, scope, acceptance, and closeout | Capacitor can be an optional evidence source. Important conclusions must enter FB handoffs; no automatic integration currently exists. |
| BMAD | Formal discovery, planning, role-based analysis, PRDs, architecture, and UX artifacts | Repository-local delivery, reconciliation, Codex execution, automated checks, and explicit release approval | Approved BMAD artifacts can enter FB as evidence or ready handoffs. FB remains the delivery authority to avoid competing systems of record. |

A team can use BMAD to produce a formal PRD, Capacitor to preserve detailed session history, Git worktrees to isolate parallel implementation, and Codex to write the software. FB connects the approved parts: it turns the PRD and relevant evidence into durable handoffs, sequences work across worktrees, verifies the delivered outcome, and waits for **Push Live**.

FB is fully open source, repository-local, and requires no FB-hosted service.

FB also provides curated session recall and evaluation, but it deliberately does
not require comprehensive transcript capture or hosted telemetry. See
[Why FB](docs/why-fb.md) for the detailed comparison and real examples.

## Learn more

- [FAQ](FAQ.md)
- [FB for Agile Teams — the long version](docs/fb-for-agile-teams.md)
- [How the harness works](docs/fb/README.md)
- [Start and approval](docs/fb/start.md)
- [Workflow and `$bfm`](docs/fb/workflow.md)
- [Evidence and review](docs/fb/evidence.md)
- [Safety, sidechat routing, and recovery](docs/fb/guardrails.md)

Technical identifiers such as `fb-lane`, `fb-lane-coordination`, plugin IDs,
commands, MCP names, and paths remain unchanged.

Keep a permanent regression check for each confirmed bug. During integrated QA run affected cases across equivalent flows. Before Ready to ship or release, verify the full register against the exact candidate. See [permanent regression checks](docs/fb/evidence.md#permanent-regression-checks).
