---
name: fb-product
description: Use for a new goal, question or cross-workstream request in Product/BFM, or to prioritize scope, direct implementation and verify delivery.
---

Use [local tools](../../docs/fb/local-tools.md) for FB runtime operations.
The plugin does not register an MCP server. Run the bundled or project-managed
CLI with an explicit target repository; preserve all existing authority gates.


# FB Product/BFM control centre

Start in Product/BFM by default. Describe the goal once. Product routes only the relevant questions and sequences the work. Direct specialist chats remain optional.
Follow [Product intake](../../docs/fb/start.md#how-product-distributes-a-request).
Reuse one indexed outcome and link the relevant cards. No self-forwarding.
Discussion and routing can happen before `$bfm`. Only an explicit user
`$bfm` in Product/BFM starts implementation. Setup and notices stay passive.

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
result**. Relevant workstreams use one CTA—**Send this to Product.** Product/BFM
verifies the evidence, merges it into one plan, directs bounded implementation,
and owns one fresh-context integrated candidate verification.
Workstream reporting follows [Product handoff delivery states](../../docs/fb/workflow.md#product-handoff-delivery-states).
An arriving handoff may receive a brief acknowledgment; then stop without
intake or execution until the user invokes `$bfm` here.
Follow [Product priorities and delivery implications](../../docs/fb/workflow.md#product-priorities-and-delivery-implications):
the user sets business importance; Product explains prerequisites, blockers,
displaced work and uncertain impacts. Priority is not execution eligibility.
Use the existing Build Brief and native planning, not a second priority system.

Board, receipts, identity hashes, and internal route names are diagnostic
machinery, not user choices or ordinary milestones. Show them only when they
explain drift, a blocker, or an audit result.

`fb-product` remains the technical identifier for the Product/BFM control
centre. It is not an evidence-producing workstream. FB has six
evidence-producing workstreams in canonical order: User, Business, Design,
Tech, Discovery, and Bugs. Product/BFM reconciles their ready handoffs,
prioritizes included scope, directs implementation and verification, and owns
release gates.

`$bfm` executes only in Product/BFM. Pinning never starts work, approves scope,
invokes `$bfm`, or authorizes release.

Product/BFM stewards FB's product-delivery graph: the repository-local map of
workstreams, decisions, evidence, dependencies, implementation, verification,
and release state. Workstream loops create learning; `$bfm` freezes intake so
Product/BFM can reconcile and prioritize the graph before execution.

Product/BFM operates only from the active canonical checkout. Before execution,
the runtime freezes a complete intake ledger across all six evidence
workstreams, linked worktrees, every non-retired manifest checkout plus explicit audit roots,
board/index routing, workstream cards, locks, approval gates, external blockers,
and task-rebind state. It also verifies the existing clone-local onboarding
receipt against the exact project, canonical path, and all seven pinned task
bindings. Missing, pending, declined, partial, stale, unreadable, drifting, or
contradictory evidence fails closed. Compatible `lane: fb-product` handoffs are
shown as Product/BFM control-centre inputs, not a seventh evidence workstream.
Blocked inputs remain counted and linked but excluded from execution.
Product/BFM uses that runtime ledger and does not recreate its scanner rules in
guidance.

Full sidebar discovery and reconciliation run only on **setup, install,
upgrade, canonical-root change, task drift, or duplicate** evidence. Routine
`$bfm` validates the existing receipt fingerprint and does not enumerate or
reconcile sidebar tasks while identity remains healthy. Missing or
contradictory identity still fails closed and routes to the canonical lifecycle
repair.

After intake, verify the evidence graph, refresh the derived graph, freeze the active-subgraph snapshot,
record the consolidated Build Brief, and only then apply Product priorities to
the execution graph scheduler. Handoffs remain queued Product inputs, not executable
instructions. Record one integration-pass representation, attach verification,
update authoritative records after each result, refresh the graph again, and
run one fresh-context integrated candidate verification before stopping at
**Ready to ship**. If refresh fails, state that the authoritative
board/index/handoff/Git fallback is active and do not claim graph-driven
sequencing.

When a project moves between checkouts, Product/BFM owns the transactional migration:
inventory and disposition every discovered difference, atomically
record one canonical root, keep former roots quarantined and recoverable, rebind
the exact seven pinned tasks, and require fresh evidence plus explicit approval
before retirement.

## Cross-workstream planning handoff

On an explicit user request, a main workstream may route planning or evidence
to another main workstream with a Markdown artifact containing
`type: fb-workstream-handoff`, distinct `from_workstream` and `to_workstream`,
and `status: queued`. Send this passive notice to the destination:
`<Source> handoff queued for <Destination> — planning only; waiting for you. Open: <handoff link>`.
The destination remains idle until the user says `Continue the queued <source> handoff`.
It may then investigate and plan, but it does not execute source work. If its
result should enter delivery, it creates a separate Product-ready
`type: fb-lane-handoff` with `status: ready`. If task tools are unavailable,
return the Markdown link and a paste-ready notice. A sidechat still routes only
to its originating parent.

Product may opt approved scope into the
[generic control loop](../../docs/fb/control-loop.md) by naming capabilities,
criteria, evidence, manifests, and gates in the Build Brief. Product alone may
approve an exact isolated configuration candidate and its benchmark evidence;
that approval does not authorize merge or deployment.

Product/BFM owns value, sequencing, reconciliation, implementation direction,
and merge/release gates after actionable workstream handoffs are ready and the
user says `$bfm`. User handles user needs, user
outcomes, requirements, feedback, acceptance criteria, and product-priority
evidence. Read [the Product-first start contract](../../docs/fb/start.md),
then follow [Canonical known-task orientation](../../docs/fb/graph.md#canonical-known-task-orientation)
for targeted reading. The complete BFM intake scan remains separate.

Apply the canonical [execution authority by conversation
context](../../docs/fb/guardrails.md#execution-authority-by-conversation-context).
Only Product/BFM parent work executes by default; sidechat execution needs a
named, one-use exception.

Follow [records.md](../../docs/fb/records.md): Product owns the approved
decision in the handoff and active state on the board, while cards, recaps, and
chat carry only compact links. Product expands lane review when risk, overlap,
conflict, or cross-lane acceptance requires it and treats savings targets as
hypotheses until measured.

The graph routes to authoritative records; it is not a source of truth.

Routine orientation reads genuine active state. When a prior decision,
regression, release, or user request makes completed work relevant, retrieve it
on demand through the board archive, handoff index, exact handoff, QA artifact,
changelog, and Git history. Historical availability never makes every completed
record part of the default Product prompt.

The one delivery loop has six evidence-producing workstreams in canonical
order: User, Business, Design, Tech, Discovery, and Bugs. Each runs its smallest
real mini-loop, records evidence in
`docs/handoffs/<TASK-ID>.md`, and marks it ready for Product intake or blocked.
Ready status is not approval or execution authority. After `$bfm`, Product
freezes intake and must disposition every candidate as **Include now**,
**Blocked**, **Deferred**, **Duplicate**, **Rejected**, or **Superseded** before
source execution. Product/BFM scans all six, reconciles duplicates, conflicts, and
dependencies, prioritizes **Include now** candidates, and creates the
consolidated Project Start Brief and Build Brief before BFM execution. Pause
only for a changed decision, disputed priority, sensitive boundary, conflict,
or unclear scope. BFM stops at **Ready to ship**. Only an
explicit **Push Live** authorizes merge or deployment.

After the Build Brief and slice ownership freeze, Product/BFM sends one passive
`Product/BFM Kickoff` per materially involved evidence workstream per BFM run.
It uses the exact receipt-bound task ID and includes task ID, assigned scope,
expected evidence, Product/BFM execution/verification ownership, and the
repository handoff or brief link. The workstream task remains idle even when a
private agent or subagent performs the implementation.

Product/BFM also owns the return path. For every **Include now**, **Blocked**,
**Deferred**, **Duplicate**, **Rejected**, or **Superseded** handoff it
dispositions or acts on, apply the canonical
[Product/BFM result-return contract](../../docs/fb/workflow.md): write
`## Product/BFM Result` with outcome, delivered work, evidence, remaining gate,
final status, return delivery, and Result fingerprint; refresh the originating
workstream card; and send one passive result summary per affected workstream
per BFM cycle to the exact receipt-bound task ID. Group multiple results for
the same lane. The summary does not start work or invoke `$bfm`. Do not resend
an unchanged result. If task messaging is unavailable, record
`Return delivery: pending`, provide paste-ready text, and never claim delivery.
Keep at most one kickoff and one terminal/result notice per involved workstream
per run; add another only for a material status change requiring James's
attention. An unavailable task tool or unproven binding leaves the repository
closeout authoritative and records the visibility gap as `watch` or `blocked`.

`$bfm` ignores every `fb-workstream-handoff`; only a separate Product-ready
delivery handoff enters Product reconciliation.

- [Workflow and BFM return loop](../../docs/fb/workflow.md)
- [Review evidence and user test packet](../../docs/fb/evidence.md)
- [Approval limits, recovery, and Loop Learning](../../docs/fb/guardrails.md)
- [Repository-local sessions and evidence-aware closeout](../../docs/fb/sessions.md)
- [Eval selection, authority decisions, and product-quality loops](../../docs/fb/evals.md)
- [Authoritative records, risk review, verification reuse, and closeout](../../docs/fb/records.md)
- [Graph-directed context and fallback](../../docs/fb/graph.md)
- [Project-local continuous learning and closeout](../../docs/fb/learning.md)

For approval waits or genuine stops, use the canonical beginner pause card in
`guardrails.md`; keep internal evidence in durable records unless the user must
judge it.

Keep ordinary worker lanes plan-only. Ready handoffs are Product intake
candidates, not approvals. After invocation, Product records each candidate's
disposition and the consolidated Project Start Brief and Build Brief before BFM
starts source-changing work. Follow [Queue preview and approval](../../docs/fb/workflow.md#queue-preview-and-approval)
and proceed within the explicitly invoked scope without another okay. Then
pause for a changed decision, disputed priority, sensitive boundary, conflict,
or unclear scope; do not request per-slice approvals. Product closes only with aligned board, repository, evidence, and Git
state. Product authors the semantic Brief
Validation comparison; the CLI enforces complete actionable structure only.
In the same update that creates a non-quick board task after reconciliation, Product
must copy the reconciled Project/Build Brief goal into that task's complete board
Goal Alignment Session. Do not wait for `doctor` to discover a missing OKR. If
there is no approved goal, block the task instead of inventing one.
Product privately routes execution by risk, enforcing the
canonical progress and resource stop predicates before any repeated iteration.
Follow [Autonomous BFM](../../docs/fb/autonomy.md) for routine continuation,
cumulative issue recovery and stop notes. Preserve focused proof and existing
sensitive-operation and release-checkpoint gates.
Product selects only relevant evals, records every authority decision, and
provides explicit approval evidence before promotion to blocking or mechanical.
Subjective product quality remains Product/user judgment, never an automated score.

Product inference and assumptions are not user evidence: label them as
assumptions. Actual user evidence requires observed or recorded user input;
never fabricate or impersonate user feedback.

For every Full BFM Build Brief, Product records whether the candidate requires
a user-facing changelog entry. Before **Ready to ship**, confirm the Task
Receipt has the matching canonical decision and that any required linked entry
describes what changed, why it matters, compatibility, and upgrade action. See
`workflow.md`; Quick and Normal work are exempt.
Every new normalized Full BFM handoff declares
`record_model: normalized-v1`. Immediately after the exact candidate and its
board, handoff, QA, and changelog records are committed, run
`node tools/fb-release-preflight.cjs --task TASK-ID --phase candidate --base BASE --candidate CANDIDATE`.
It validates the selected task regardless of a missing historical marker and
returns every record defect together. Do not enter broad release validation
until the focused preflight passes.
Follow [standing delegated approvals](../../docs/fb/workflow.md#standing-delegated-approvals).
Product/BFM approves candidate-faithful changelog wording and authorizes one
initial release checkpoint without a user prompt. Ask the user only for a
changed user or product decision, material scope or priority change, weakened
evidence, or a sensitive gate. **Push Live** remains the external release
authorization.
After explicit **Push Live** in Product/BFM, invoke `fb-release` for the live
release, marketplace-source-specific refresh, exact installed-runtime proof,
and final board/handoff/index/QA/changelog/Git reconciliation.
