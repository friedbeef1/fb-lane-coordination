# Flow Builder (FB) for Codex

Start in Product/BFM by default. Describe the goal once. Product routes only the relevant questions and sequences the work. Direct specialist chats remain optional. [How it works](docs/fb/start.md#start-in-productbfm).

Skills and local commands; no FB MCP server is required. See
[local tools](docs/fb/local-tools.md) for runtime access and compatibility.
The existing `$fb-setup` and `$bfm` workflow, project records, tasks and release
gates are unchanged.

Finding Flow Builder useful? You can [star the project on GitHub](https://github.com/friedbeef1/fb-lane-coordination).
This is optional and never required to install or use the plugin.

**Know what to do next—and what changes when priorities change.**
FB helps you reconcile product requests into a reasoned queue: prerequisites,
blockers, parallel opportunities, deferrals and the impact of a forced priority.
You set business importance; Product/BFM explains delivery implications. Native
Codex remains the planning and execution engine. Use only relevant workstreams.
See [priority handling](docs/fb/workflow.md#product-priorities-and-delivery-implications).

Workstreams are ongoing thinking spaces: return to the same chats for deep
discussion, follow-up questions, challenged assumptions and new evidence—even
when nothing is being built. Handoffs carry actionable conclusions, not whole
transcripts; Product/BFM connects them when you invoke `$bfm`, then returns
results to inform the next discussion. See [deep conversations](docs/why-fb.md#deep-conversations-connected-when-you-are-ready).

See [without FB Lanes / with FB Lanes](docs/why-fb.md#before-and-after-without-fb-lanes--with-fb-lanes)
for the problems and their responses: which conclusions became decisions, what
is blocked, what an urgent request displaces, and what happened after delivery.
FB connects recorded conclusions, explains the queue and returns outcomes.
Codex can do this when instructed; FB supplies a consistent working process.

The graph is the product-delivery map. Workstream loops investigate and improve
parts of it. Product/BFM navigates the graph, and Codex executes its approved
sequence.

This package is the supported Codex distribution for FB. It supplies the
`fb-lane` coordination capability, BFM/Product/lane skills, and the reusable
FB harness. **FB — Graph Engineering for Everyday People** is an open-source
Codex plugin that turns scattered AI conversations into a living
product-delivery graph. It has six evidence-producing workstreams plus one
Product/BFM control centre and seven pinned repository-scoped Codex tasks. The
GitHub package is **FB 0.11.6-beta**
`0.11.6-beta+codex.20261228123158`.

The visible workflow is **Goal → Split → only the relevant workstreams →
Verify evidence → Merge findings → Implement → Verify candidate → One clear
result**. A relevant workstream's common action is **Send this to Product.**
Product/BFM performs one fresh-context integrated candidate verification after
the bounded implementation slices; internal graph routing, records, and safety
gates stay underneath this simple path.

## Install and start

Paste this into Codex while your project is open:

```text
Install or update FB from https://github.com/friedbeef1/fb-lane-coordination and set it up in this project.
```

Codex detects whether the FB marketplace and plugin are missing, already
installed, or outdated. It adds or refreshes the marketplace only when needed,
installs or upgrades the plugin only when needed, and preserves an existing
project setup. When the plugin changes, open a new Codex task so the refreshed
skills can load; Codex then continues with `$fb-setup`. The plugin cannot install
itself before it is loaded, so the GitHub sentence owns that first Codex-level
step.

Manual fallback:

```bash
codex plugin marketplace add friedbeef1/fb-lane-coordination
codex plugin add fb-lane-coordination@fb-lane
```

Open the project and invoke `$fb-setup`. It is safe to run again.
It updates only what is missing or outdated, preserves existing project work,
and reconciles the seven pinned repository tasks. Then discuss questions in the
relevant User, Business, Design, Tech, Discovery, or Bugs workstreams.
For actionable findings say `Send this to Product.` Then say
`$bfm`. Ready handoffs are queued for Product intake, not executable scope.
Explicit `$bfm` freezes the intake; Product dispositions every candidate,
prioritizes the included scope, and records the Build Brief before BFM
implements, tests, and stops at **Ready to ship**. Only
**Push Live** authorizes merge or deployment.

Product/BFM uses standing delegation for candidate-faithful changelog wording
and one release checkpoint without a user prompt. It asks only for changed
product decisions, material scope, sensitive gates, or **Push Live**.

Setup and BFM mutate only the active canonical checkout. Before execution,
Product/BFM shows the complete intake ledger across all six evidence workstreams
plus the control centre. Checkout moves use transactional migration, atomically
record one canonical root, rebind the exact seven pinned tasks, and keep former
roots quarantined and recoverable until explicit retirement approval.

Routine orientation reads current board state and current workstream cards.
Completed history remains searchable on demand through archives, the handoff
index, exact handoffs, QA evidence, and Git history.

When you explicitly ask one workstream to continue another's research,
Discovery can send a queued handoff to Design, for example. Design receives
**“Discovery handoff queued for Design — planning only; waiting for you”** and
does not start automatically. A later delivery recommendation uses a separate
Product-ready handoff; `$bfm` ignores the queued planning artifact.

When an automated proof fails, FB gives one fresh repair task only the failed
criterion, changed files, relevant decisions, candidate reference, and concrete
correction. It does not replay accumulated conversation history. Missing
corrections or repairs without candidate/readiness improvement stop instead of
opening another automatic loop.

After FB verifies a feature, it records what caused meaningful failure or
rework, repairs within the existing budget, and gives the next related task
only the proven lesson it needs. Helpful lessons are confirmed; ineffective
lessons are revised once or rejected. FB never turns continuous learning into
an endless repair loop. See [project-local continuous learning](docs/fb/learning.md).

## Read by task

- [Why FB: Codex, Capacitor, and FB](docs/why-fb.md)
- [Harness overview](docs/fb/README.md)
- [Project Start Brief and approval](docs/fb/start.md)
- [Lanes, BFM, and durable records](docs/fb/workflow.md)
- [Test This Now and Verification Handoff](docs/fb/evidence.md)
- [Safety, sidechats, recovery, and Loop Learning](docs/fb/guardrails.md)
- [Repository-local sessions and evidence-aware closeout](docs/fb/sessions.md)
- [Generic agent control loop](docs/fb/control-loop.md)
- [Markdown eval selection, authority, and Quality Gaps](docs/fb/evals.md)
- [Project-local continuous learning](docs/fb/learning.md)

Keep `fb-lane`, plugin IDs, MCP names, commands, and configured technical paths
unchanged. The pack owns operating policy; project instructions own current
facts and stricter local rules.

Keep a permanent regression check for each confirmed bug. During integrated QA run affected cases across equivalent flows. Before Ready to ship or release, verify the full register against the exact candidate. See [permanent regression checks](docs/fb/evidence.md#permanent-regression-checks).
