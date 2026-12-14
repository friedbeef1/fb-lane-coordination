# Durable records and efficient evidence

Use this page for record ownership, proportional checks, verification reuse,
compact closeout, and local efficiency measurement. The rule is simple:
**each important fact has one authoritative home; every other surface links to
it.** A short linked summary is allowed. A competing copy is not.

## Authoritative homes

For a known task, use the local `fb_project_context` operation described in
[graph.md](graph.md) to locate relevant authoritative records. Keep the
board/index fallback when a packet is missing or insufficient.

| Surface | Owns | Must not duplicate |
|---|---|---|
| Project board | Active status, owner, scope, gate, blockers, and links | Full decisions, test logs, implementation narration |
| Handoff index | Routing to active or relevant detail | Scope, evidence, or repeated status prose |
| Task handoff | Approved decisions, assumptions, scope, dependencies, acceptance, and supersession | Repeated board state or raw test output |
| Workstream card | Current lane task IDs, blockers, next action, and links | Full plans, copied decisions, copied checks |
| QA artifact | Command, candidate, worktree, environment, timestamps, exit status, counts, and bounded redacted output | Product decisions or board status |
| Git | Source and commit history | Coordination interpretation |

Read only what the current task needs. Follow the
[canonical known-task orientation](graph.md#canonical-known-task-orientation).
The compact packet contains active work and locks, not completed history or
detailed task blocks. Open the full board only when the packet is missing,
truncated, contradictory, or insufficient. Open
historical records through links when the current task depends on them. A
replacement decision records
`Supersedes: [previous decision](<path-or-url>)`.

When the board exceeds 64 KiB, successful completed-task closeout
mechanically retains the three most recent terminal rows and moves older
terminal rows and matching detail blocks to monthly files under
`docs/board/archive/`. Active, blocked, ready, and Staging QA rows are never
archived. Archive files remain durable history; this changes the default read
path, not the source of truth. Each file write is atomic, and the two-file
archive transition is safe to retry after interruption.

## Record a side-chat handoff

When a side chat or supplied external handoff changes a decision, scope, evidence, status or next action, the originating workstream's authorized writer records it at intake. If the side chat cannot write project records, it sends the outcome and its source reference to its exact parent. A side chat with explicit project-record write authority can complete the same steps directly; otherwise the receiving parent performs the edits. The lane maintains these links without asking the user for a separate indexing instruction. This applies to all six workstreams and Product/BFM, including waiting, deferred and closed work. A quick clarification with no change needs no record.

1. Locate the parent job in the canonical project. Look up the source reference and outcome in the index and linked handoffs. Update the existing amendment for a redelivery or correction. Link other sources for the same outcome to that entry. Use the existing task for related work; create a linked task only for genuinely distinct scope.
2. In the handoff, record a dated amendment with a descriptive title, source reference (chat/message ID, artifact path or URL), parent job, outcome, status, owner and next action. Include the specific unblock or revisit condition for waiting or deferred work, or the evidence for closure. Use a short locator and summary; keep private content at its source.
3. In `docs/handoffs/index.md`, add or update the source reference, parent job ID and link to that amendment. In `PROJECT_BOARD.md` and the originating workstream card, update the existing job's route where needed. Follow project formatting and retain unrelated rows, locks and history. A passive arrival grants no execution authority.
4. Reopen the written files and read back the source, parent and disposition through the index link. Verify the board and card reach the same handoff. Report the verified project link. If the parent cannot be reached, a write fails or the links cannot be verified, report **Pending routing**, identify the missing step and the responsible lane, and retain the source for recovery. The agent completes the routing; the user need not supply or maintain an index.

## Return results to the originating stream

Product/BFM records each settled item immediately, including a completed part of a blocked parent. An unrelated job need not finish first. Trace original handoffs, amendments and duplicate sources. A scan alone does not involve a lane.

1. Write the Product/BFM Result in the existing handoff. Add a dated summary and link at the top of each originating workstream card outside generated blocks, preserving front matter, headings and other entries. Verify the links. Distinguish a private check, a live delivery and a public release.
2. Choose truthful wording from the evidence. For execution, lead with **BFM ran · DD Mon YYYY · feature**. State what passed or failed, build or environment, evidence and remaining step with owner. For earlier work use **Already covered by BFM on [date]** with the original evidence. Do not repeat the job. For review only, deferred work, a duplicate or a stop before execution, state the disposition explicitly and never label a preview, assignment or intake as a run.
3. Group all results for a workstream into one passive note. Where authorized, use only its exact-project binding and original chat. Respect parent-only routing for side chats. A Product-only result may use the current reply. If messaging is available, read back the dated note and evidence link in the exact chat before marking it delivered. A card write or queued message alone proves no chat delivery.
4. Keep per-destination receipts with the result. If task messaging is unavailable or uncertain, persist the durable result and card, give a paste-ready note, and record **Return delivery: pending** with reason and owner. Never claim delivered on failure. Check the chat before recovery. Do not resend an unchanged result. Repair a missing receipt without reopening execution or waiting for an acknowledgment.
5. When a stream reopens, surface its latest relevant outcome before proposing another run. A passive result does not start work or invoke `$bfm`. Keep the existing chats and handoff history.

## Managed workstream projections

Each workstream card has an explicit managed-summary block derived from current
board lifecycle truth. It shows **Current**, **Next**, **Blocked**, **Recently
delivered**, and **Historical lookup**. All nonterminal rows for that lane stay
visible: Ready is Product intake, while Inbox, In Progress, Staging QA, unknown
active states, and Blocked rows remain eligible rather than being hidden to
reduce a metric. Recently delivered is capped at the three most recent terminal
rows; cards link to the handoff index and board archives for on-demand history.

FB refreshes only that managed block after claim, submission, terminal closeout,
and bootstrap migration. It preserves every project-owned byte outside the
markers. Read-only status and context calls never rewrite cards, boards, or
historical records.

After Product/BFM dispositions or acts on a workstream handoff, it first writes
the canonical `## Product/BFM Result` in that handoff and refreshes this managed
card. It then returns one grouped passive summary to the exact receipt-bound
workstream task. The handoff and card remain authoritative if task messaging is
unavailable; delivery stays explicitly pending rather than being inferred.

After the Build Brief and slice ownership freeze, Product/BFM also leaves one
passive kickoff in every materially involved exact workstream task. Kickoff and
result notices link to repository records; they do not become another source of
truth. Per BFM run, the durable receipt allows at most one kickoff and one
terminal/result notice per involved workstream, unless a material status change
requires the user's attention.

## Why compact context does not hide important work

The active packet is a navigation layer, not a replacement for project truth.
FB minimizes missed work through conservative mechanical rules:

| Safeguard | Effect |
|---|---|
| Archive only explicit terminal statuses | `In Progress`, `Ready`, `Blocked`, `Inbox`, `Staging QA`, and unknown statuses remain in active context. |
| Retain active scope, ownership, locks, and links | An agent can see what is happening, who owns it, which files are protected, and where authoritative detail lives. |
| Prioritize critical states | In-progress, blocked, and ready work is included before lower-priority active rows. |
| Keep the full board authoritative | Open it when the packet is missing, contradictory, truncated, or insufficient for the current decision. |
| Scan handoffs through their own index and statuses | `$bfm` does not depend on the compact board packet alone when discovering actionable work. |
| Preserve archives as Markdown | Compaction moves terminal history; it never deletes it. |
| Retain three recent terminal rows | Agents keep a small amount of immediate completion context without loading the entire history. |
| Report packet overflow | If the 16,000-character bound omits lower-priority active rows, the packet says so instead of pretending it is complete. |
| Use retry-safe writes | An interrupted archive transition can be rerun without duplicating records or losing the authoritative board. |
| Keep focused regression evidence | CLI and MCP context, active-state retention, overflow, threshold behavior, archival, and retry behavior remain mechanically tested. |

If completed work becomes relevant again, Product/BFM reactivates it or links
it from a current handoff. Do not keep every historical row in every agent
prompt merely because it could conceivably matter later.

For known-task questions, the graph-directed packet contains at most eight
unique authoritative sources. Open only relevant citations. If the packet is
missing, stale, unhealthy, truncated, incomplete, or contradictory, follow
the canonical fallback and report it. Derived navigation never replaces
authoritative records.

## Historical compatibility

FB's record requirements apply prospectively. A task created before a field or
contract existed remains an honest historical record; FB must never invent
retrospective decisions, approvals, OKRs, evidence, or verification merely to
make old material resemble a current record.

Historical gaps may be reported as notices so Product understands the evidence
boundary. They should block current delivery only when the present task depends
on the missing fact and cannot establish it from authoritative evidence. They
must not silently become current decisions or automatically make every future
release fail.

The older records remain searchable on demand through board archives, the
handoff index, exact handoffs, QA artifacts, changelog entries, and Git history.
If an old task becomes active again, Product creates or updates a current record
with evidence-led decisions and links back to the historical source. That is a
new accountable decision—not a retrofit of the past.

New records opt in with `record_model: normalized-v1`. Doctor checks their
identity, approval state, board/handoff status consistency, completion links,
supersession links, and compact-card boundaries. Historical records remain
valid without retrofit. These checks enforce structure and consistency; Product
still judges meaning, risk, and evidence sufficiency.

For every non-quick normalized handoff, use the canonical template. The focused
records check rejects the record immediately unless the handoff contains its
complete Goal Alignment Session and the matching board task contains a complete,
explicitly approved Goal Alignment Session. Never postpone this repair to the
release validator, and never invent approval to make the check pass.

## Risk-triggered workstream review

A bounded correction may stay on the light path only when it records:

```text
Other lanes: no impact detected — <concrete reason>
```

Product expands review when files overlap another lane's declared surface,
handoffs conflict, or dependencies or acceptance criteria cross workstreams.
Use a full multi-workstream audit for new features, multi-platform work,
privacy, authentication, payments, secrets, provider state, migrations,
destructive data, release work, contradictory handoffs, unclear scope, or an
unresolved Product decision. The user describes the outcome; FB selects the
necessary review level internally.

## Verification reuse

Reusable evidence stores one deterministic fingerprint containing:

- tested commit and relevant source paths;
- dependency lockfile contents or hashes;
- build configuration;
- runtime and toolchain versions;
- target platform and device requirement;
- base commit affecting the tested surface;
- verification command and relevant environment.

Any relevant mismatch marks the evidence stale. Documentation-only
coordination changes run focused Markdown, link, parity, and diff checks; they
do not rerun unrelated application builds or runtime suites.

## Event-driven health checks

Run doctor or the applicable health/status check at a meaningful transition:
session or claim start; branch/worktree change; integration; dependency or
configuration change; interruption recovery; before merge, staging, release,
or closeout; or when a command exposes a workspace anomaly. Do not rerun it
only because an unrelated document changed.

## Compact closeout

Full BFM closeout uses exactly this base shape:

```text
Status:
Delivered:
Commit/worktree:
Checks:
Evidence:
Remaining gates:
Next owner:
Release boundary:
```

Normal Codex work uses:

```text
Outcome:
Check:
Commit/worktree:
Next action:
```

Add narrative only for a failure, changed decision, scope exception, recovery,
or reusable lesson. Keep complete test output in the QA artifact. Chat receives
the compact result and direct evidence link. Failure updates include only the
relevant failing excerpt and recovery state.

For a workstream-originated handoff, the result block and grouped passive return
defined in [workflow.md](workflow.md) are part of closeout. They report the
existing result; they do not create another execution or review cycle.

When an exact task binding or task tool is unavailable, the repository closeout
still records the intended destination, paste-ready notice, and delivery state.
Use `watch` when only sidebar visibility is missing; use `blocked` when the same
identity gap also prevents safe execution or closeout.

QA output is bounded and redacted. Secrets, tokens, environment values,
unredacted private data, transcripts, and hidden reasoning are forbidden.

## Measure before claiming savings

For the next 10–20 substantial tasks, record coordination-token share and total
tokens when authoritative provider usage exists; otherwise record
`unavailable`. Also record tool calls, repeated checks, repair loops, user
interventions, stale-evidence invalidations, consistency findings, escaped-risk
or late-dependency incidents, and time to a verified candidate.

The working hypotheses are 30–60% lower coordination/documentation tokens and
10–25% lower total tokens on substantial multi-workstream work. They are
targets to test, not claims to publish. Ordinary Codex remains appropriate for
simple isolated work. Do not publish a universal savings percentage without a
pre-registered experiment that directly supports it.
