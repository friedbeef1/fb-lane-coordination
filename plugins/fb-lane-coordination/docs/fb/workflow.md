# Coordinate and execute

Start in Product/BFM by default. Describe the goal once. Product routes only the relevant questions and sequences the work. Direct specialist chats remain optional.

[How to distribute a request](start.md#how-product-distributes-a-request)
applies before execution. Record one indexed outcome, link contributing cards
and distinguish unanswered questions from verified findings. Preserve direct
specialist handoffs. Product-originated items need no self-notification.
Routing, discussion and passive notices never trigger implementation.

This is the replacement default coordination contract (v2). It supersedes older
routine orchestration, per-slice QA and coordinator/acknowledgment chains.
Identity, privacy, Git and resource safeguards remain supporting services.
Historical records and optional graph/session APIs remain available, not mandatory.

## Ownership and durable records

User, Business, Design, Tech, Discovery and Bugs investigate concurrently. They
record evidence, not implementation authority. Product/BFM is the one execution
owner: select/deduplicate scope, assign nonoverlapping work, manage dependencies
and accept the result. Preserve chats, role IDs, history, data and unrelated dirty
work. Board = active ownership; handoff = decisions/scope; QA = candidate evidence.

## Queue preview and approval

Check each linked Git worktree for branch-unique commits and dirty, staged, or untracked handoffs. An untouched older snapshot adds no new input. If provenance is unavailable, the shared audit fails closed.

Before presenting a plan or answering what BFM would run, use the installed
shared tool’s read-only preview for the exact project. Check all seven cards,
including Product/BFM. Read the newest dated entry wherever it appears on each
card, the board and handoff index. Follow linked amendments inside blocked or
closed parent handoffs through their latest implementation, QA or release evidence.
Reconcile every supplied external or chat handoff against that inventory. Record
its source in the existing index at intake using [the side-chat handoff procedure](records.md#record-a-side-chat-handoff). A preview alone cannot discover a
handoff that the project has never received.

Use the returned `coverage` inventory alongside the selectable queue. Account for
each relevant feature as Ready, Waiting, Deferred or closed with evidence. Give
waiting items an owner and unblock condition, and deferred items a revisit condition.
Name unreadable sources, unresolved links and unmatched handoffs; qualify the plan
until reconciled. A request to see the plan only runs the read-only preview.

Ready means queued input. On passive receipt, record and verify any new substantive handoff. An already indexed notice needs only its existing link. Execution waits for the user's invocation. On explicit user `$bfm` (or /bfm intent):

1. Show every pending input, outcome, priority/reason and disposition: Include now,
   Blocked, Deferred, Duplicate, Rejected or Superseded. Keep all six roles visible.
2. Freeze ONE plan/Build Brief: selected scope, deduplication, dependencies, named
   owners/paths, resources, completion criteria and final acceptance. Record the
   actual invocation reference. Continue without another routine okay.
3. Reserve write scope. Independent paths run concurrently; intersecting paths
   and shared jobs wait. One owner per slice/candidate.
4. Implement, compile and package as necessary. No per-slice QA/tests, reviewer
   loops, mandatory Root routing, ACK chain or session-promotion ceremony.
5. Product coordinates ONE integrated end-of-candidate QA/UAT/security/core-journey
   acceptance window, including one candidate review and relevant automated/human
   checks. Compilation feedback is implementation, not another QA approval gate.
6. Repair real failures in that SAME window, confirming only affected failed
   proof. Do not restart intake/review or unchanged suites. Stop at sufficient
   evidence or a genuine gate. Return one factual result and next owner.

Late ordinary handoffs wait for the next run. Material security/privacy/data-loss,
payment/provider-state evidence can immediately pause affected work. Reconcile a
changed user priority once; do not silently add it to the running candidate.

## Canonical checkout and complete intake

Reuse the canonical checkout and exact-project task receipt. Repair setup only
on actual identity drift; never recreate lanes for an upgrade. The local operation
`fb_delivery_coordinate` uses authoritative intake for preview/selection and the
small v2 core for claims and execution facts. Failed scan is not an empty queue.

## Before BFM source execution

Pre-write checks are scope, current owner, collisions and genuine sensitive gates.
The v2 core persists selected scope/claims in common Git metadata with an exclusive
transaction lock across linked worktrees. It never steals unresolved locks or
expires uncertain claims. Existing board locks and legacy owners remain binding.
This includes same-task legacy locks: a matching task ID is not owner-transfer
permission. Reserve a new scope before marking it actively executing on the board.
Reconcile old planning-versus-running drift from real evidence, not a guessed reset.
Dependencies must actually complete (or already be authoritatively Done) before
their dependent slice reserves work. Late ordinary handoffs do not reopen scope.

## Internal execution routing

Product executes directly or assigns a qualified native worker. There is no
mandatory Root/coordinator-of-coordinator chain. Lightweight edits/planning need
no heavy-job admission. Actual build/device/shared-resource work uses the EXISTING
qualified admission/guard and its current holds, not a duplicate scheduler.

| State | Observable fact required |
|---|---|
| Queued | Handoff saved; nothing selected or started |
| Assigned | Product-selected scope reserved to one owner |
| Dispatched | Exact native delivery accepted, not job-start proof |
| Running | Actual job/start evidence |
| Completed | Candidate, result evidence and actual terminal proof |
| Blocked | Gate, rejected/unknown dispatch or real failure prevents progress |

Unknown delivery retains ownership. Do not duplicate it or claim it is running.
Actual terminal/cancellation proof is required before uncertain ownership moves.
A document edit, timeout or quiet process list does not fence a late queued job.
The core records actual tool references; it is not a native cancellation API,
OS sandbox or independent authenticator of supplied evidence/admission references.

## Product handoff delivery states

Say “Saved for Product intake; notification pending” for a file/index only.
“Sent to Product” requires successful exact receipt-bound delivery. Failed or
unconfirmed tools remain pending/blocked. No destination ACK is required for
independent eligible work. Sidechats route only to their originating parent.

## Workstream-to-workstream routing

Explicit research transfers use queued `fb-workstream-handoff` artifacts. The
destination remains planning-only until the user continues it. A delivery
recommendation needs a separate Product-ready handoff.

### Passive kickoff trail

After the Build Brief and slice ownership are frozen, record the Product/BFM Kickoff for materially involved lanes among User, Business, Design, Tech, Discovery and Bugs. Where authorized, send one passive kickoff notice per involved workstream per BFM run to its exact receipt-bound task ID. When chat delivery is unavailable, save the notice and flag it as pending.

## Product/BFM Kickoff

Give task ID, assigned scope and expected evidence. Product/BFM owns execution and includes the brief link. Even with a private worker, the sidebar workstream task receives the notice. No acknowledgment gate.

## Product/BFM Result

For Include now, Blocked, Deferred, Duplicate, Rejected and Superseded, [return results as each item settles](records.md#return-results-to-the-originating-stream). Record outcome, delivered work, evidence, remaining gate and owner, final status and return delivery. Historical handoffs with Product/BFM Closeout remain valid.

## Return loop

Group one passive result summary per affected workstream per BFM cycle. Send only when authorized. A result grants no execution authority. The result fingerprint excludes the mutable delivery receipt. A changed result resets Return delivery to pending. Do not resend an unchanged result. At most one kickoff and one result per involved workstream per BFM run. Send an additional notice only for a material status change requiring the user's attention. Never guess a binding. If the binding cannot be proven, retain the result and mark visibility watch or blocked.

## Product priorities and delivery implications

Explain feasible order, prerequisites, blockers and displacement. Human business
importance is controlling; urgency does not make an unsafe/blocked item ready.

### When the user forces a priority

Record the item, prerequisites, displaced work and impact on the frozen scope.
Continue safe revised work; ask only for a missing material decision.

## Full BFM Build Brief requirements

One concise brief: outcome, included/deferred scope, dependencies, owners/paths,
acceptance, sensitive/release gates and changelog expectation. Final receipt has
the candidate-matched entry or concrete not-required reason, with four user fields.

### Standing delegated approvals

Product handles faithful changelog wording and proportional internal closeout.
Only explicit **Push Live** authorizes public merge/publication/deployment.
Credential/spend, destructive, privacy and device gates remain controlling.

## Internal approval record

Record the actual invocation and selected scope once. Full Access is capability,
not blanket authority. Preserve [conversation authority](guardrails.md#execution-authority-by-conversation-context).

## Automatic implementation worktrees

Reuse an exact safe worktree or allocate one for independent writers. Retain
dirty/unmerged candidates. Never force-remove work or transfer unresolved owners.

## Two connected graphs, one visible workflow

The graph is optional navigation for decisions/evidence/dependencies, not another
controller. Use [records](records.md), [security-first evidence](evidence.md#security-first-risk-proportionate-delivery)
and [bounded recovery](autonomy.md) when relevant. Recovery limits are ceilings,
not a quota of tests, approvals or work to create.

The board label `Staging QA` means a candidate awaits verification. Record the actual environment separately.
For a failure, send a fresh delta repair packet with the failed criterion, changed files and evidence. See [recovery](autonomy.md).

Keep a permanent regression check for each confirmed bug. During integrated QA run affected cases across equivalent flows. Before Ready to ship or release, verify the full register against the exact candidate. See [permanent regression checks](evidence.md#permanent-regression-checks).
