# Start an FB objective

For default delivery sequencing, [the replacement workflow](workflow.md) controls:
Product-selected scope and nonconflicting implementation, then ONE final QA/UAT
window. Older detailed session/graph procedures below are compatibility/reference,
not routine prerequisites or per-slice QA gates. Genuine safety requirements remain.

FB helps you decide what should happen next, what must happen first, and what
should wait. You set business priorities; Product/BFM explains their delivery
implications. Native Codex still plans technical work and implements it.

## Start in Product/BFM

Describe the outcome once. Product/BFM is the default entry point and owns
routing, priorities, dependencies, verification and one combined answer.
Direct specialist chats remain optional. You can keep exploring without
creating a task. You never have to choose a workstream or relay a message.

| What you say | What Product does |
|---|---|
| “Would a trial help?” | Discuss the trade-offs. Leave the queue alone while you explore. |
| “Plan a trainer licence.” | Route terms and pricing to Business. Keep the other streams idle. |
| “Let trainers import a lesson and preview it.” | Design covers the flow and error states. Tech checks file validation. Agree the file rules before wiring up the preview. |
| “Design already has my mockup.” | Link the existing recommendation to the same goal and use it in the combined answer. |
| “What would ship?” | Show a read-only preview with blockers and dependencies. |

### How Product distributes a request

1. Answer a question directly. When the user asks to capture or pursue an
   outcome, find its existing job or amendment first. Record one indexed handoff per outcome with the original source and next owner.
   Reuse the
   same ID across contributing cards. Keep separate deliverables linked.
2. Split only distinct questions. For each relevant stream record the question,
   evidence needed, owner and dependencies. Use existing evidence first.
   Product can gather evidence in this chat. Use verified project threads
   only when specialist input is useful and messaging is authorised. Respect
   parent-only side chats. If delivery cannot be verified, mark it pending
   and continue safe work here. Never describe a recorded assignment as a
   conversation, a running job or a completed investigation.
3. Combine the findings, resolve routine trade-offs and propose the order.
   Honour stated priorities. Ask only about material choices, missing
   information or separate permissions. A direct specialist conversation
   uses the same queue. **Send this to Product** is available there.
   Requests already in Product need no forwarding step.
4. Only an explicit user `$bfm` in Product/BFM starts implementation.
   Reconcile all inputs, show the sequence, assign independent work and
   verify the combined result. Return the outcome and remaining owner to
   the user and the originating streams. Stop at **Ready to ship**.
   Only **Push Live** authorises public release.

On existing projects, keep the same chats, history and task bindings.
Older setup prompts that wait for `$bfm` apply to implementation. Product
can discuss and record requests immediately. Preserve project safety rules.

Describe the objective or question. FB has six evidence-producing workstreams
plus one Product/BFM control centre and seven pinned repository-scoped Codex
tasks. Start in Product/BFM by default. Users do not choose an execution mode at intake.

## The six evidence-producing workstreams

- **User:** user needs, user outcomes, requirements, observed or recorded feedback, acceptance criteria, and product-priority evidence.
- **Business:** market, positioning, pricing, distribution, and commercial risks.
- **Design:** flows, interaction, accessibility, information design, and visual quality.
- **Tech:** architecture, feasibility, security, performance, and integrations.
- **Discovery:** unknowns, research, experiments, and decision-changing evidence.
- **Bugs:** reproduction, severity, affected users, and regression evidence.

Product/BFM is the control centre, not a seventh evidence-producing workstream.
Each relevant workstream uses the same
mini-loop: **Question → Investigate →
Gather evidence → Recommend → Create a handoff ready for Product intake**. A
ready handoff is a Product intake candidate, not approval or execution
authority. A workstream that is not relevant does no manufactured work. Record
**None relevant** only when a six-workstream scan or report requires a
disposition for every workstream.

## First bootstrap

Invoke `$fb-setup` once after installing the plugin. It runs the canonical
repository bootstrap, then FB introduces itself and asks once for permission
to create seven repository-scoped Codex sidebar tasks. These are durable entry
points for Product/BFM, User, Business, Design, Tech, Discovery, and Bugs—not
mandatory agents, approval gates, or automatic starts.

With permission, FB detects exact current and legacy workstream tasks and
creates only missing ones. Product/User is a legacy User title; a lone legacy
Product title maps to Product/BFM. FB automatically pins all seven exact tasks
so they remain visible in the sidebar; an existing unpinned task is pinned
rather than duplicated. Pinning never starts work, approves scope, invokes
`$bfm`, or authorizes release. New tasks start idle with their
workstream question and do no investigation, source editing, or handoff work
until a user request arrives. Product can then discuss and route it before `$bfm`.

If Codex does not expose project/task creation tools—or cannot obtain a
complete repository-scoped task list—FB says so and provides paste-ready
prompts for manual task creation. It never guesses that a task is missing or
implies that sidebar tasks exist without tool evidence. Declining setup does
not disable FB.

When the native recent-task list reaches its 50-item non-pinned limit, setup may
use the documented read-only local inventory adapter. It enumerates active
user-visible task IDs for the exact canonical root, excludes helper and spawned
subagent rows, and requires a current native detail read for every candidate
plus the native pinned-task set. The local database has no saved-project ID and
may contain stale title or pin fields, so it never authorizes reconciliation by
itself. The temporary join evidence is metadata-only; previews, turns, messages,
tool items, and rollout paths are forbidden. Any private, missing, or
contradictory join evidence fails closed.

