---
name: bfm
description: Use when Product/Captain must intake, sequence, execute, reconcile, or close FB handoffs.
---

Use [local tools](../../docs/fb/local-tools.md) for FB runtime operations.
The plugin does not register an MCP server. Run the bundled or project-managed
CLI with an explicit target repository; preserve all existing authority gates.


# BFM

Start in Product/BFM by default. [Route the goal once](../../docs/fb/start.md#how-product-distributes-a-request).
Direct specialist chats remain optional. Planning can precede `$bfm`.
Only an explicit user `$bfm` in Product/BFM starts implementation.
Setup and notices stay passive.

The graph is the product-delivery map. Workstream loops investigate and improve
parts of it. Product/BFM navigates the graph, and Codex executes its approved
sequence.

Default execution uses focused proof per slice, one whole-candidate review,
and one final release checkpoint. Product-directed Full BFM recovery follows
[Autonomous BFM](../../docs/fb/autonomy.md): up to five distinct evidence-backed
attempts per issue, with a cumulative ledger across slices and resumes.
Quick slice budgets, safety, locks and **Push Live** gates remain controlling.

The visible workflow is **Goal → Split → only the relevant workstreams →
Verify evidence → Merge findings → Implement → Verify candidate → One clear
result**. A workstream's common action is **Send this to Product.** Product/BFM
then synthesizes the evidence and owns one fresh-context integrated candidate
verification after the bounded implementation slices.
Workstream reporting follows [Product handoff delivery states](../../docs/fb/workflow.md#product-handoff-delivery-states).
An arrival is not a BFM invocation. An authorized exact-task notification may
receive a brief acknowledgment, then stop without intake or execution.
Follow [Product priorities and delivery implications](../../docs/fb/workflow.md#product-priorities-and-delivery-implications)
for the human-readable queue and user-forced priorities. Business importance
does not override readiness, prerequisites, locks or safety gates. Reuse native
Codex planning for approved work; do not add a second equivalent plan.

Board, receipts, identity hashes, and internal route names are diagnostic
machinery, not user choices or ordinary milestones. Report them only when they
explain drift, a blocker, or an audit result.

BFM is the navigator and executor of FB's repository-local product-delivery
graph. The graph is the map; workstream loops produce learning inside it; BFM
reconciles, prioritizes, and executes the approved graph; **Push Live** remains
the release boundary.

If the Build Brief opts into the [generic control loop](../../docs/fb/control-loop.md),
coordinate its capabilities inside the existing slice and repair budgets.
Preserve the baseline, require evidence for pairwise criteria and selected
gates, and stop isolated configuration candidates at exact Product approval.
Never self-promote configuration or consume **Push Live**.

Only the Product/BFM main task may continue with this skill. In any other main
workstream, treat `$bfm` or `/bfm` as intent to open Product/BFM: create or
update that workstream's Product handoff and redirect without onboarding,
coordination-record mutation, or execution. In a sidechat, route only to the
originating parent; if it cannot be reached, return a paste-ready handoff.

`$bfm` executes only in Product/BFM. Pinning never starts work, approves scope,
invokes `$bfm`, or authorizes release.

## First-run sidebar onboarding

`$bfm` is the supported invocation. Treat an explicit `/bfm` from the user as
intent to invoke this skill when possible; do not document or implement it as a
second runtime command.

Full task discovery and identity reconciliation are lifecycle work. Run them on
**setup, install, upgrade, canonical-root change, task drift, or duplicate**
evidence—not on every delivery cycle. Routine `$bfm` validates the existing
receipt fingerprint through the intake runtime and does not enumerate or
reconcile sidebar tasks when that receipt remains healthy. An unhealthy,
missing, or contradictory receipt fails closed and names the lifecycle repair.

At bootstrap or a triggered lifecycle repair, inspect the clone-local receipt
with `node tools/fb-onboarding.cjs status`. Bootstrap already displayed the
permission question once. Do not ask it again on a later `$bfm`.

- On explicit **Yes**, record
  `node tools/fb-onboarding.cjs permission granted`.
- On explicit **No**, record
  `node tools/fb-onboarding.cjs permission declined`. Planning may continue,
  but BFM source execution and an empty-queue claim remain blocked until exact-
  project setup is explicitly granted and verified.
- When permission is pending, do not infer consent. `$bfm` must surface the
  pending setup action and stop before source execution.
- During setup or a triggered lifecycle repair after permission is granted, run
  `node tools/fb-onboarding.cjs needs-reconciliation`. It decides from the
  canonical seven roles recorded in `workstreams`; an existing `reconciledAt`
  never overrides a missing role.
- When that helper reports `needsReconciliation: true`, follow the canonical
  native exact-project reconciliation in
  [project-coordination-setup](../project-coordination-setup/SKILL.md). Its
  planner uses `planRepositoryTaskInventory`, requires a proven-complete
  inventory for the verified project ID and canonical repository root, records
  every attempted native action, and finishes only through the strict
  `reconcile` route. The seven canonical keys remain `product` (Product/BFM),
  `user`, `business`, `design`, `tech`, `discovery`, and `bugs`. In inventory
  order that is product, user, business, design, tech, discovery, bugs; success
  requires all seven exact tasks present and pinned.

The user’s explicit Yes authorizes these seven user-owned Codex tasks; it does
not authorize source work. If project/task tools are unavailable or a complete
repository-scoped inventory cannot be established, say that automatic Codex
task creation is unavailable in the current environment, create nothing, and
provide paste-ready prompts for the known missing workstreams. If the inventory
itself is incomplete, provide all seven prompts and tell the user to create only
those not already present. Generate prompts with
`node tools/fb-onboarding.cjs prompt <workstream> <repository-root>`. Never
claim sidebar tasks were created or pinned without tool results. A partial failure
remains unreconciled; rerun detection later and create only what is still
missing.

After actionable workstream handoffs are ready for Product intake, `$bfm`
activates Product reconciliation. It does not authorize execution from ready
status. Read [the FB harness](../../docs/fb/README.md), then follow
[Canonical known-task orientation](../../docs/fb/graph.md#canonical-known-task-orientation)
for targeted reading. The runtime's complete intake scan below still checks
all six workstreams and Product/BFM independently of that compact orientation.

Apply the canonical [execution authority by conversation
context](../../docs/fb/guardrails.md#execution-authority-by-conversation-context).
Product/BFM parent work may execute approved scope; a sidechat requires a named,
one-use exception before mutation.

Use the [durable records contract](../../docs/fb/records.md): read only the
current linked context, keep each fact in one authoritative home, store full
verification in a QA artifact, reuse checks only with a matching fingerprint,
and use the compact BFM closeout shape. Select light or broader lane review from
risk and overlap; the user does not choose the internal path.

Run every safe, locally executable test or check automatically and record its
result before asking the user for verification. This includes available unit,
integration, end-to-end, build, lint, typecheck, package-parity, Git, browser,
simulator, deployment-source, and non-destructive smoke checks that fit the
approved scope and verification budget. Do not delegate routine checks or test
recovery to the user. Ask only for evidence that Codex genuinely cannot provide:
a physical-device action, unavailable credential or account access, payment or
provider-state approval, subjective Product judgment, destructive action, or
explicit live release approval.

For each known task question, the canonical graph route opens relevant
authoritative records; derived graph facts alone are not source of truth.

Routine BFM orientation reads genuine active state. Retrieve completed work on
demand when a predecessor, regression, shared surface, release, conflict, or
explicit user question requires it: follow the board archive, index, exact
handoff, QA artifact, changelog, and Git history. Do not rehydrate unrelated
completed narrative into every intake.

The one loop has six evidence-producing workstreams in canonical order: User,
Business, Design, Tech, Discovery, and Bugs, plus one Product/BFM control
centre. Each evidence-producing workstream runs a
mini-loop and records ready or blocked evidence in `docs/handoffs/<TASK-ID>.md`.
`$bfm` ignores `fb-workstream-handoff` artifacts because they are queued
planning requests, not Product delivery inputs.
Before intake or any source mutation, require the active canonical checkout
record and a valid clone-local receipt fingerprint proving the exact project
ID, canonical path, and all seven exact pinned task bindings. This bounded
validation does not relist or reconcile tasks. Missing, pending, declined,
partial, or stale onboarding evidence closes both the execution and empty-queue
gates and routes to the lifecycle repair. Every non-retired checkout in the
migration manifest participates in the audit even when no separate audit-roots
file names it.
Then call the runtime's complete intake semantics directly:

```js
const {
  freezeBfmIntake,
  renderBfmIntakeLedger,
} = require('./tools/fb-lane.cjs');
const intake = freezeBfmIntake(projectRoot, { planningOnly: true, dispositions: {} });
const ledger = renderBfmIntakeLedger(intake);
```

Show the complete intake ledger before execution. It keeps User, Business,
Design, Tech, Discovery, and Bugs visible, then shows Product/BFM separately as
the control centre. It includes canonical handoffs, linked worktrees,
registered audit/former roots, board/index routes, workstream cards, active
locks, approval gates, external blockers, and task-rebind state. Missing or
contradictory inventory fails closed. Do not duplicate scanner or
checkout-discovery logic in this skill; the runtime owns those rules.

Apply [Queue preview and approval](../../docs/fb/workflow.md#queue-preview-and-approval):
show every candidate with product, linked handoff, simple outcome, disposition,
and priority/reason; then the execution scaffold. An explicit user `$bfm` authorizes routine execution within the stated scope.
Show the queue and proceed without another okay. Refresh the preview for
material changes and resolve required decisions or safety gates.
Planning intake may show `Pending Product decision`; replace every pending
item with a proposed disposition before presenting the approval preview. Let
the user reorder, add, remove or defer proposed items, then show the revision.
After approval, the execution gate revalidates current authoritative records
with the approved `dispositions` and without `planningOnly`; it must still
reject missing dispositions or changed material scope.

Treat a linked Git worktree as evidence only for handoffs changed by its
branch-unique commits or current dirty, staged, or untracked state. Do not turn
an untouched older snapshot into a competing decision merely because the
canonical checkout advanced later. Continue to audit canonical handoffs,
configured former roots, and quarantined manifest evidence completely, and
fail closed when Git cannot prove the linked-worktree delta.

Immediately after the freeze, use the runtime's automatic route preflight and
report its selected route plus deterministic reasons. Direct BFM is valid only
for one bounded item with explicit lock/worktree isolation and no graph signal.
Multiple items, dependencies, conflicts, semantic decision changes,
blocked/stale work, shared isolation, matching lessons, or release
relationships select graph-driven orchestration. Missing, stale, malformed, or
unhealthy derived state selects the visible authoritative-record fallback; do
not ask the user to choose a route.

For graph-driven work, compile the executable planning graph only from the
frozen Include now candidates and their selected dependency closure. Overlay
the ledger's authoritative worktree, locks, sensitivity, acceptance, and
verification metadata before scheduling. Apply only allowlisted matching lesson
treatments, calculate invalidation from semantic previous/current graph state,
and persist the revalidated projection envelope. Integration progresses through
planned, running, and completed only from authoritative evidence. A
`verified-by` edge is a requirement, never proof; candidate Ready to ship needs
accepted pre-release states plus passed authoritative verification and gates.

Product must disposition every candidate as **Include now**, **Blocked**, **Deferred**, **Duplicate**,
**Rejected**, or **Superseded** before source execution. A ready handoff is
ready for Product intake, not approval or execution authority. A disposition
does not auto-close a task: preserve all genuinely nonterminal visibility in
the board and handoff records. Record `None relevant` only when the
six-workstream scan/report requires a disposition.
Never report an empty Ready queue after a runtime intake failure. One selected
item must never conceal additional Ready work. Product must reconcile each
artifact into its authoritative home.
Planning work is not Ready when board, index, handoff, or workstream routing
failed to persist. Record it as blocked with its recovery path instead.

After the Build Brief and slice ownership are frozen, identify every materially
involved evidence workstream—User, Business, Design, Tech, Discovery, or Bugs.
Send one `Product/BFM Kickoff` per involved workstream per BFM run to its exact
receipt-bound task ID. Include task ID, assigned scope, expected evidence,
`Product/BFM owns execution and verification`, and a repository handoff or
Build Brief link. This is passive visibility: it does not activate the task,
delegate execution, or invoke `$bfm`. Private agents or subagents may implement
the work; the sidebar workstream task receives the trace even when it is not the
worker.

Before closing the BFM cycle, follow the canonical [Product/BFM result-return
contract](../../docs/fb/workflow.md). Add `## Product/BFM Result` to every
dispositioned or acted-on handoff with outcome, delivered work, evidence,
remaining gate, final status, return delivery, and Result fingerprint. This
includes **Include now**, **Blocked**, **Deferred**, **Duplicate**, **Rejected**,
and **Superseded**. Refresh the originating workstream card, then group all
changed results into one passive result summary per affected workstream per BFM
cycle. Send it only to the exact receipt-bound task ID. The notice does not
start work or invoke `$bfm`. Do not resend an unchanged result. When task
messaging is unavailable, record `Return delivery: pending`, keep the durable
card/result, provide a paste-ready summary, and never claim it was delivered.
At most one kickoff and one terminal/result notice may be delivered per
involved workstream per BFM run. Add another notice only for a material status
change requiring James's attention. If task tools are unavailable or the exact
binding cannot be proven, send nothing, persist the repository closeout,
provide paste-ready text, and record the delivery gap as `watch` or `blocked`
according to whether execution identity remains safe.
Stop on duplicate or contradictory ready-handoff errors. Product reconciles
duplicates, conflicts, and dependencies, then prioritizes and sequences only
**Include now** candidates. Product creates the Project Start Brief plus Build
Brief before routine BFM execution. After the visible plan,
pause for a changed decision, disputed priority, sensitive boundary, conflict,
or unclear scope. Do not duplicate
scanner selection rules in the skill. Integrate only relevant **Include now**
work and stop at **Ready to ship**. Only **Push Live** authorizes merge or
deployment.

- [Approval and first-project contract](../../docs/fb/start.md)
- [Six-workstream ledger, locks, sequencing, and return loop](../../docs/fb/workflow.md)
- [Test This Now, Verification Handoff, and evidence](../../docs/fb/evidence.md)
- [Hard stops, recovery, sidechat routing, and escalation](../../docs/fb/guardrails.md)
- [Session promotion, checkpoints, recall, review, and closeout](../../docs/fb/sessions.md)
- [Selected evals, authority, Quality Gaps, and revision closure](../../docs/fb/evals.md)
- [Normalized records, verification reuse, and efficiency metrics](../../docs/fb/records.md)
- [Graph-directed context and fallback](../../docs/fb/graph.md)
- [Project-local continuous learning](../../docs/fb/learning.md)

For approval waits or genuine stops, use the canonical beginner pause card in
`guardrails.md`; keep internal evidence in durable records unless the user must
judge it.

Follow **Trustworthy recovery reporting** in `guardrails.md`. Use only
**Ready**, **Safely paused**, or **Need your decision** as the headline state
during routine recovery. **Ready** requires the exact real project snapshot to
pass the same final command with no subsequent mutation. A fixture-only result
is **candidate checks passed; exact project proof pending**. Any later edit or
failure supersedes prior success wording and returns to **Safely paused**.
Reserve **Need your decision** for a genuine authority boundary; keep receipt,
quarantine, hash, and fail-closed details in diagnostics and durable QA.

Stop before claim/edit/deploy/closeout when Product's **Include now** scope or
locks are unclear. Ready status does not attach approval to a handoff. After
`$bfm`, Product records the dispositioned Project Start Brief and Build Brief;
do not require those briefs to preexist invocation. Show the displayed queue and proceed within the invoked scope without routine approval prompts. Before source
changes, require the board target's Goal Alignment
Session to match the reconciled briefs. Never invent an OKR merely to clear the
gate. Execute only **Include now**, unlocked work in the approved scope; close
only after the board, source, docs, evidence, and Git state agree or exceptions
are explicit.
Apply private agent routing and the
canonical progress, resource, candidate-review, verification, and stop budgets. Reuse a matching
linked worktree or place a new one under the primary checkout's `.worktrees`,
and keep `Current`, `Next ready`, and `External blocks` visible.
For closely related low-risk skill, documentation, template, or contract edits,
produce one bounded candidate and test their distinct behavior with one focused
structural contract. Individual Quick slices do not create reviewer loops.
Review only the complete candidate once with one focused verification pass;
stop immediately when it passes.
Quick BFM is one bounded slice. Documentation/coordination normally targets 5
minutes and two total iterations; runtime/test normally targets 15 minutes and
three. Both permit one consolidated repair. Full BFM may run for hours by
coordinating many slices. Before implementation, create the smallest useful
dependency graph with outcome, surfaces/locks, dependencies, completion
criteria, focused check, and safety triggers per slice. Run independent,
non-overlapping slices through agents or subagents in parallel; keep dependent,
shared-file, sensitive, and unresolved-decision work sequential.
BFM must automatically allocate one linked worktree for every independent,
non-overlapping source-changing slice. Give each eligible slice a **unique
approved child task ID** with inherited brief, dependencies, locks, and focused
proof. Invoke `fb_lane_claim` or
`node tools/fb-lane.cjs claim <task-id> <lane> <locked-files>` for each eligible
slice, reuse the exact clean match when returned, and record the resulting
**slice / branch / worktree mapping** before workers start. Create claims one at
a time from the primary checkout; after all claims are registered, start
independent workers concurrently. Planning-only work does not receive a
worktree. Dependent, overlapping, shared-file, sensitive, and
unresolved-decision slices stay sequential. BFM must not ask the user to create,
choose, organize, or manage worktrees.

Product/BFM integrates committed handoffs into its coordination checkout before
scanning because unmerged files inside another worktree are not automatically
visible. Merge and cleanup run from the primary checkout. Cleanup removes only
a registered, present, clean worktree whose branch is merged. If cleanup finds
a dirty, unmerged, missing, blocked, or deferred worktree, retain it, keep the
task and locks open, and record its owner plus next action. Never force-remove
or broadly prune worktrees.
Review the complete canonical candidate once before generating package mirrors.
Use focused proof per slice, an integration check only when slices are
meaningfully combined, and broad validation only at a release checkpoint. If a
slice reveals unexpected complexity, keep completed slices and resplit only the
remaining work.
After a focused failure, create one fresh delta repair packet. Include the
failed criterion and proof, changed files, candidate reference, relevant decisions,
and one concrete correction. Require the smallest **sufficient and causally
relevant** correction, not the smallest diff: it must address the diagnosed
cause, pass the original failed scenario, add or pass a focused regression, and
materially improve behavior or evidence without weakening the eval or moving
the failure elsewhere. Start a fresh repair worker rather than resuming
accumulated conversation context, then rerun only the failed proof. Record each failure in the stable issue ledger. Continue only with a distinct,
evidence-backed correction within the five-attempt ceiling; stop earlier if
there is no safe supported correction or an existing gate blocks it.
Follow [Autonomous BFM](../../docs/fb/autonomy.md) for routine continuation,
cumulative issue recovery and stop notes. Preserve focused proof and existing
sensitive-operation and release-checkpoint gates.
For durable work, promote the approved session in its linked worktree and keep
the Task Receipt, Brief Validation, reciprocal links, verification checkpoint,
Verification Handoff, and Test This Now aligned before submit or completed close.
For a v3 Full BFM run, also keep the Build Brief changelog expectation, matching
Task Receipt decision, candidate-bound entry evidence, and release-checkpoint
verification aligned. Do not report **Ready to ship** while that gate is
missing. Quick and Normal work remain exempt.
Every new normalized Full BFM handoff declares
`record_model: normalized-v1`. Immediately after the exact candidate and its
board, handoff, QA, and changelog records are committed, run
`node tools/fb-release-preflight.cjs --task TASK-ID --phase candidate --base BASE --candidate CANDIDATE`.
It validates the selected task even if a marker was omitted and reports the
whole record invariant in one pass. Do not start the broad release validator
until this focused preflight passes.
Follow [standing delegated approvals](../../docs/fb/workflow.md#standing-delegated-approvals).
Product/BFM approves candidate-faithful changelog wording and authorizes one
initial release checkpoint without a user prompt after focused checks pass.
Ask the user only for a changed user or product decision, material scope or
priority change, weakened evidence, or a sensitive gate. **Push Live** remains
the external release authorization.
When **Push Live** is explicit in Product/BFM, invoke the model-invoked
`fb-release` skill for the live transaction and installed-runtime proof. Do not
reimplement marketplace-source routing or cache verification inside BFM.
Classify failures before revision, keep insufficient products at the exact
Checking quality-gap state, and close selected evals only with fresh rerun and
regression evidence. Never weaken a target or change authority automatically.
