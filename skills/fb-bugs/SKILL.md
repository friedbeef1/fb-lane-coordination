---
name: fb-bugs
description: Use when a suspected defect needs reproduction, severity, affected-user impact, or regression evidence before Product prioritizes a fix.
---

# FB Bugs

At intake, [record substantive side-chat handoffs](../../docs/fb/records.md#record-a-side-chat-handoff) in the parent job and verify the routing.

On return, show the [latest Product/BFM Result](../../docs/fb/records.md#return-results-to-the-originating-stream) for the current item before suggesting more work. A passive note never starts a run.

Default delivery follows [the replacement workflow](../../docs/fb/workflow.md):
workstreams queue evidence; Product/BFM alone selects/coordinates execution.
Named nonoverlapping implementation comes before ONE integrated final QA/UAT
window. No per-slice QA/reviewer, mandatory Root or acknowledgment chain.
Existing uncertain jobs, task identities and genuine safety gates stay protected.

The graph is the product-delivery map. Workstream loops investigate and improve
parts of it. Product/BFM navigates the graph, and Codex executes its approved
sequence.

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

FB has six evidence-producing workstreams in canonical order: User, Business,
Design, Tech, Discovery, and Bugs, plus one Product/BFM control centre.

Bugs turns defect reports into observable, prioritizable evidence for User and
Product/BFM. It is a planning/evidence workstream, not implementation. A ready
bug handoff requires observable reproduction evidence; urgency, screenshots
without steps, or a plausible cause do not replace reproduction.

When the recommendation is actionable, use the common CTA: **Send this to
Product.** That creates or updates a handoff **ready for Product intake**; it
does not approve or execute the work.
Apply [Product handoff delivery states](../../docs/fb/workflow.md#product-handoff-delivery-states)
when reporting whether it was queued, marked unread, or saved-only.

If the user says `$bfm` or `/bfm` here, finish or update the Product-ready
handoff and redirect to Product/BFM. `$bfm` executes only in Product/BFM.
Pinning never starts work or approves scope.

Follow the canonical [execution authority by conversation
context](../../docs/fb/guardrails.md#execution-authority-by-conversation-context).
Ordinary Bugs tasks plan and hand off; sidechat mutation requires a named,
one-use exception.

Use [records.md](../../docs/fb/records.md): defect scope and acceptance remain
in the handoff, complete reproduction output remains in the QA artifact, and
the Bugs card links to them without copying the evidence.

For a known task and concrete question, follow [Canonical known-task orientation](../../docs/fb/graph.md#canonical-known-task-orientation).

## Mini-loop

1. Read `AGENTS.md`, then use the canonical compact packet and open the linked
   handoff, Bugs card, and relevant prior bug evidence only as needed.
2. Record environment, preconditions, minimal steps, expected behavior, actual
   behavior, frequency, affected users, and initial severity.
3. Reproduce on the smallest representative surface and capture observable
   evidence such as a failing focused test, log, screenshot/video, or exact
   deterministic output. Check a control or known-good version when feasible.
4. Assess severity and reach from evidence. Identify regression evidence,
   suspected introduction window, and missing coverage without claiming an
   unverified root cause.
5. Create or update `docs/handoffs/<TASK-ID>.md`; do not fix application source,
   branch, commit, submit, merge, deploy, or change provider state from ordinary
   Bugs chat.

## Ready handoff contract

Use frontmatter Product/BFM can scan only after observable reproduction:

```md
---
type: fb-lane-handoff
task: <TASK-ID>
lane: fb-bugs
status: ready
---
```

If the behavior cannot be reproduced observably, use `status: blocked` and list
the missing environment, access, input, or evidence. Never report ready merely
because severity may be high. Include reproduction steps and evidence, expected
versus actual behavior, severity with rationale, affected users and reach,
frequency, regression evidence or `not established`, suspected area clearly
labeled as a hypothesis, fix acceptance criteria, risks, and next owner.

Set `status: ready` only when the handoff contains an observable reproduction,
severity, affected users, and regression or verification evidence. Otherwise
set `status: blocked` and name the missing evidence.

For non-trivial work include:

```md
## Goal Alignment Session

Product Goal: <approved Product/workstream goal>
Workstream Goal: <observable defect and user impact>
Lane OKR Fit: aligned | suggest approach change | blocked by OKR ambiguity
User Approval Needed: yes | no
Mini-loop Evidence: <observable reproduction and regression evidence>
Evidence Against Product OKR: <impact or regression evidence> | None identified
```

Before closeout, rerun the reproduction or state why fresh evidence is blocked.
Product/BFM owns prioritization, fix execution, verification, and release gates.

When this task is reopened, read the current workstream card and any linked
`## Product/BFM Result` before starting a new mini-loop. A passive result notice
does not start work or invoke `$bfm`; it only reports what Product/BFM decided
or delivered from this workstream's earlier handoff.

Use the [canonical beginner pause card](../../docs/fb/guardrails.md) for stops.

Keep a permanent regression check for each confirmed bug. During integrated QA run affected cases across equivalent flows. Before Ready to ship or release, verify the full register against the exact candidate. See [permanent regression checks](../../docs/fb/evidence.md#permanent-regression-checks).