Setup proves both the exact Codex project and its canonical checkout before it
creates, renames, pins, or reconciles tasks. If identity or the complete task
inventory cannot be proved, setup changes nothing and gives the manual fallback.
Moving to a different checkout uses a transactional migration: every discovered
difference is dispositioned, one canonical root is recorded atomically, the
exact seven pinned tasks are rebound, and former roots remain quarantined and
recoverable until explicit retirement approval.

## The single public sequence

The visible workflow is **Goal → Split → only the relevant workstreams →
Verify evidence → Merge findings → Implement → Verify candidate → One clear
result**.

1. **Goal:** describe the outcome once in Product/BFM or any specialist chat.
2. **Split:** FB identifies only the relevant workstream questions. Unrelated workstreams remain idle.
3. **Relevant workstreams:** investigate the questions that matter, in parallel when independent. In a direct specialist chat, say **Send this to Product** when a recommendation is actionable and ready for Product intake. This saves its handoff and authorizes an exact-task notification. Product may acknowledge it, but does not start a BFM cycle. See [delivery states](workflow.md#product-handoff-delivery-states) for honest saved-only fallback.
4. **Verify evidence:** the user says `$bfm` in Product/BFM. Product freezes the intake and checks support, duplicates, contradictions, freshness, blockers, and acceptance criteria.
5. **Merge findings:** Product must disposition every candidate before source execution, resolve dependencies and conflicts, and merge the included findings into one Project Start Brief and Build Brief. This is synthesis—not a Git merge.
6. **Preview, then implement:** Product shows the [prioritized queue and scope](workflow.md#queue-preview-and-approval). Explicit `$bfm` starts the cycle without another okay. Product proceeds with named writers in bounded execution slices without overlapping claims, then one integrated final QA/UAT/security/core-journey acceptance window; no per-slice QA or approval cycle.
7. **Verify candidate:** Product/BFM performs one fresh-context integrated candidate verification against the approved brief and required evidence.
8. **One clear result:** FB reports the delivered outcome, evidence, limits, and **Ready to ship**. Only **Push Live** authorizes release, Git merge, or deployment.

The frozen view is a complete intake ledger, not just a list of selected
handoffs. It keeps all six evidence workstreams plus Product/BFM visible and
shows candidate dispositions, canonical checkout and lifecycle state,
unresolved drift, task rebind, active locks, approval gates, external blockers,
and recommended dependency order. It counts and links blocked inputs without
executing them and shows compatible Product/BFM control inputs separately. A
verified exact-project seven-task onboarding receipt and a configured canonical
checkout record are required before execution or an empty-queue claim. Missing,
pending, partial, stale, unreadable, drifting, or
contradictory evidence fails closed before source execution.

`$bfm` remains the supported invocation. If a user types `/bfm`, FB may
interpret that as intent to run `$bfm`; `/bfm` is not a separate installed
command.

## Cross-workstream planning

On an explicit request, one main workstream can send a focused question and
evidence to another main workstream. For example, Discovery can queue research
for Design. The durable artifact uses `type: fb-workstream-handoff` and
`status: queued`; the receiving task shows:

> Discovery handoff queued for Design — planning only; waiting for you. Open: [handoff link]

The destination does not start automatically. It waits until the user says
`Continue the queued Discovery handoff`, then performs planning and evidence
work only. If the result should enter delivery, the destination creates a
separate Product-ready handoff. `$bfm` ignores queued cross-workstream
artifacts.

## Terms in plain language

- **Workstream:** a focused planning and evidence view.
- **Handoff:** the durable note that passes decisions, scope, and evidence to the next owner.
- **Build For Me (BFM):** the post-handoff reconciliation and execution boundary activated by `$bfm`.
- **Gate:** a required approval, review, or check before work moves forward.
- **Quality Gap:** the recorded difference between the approved target and the result that was checked.

## Project Start Brief

During Product reconciliation after handoffs ready for Product intake and
`$bfm`, Product creates this visible seven-field brief together with the Build
Brief. This happens after Product has dispositioned every candidate and before
source execution:

- **What you asked for:** <plain-language outcome>
- **Your decisions:** <choices already made>
- **Assumptions to confirm:** <only assumptions that could change the plan>
- **What FB will plan:** <bounded planning work>
- **Out of scope:** <explicit exclusions>
- **Success looks like:** <observable outcome and review evidence>
- **Next action:** <one immediate Product action or user decision>

## Clarifications

Each relevant workstream names its distinct question and the decision or risk
its answer changes. Every clarification includes **Why this matters**, a
**Recommended default**, and **What changes if you choose differently**.
Product asks again after `$bfm` only for a changed decision, disputed priority,
sensitive boundary, conflict, or unclear scope found during reconciliation.

## Progress and pauses

- **Progress:** Investigating → Handoffs ready → Reconciling → Building → Checking → Ready to ship
- **Blocked:** Blocked — <reason> / next action

## Internal planning details

The public flow above stays singular. FB may classify and route work internally
to enforce risk, lock, review, and verification budgets, but it does not ask the
user to select those routes. Product records goal alignment, approval, locks,
sequencing, and visual-preview decisions through [workflow.md](workflow.md).
Eval selection, authority, evidence types, judgment boundaries, and Quality Gap
closure live in [evals.md](evals.md).
