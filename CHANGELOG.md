# Changelog

## 0.11.6-beta — 2026-12-28

Build: `0.11.6-beta+codex.20261228123158`. [Release evidence](docs/qa/TASK-FB-REGRESSION.md#live-release-verification).

**What changed:** Product now keeps regression cases across runs. A local checker verifies register coverage and candidate evidence.

**Why it matters:** A fix remains testable when related screens or platforms change.

**Compatibility:** Existing projects can adopt the register on the next authorised run. No extra service or release authority.

**Installation or upgrade:** Follow [GitHub installation](docs/setup.md#keep-flow-builder-in-sync-with-github).

## 0.11.5-beta — 2026-12-14

Build: `0.11.5-beta+codex.20261214120520`. [PR #81](https://github.com/friedbeef1/fb-lane-coordination/pull/81) · [Verified upgrades and installation](docs/qa/TASK-FB-UNIFIED.md#live-release-verification).

**What changed:** GitHub main is the single release source. This combines Product-first intake with the delivery coordinator, checkout recovery, complete handoff previews, one integrated verification pass and verified results in originating streams.

**Why it matters:** Public and maintainer installations can now use the same reviewed files. A read-only check catches stale or locally changed installations even when version labels match.

**Compatibility:** Upgrade from public 0.10.6 or local 0.11.4. Existing projects and chat bindings stay in place. Only explicit `$bfm` starts implementation and **Push Live** remains separate.

**Installation or upgrade:** Follow [GitHub installation and verification](docs/setup.md#keep-flow-builder-in-sync-with-github), then open a new Codex task.

## 0.10.6-beta — 2026-12-14

Build: `0.10.6-beta+codex.20261214023903`. [Published through PR #79](https://github.com/friedbeef1/fb-lane-coordination/pull/79) · [Verified upgrade](docs/qa/TASK-FB-PRODUCT-ENTRY.md#live-release-verification).

**What changed:** Describe your goal once in Product/BFM. Product routes questions to the relevant workstreams and sequences the work.

**Why it matters:** You can discuss pricing, design and implementation together without forwarding the same request between chats.

**Compatibility:** Direct specialist conversations remain available. Setup stays idle. Implementation still requires an explicit `$bfm` in Product and release requires **Push Live**.

**Installation or upgrade:** Follow the [GitHub setup guide](docs/setup.md#install-or-update-from-github). Open a fresh Codex task to load updated plugin skills. Keep existing project chats and history.

## 0.10.5-beta — 2026-10-09

Build: `0.10.5-beta+codex.20261009115545`.

**What changed:** Flow Builder shows the prioritized plan and continues routine
work after an explicit BFM invocation. Full BFM can make up to five distinct,
evidence-backed recovery attempts per issue. The plugin uses local commands
without registering an MCP server, and keeps passive handoff acknowledgments
separate from BFM execution.

**Why it matters:** Product managers can explore deeply in existing workstream
chats and start an explained delivery cycle without repeatedly saying proceed.
Failures retain one cumulative recovery history and a clear stopping point.

**Compatibility:** Existing chats, task IDs, project work, handoffs and local
commands remain compatible. Full Access does not replace scope, privacy,
spending or release authority. Existing safety and Push Live gates remain.

**Installation or upgrade:** Update the `fb-lane` marketplace and install
`fb-lane-coordination@fb-lane` through Codex. Updated skills load in fresh task
context; existing chat history is retained. Official portal publication depends
on review approval. No consumer app deployment is included.

## Unreleased — Product priorities and delivery implications

**What changed:** Product/BFM guidance now explains recommended next work,
prerequisites, blockers, deferrals and the impact of user-forced priorities.
Authorized handoff notifications can receive a brief acknowledgment without
starting intake or implementation. Public documentation leads with the human
PM's coordination questions and includes a replacement explainer script.
The without/with FB explanation maps concrete pain points—unclear decisions,
cross-chat blockers, displaced priorities and missing delivery outcomes—to
their corresponding FB responses while preserving deep ongoing discussion.

**Why it matters:** The queue distinguishes business importance from what is
actually ready, and makes displaced work and uncertain impacts visible.

**Compatibility:** Existing workstreams, handoffs, scheduler and safety gates
remain. No automatic model switching, new priority engine or task creation.
This candidate supersedes the unshipped no-message rule below; it does not
claim that a message consumes zero tokens or never wakes a recipient turn.

**Installation or upgrade:** Not published or installed. Continue using the
current published build until a separately verified release is authorized.

## 0.10.3-beta — 2026-09-28

Build: `0.10.3-beta+codex.20260928093237`.

**What changed:** Ready workstream handoffs now enter the Product/BFM queue
without sending a follow-up prompt. Where Codex supports it and the exact
project task is verified, FB may mark Product/BFM unread as a passive cue.

**Why it matters:** A handoff no longer starts an unexpected Product/BFM run.
James decides when to reconcile and prioritize the queue by invoking `$bfm`.

**Compatibility:** Existing handoffs and sidebar tasks remain in place. If a
passive cue is unavailable, the indexed handoff remains discoverable and FB
reports it as saved-only. The approval and **Push Live** gates are unchanged.

**Installation or upgrade:** After publication, refresh the `fb-lane`
marketplace and install `fb-lane-coordination@fb-lane`. Existing chats should
read their updated project workflow when resumed; a new Codex task is needed
to load the refreshed plugin skill definitions.

## 0.10.2-beta — 2026-09-25

Build: `0.10.2-beta+codex.20260925083556`.

**What changed:** Product/BFM shows the complete proposed work queue before
execution. You can change its order, add or remove work, or defer an item before
saying okay. Planning can inspect pending handoffs without granting execution
authority. Receipt refresh ignores untouched historical worktree snapshots.

**Why it matters:** You can see what will happen next and change priorities
without starting work accidentally. Old worktree history remains accessible
without being mistaken for newly conflicting recommendations.

**Compatibility:** Existing tasks, workstreams, handoffs and active project
changes remain intact. Incomplete intake still blocks; approval applies only
to the displayed scope. Sensitive-operation gates and **Push Live** are unchanged.

**Installation or upgrade:** After publication, update the `fb-lane` marketplace
and `fb-lane-coordination@fb-lane`. Apply the managed project upgrade in existing
Product/BFM tasks; do not recreate evidence workstreams. Existing tasks must read
the updated project guidance; a refreshed plugin context is needed to load new
plugin instructions. Local candidate adoption is not public publication.

## 0.10.1-beta — 2026-09-23

Build: `0.10.1-beta+codex.20260923044148`.

**What changed:** Bounded corrections distinguish real sensitive operations
from harmless filenames and explicitly excluded work. Documentation checks
follow affected files and records; Quick verification stays tied to its own
approved candidate. FB uses compact context first and distinguishes saved
handoffs from messages actually delivered to Product.

**Why it matters:** Unrelated history, another task's files, or wording such as
“no deployment” should not turn a small correction into a larger process.
Candidate preservation and honest evidence labels keep results recoverable and
prevent synthetic tests from being presented as measured product benefits.

**Compatibility:** Existing workstreams, handoffs and legacy Quick Records
remain supported. Sensitive operations, changed scope, unexplained overlap,
exact task identity and **Push Live** retain their existing gates.

**Installation or upgrade:** After publication, refresh the `fb-lane`
marketplace and install `fb-lane-coordination@fb-lane` through Codex. Existing
workstreams and project work are preserved. A fresh Product/BFM task loads the
updated plugin; project-local runtime copies need a scoped managed upgrade.

## Unreleased

## 0.10.0-beta — 2026-08-27

Build: `0.10.0-beta+codex.20260827100222`

**What changed:** FB now defines graph nodes, edges, aliases, directionality,
entity-specific states, terminal states, and allowed transitions in one
versioned machine-readable contract. Existing v1 graph records remain readable;
contract-backed new writes use canonical schema-v2 names. Exact-project setup
also reuses legacy pinned tasks whose native project ID is absent only when the
saved project, canonical root, complete local inventory, stable IDs, titles,
pins, and read-thread evidence all agree.

**Why it matters:** Product/BFM can reason about graph state and invalid changes
through one deterministic contract instead of several drifting vocabularies.
Older FB projects can retain their existing sidebar tasks rather than replacing
them simply because legacy Codex metadata is incomplete.

**Compatibility:** Existing v1 graph artifacts and historical `FB-LANE` task
titles remain readable and migrate through their proven stable IDs. Conflicting
project IDs, roots, titles, details, missing candidates, and duplicates still
fail closed. Graph edges and transitions cannot grant approval, verification,
release, or **Push Live** authority. Loop-run entities and orchestration
decomposition remain deferred.

**Installation or upgrade:** After **Push Live**, upgrade the configured
`fb-lane` marketplace, reinstall `fb-lane-coordination@fb-lane`, and open a
fresh Codex task. Existing seven-task project topology is reused.

## 0.9.4-beta — 2026-08-21

Build: `0.9.4-beta+codex.20260821034517`

**What changed:** After the Build Brief and slice ownership freeze, Product/BFM
now leaves one passive kickoff in every materially involved exact workstream
task, then returns the final disposition or delivery result after acting on its
handoff. The durable handoff records the outcome, delivered work, evidence,
remaining gate, final status, and delivery receipt; the workstream card
refreshes; and each affected sidebar task receives at most one kickoff and one
grouped terminal summary per BFM cycle.

**Why it matters:** Reopening User, Business, Design, Tech, Discovery, or Bugs
now shows what Product/BFM ultimately did with that workstream's input. Lanes no
longer need to rediscover the result from Product history, and passive result
notices cannot accidentally restart work.

**Compatibility:** Existing handoffs and workstream tasks remain valid. Result
delivery uses exact receipt-bound task IDs, skips unchanged fingerprints, and
fails honestly to `Return delivery: pending` when Codex task messaging is
unavailable. No new command, workstream, or release authority is introduced.

**Installation or upgrade:** After **Push Live**, upgrade the configured
`fb-lane` marketplace, reinstall `fb-lane-coordination@fb-lane`, and open a
fresh Codex task. Existing project workstreams are reused.

## 0.9.3-beta — 2026-08-20

Build: `0.9.3-beta+codex.20260820032957`

**What changed:** FB now reconciles preserved quarantined checkouts without
reading dataless source files, supports an explicitly approved replacement of
one receipt-bound sidebar task, and treats linked worktrees as Git snapshots.
BFM audits handoffs authored in branch-unique commits or present as dirty,
staged, or untracked work instead of treating every untouched historical copy
as a competing decision.

**Why it matters:** Existing projects can upgrade without rebuilding their six
workstream tasks. Product/BFM can be refreshed safely, preserved former roots
remain auditable, and long-running worktrees no longer create false conflicts
merely because canonical coordination records advanced.

**Compatibility:** Canonical handoffs, configured former roots, quarantined
manifest evidence, true branch-authored changes, and uncertain Git provenance
retain their fail-closed protections. Existing User, Business, Design, Tech,
Discovery, and Bugs tasks remain reusable; only a deliberately replaced task
may be rebound through an exact approval-bound receipt.

**Installation or upgrade:** Upgrade the configured `fb-lane` marketplace,
reinstall `fb-lane-coordination@fb-lane`, and open a fresh Codex task before
plugin-dependent project reconciliation. Existing projects do not recreate
their six workstreams; refresh Product/BFM only when a fresh runtime is needed.

**Release evidence:** [PR #68](https://github.com/friedbeef1/fb-lane-coordination/pull/68)
merged as `9fff83f`. The Git-backed marketplace and public `main` resolve to the
same commit. Exact build `0.9.3-beta+codex.20260820032957` is installed and
enabled with 92/92 file parity and all 14 bundled MCP tools resolving.

### TASK-089 — Linked-worktree evidence precision

The linked-worktree delta filter is the final slice of this release and carries
the combined TASK-087, TASK-088, and TASK-089 release evidence.

## 0.9.2-beta — 2026-08-18

Build: `0.9.2-beta+codex.20260818123922`

### TASK-088 — Exact approved onboarding receipt rebind

**What changed:** Strict setup reconciliation now accepts one explicitly
approved `receiptRebindings` entry when a canonical sidebar task was replaced
by a fresh exact pinned task. The packet must match the prior receipt-bound ID,
the exact replacement ID and role, and a durable approval reference. Every
other binding remains unchanged.

**Why it matters:** A required fresh-task reload can replace Product/BFM
without forcing a hand-edited receipt or weakening duplicate and exact-project
checks.

**Compatibility:** Ordinary missing, ambiguous, unpinned, wrong-role, or
unapproved task identities still fail closed. Receipt repair does not create,
rename, pin, archive, start, or approve a task. This is a local candidate only;
no merge, push, publication, or release is authorized.

## 0.9.1-beta — 2026-08-18

Build: `0.9.1-beta+codex.20260818014014`

### TASK-087 — Dataless quarantined-root BFM intake repair

**What changed:** BFM handoff audit and intake freeze now reconcile a registered
quarantined checkout from its exact migration-manifest handoff snapshots and
existing source-bound routing receipts instead of opening dataless source
files. Live canonical content remains hash-verified. Exact dispositioned
migration evidence is accepted for historical content differences, and
canonical-identical linked copies no longer invalidate an exact receipt for a
content-different source.

**Why it matters:** A quarantined iCloud checkout can remain preserved and
audited without causing intake to hang, while missing receipts, changed
canonical content, malformed snapshots, and unrecorded source drift continue
to fail closed.

**Compatibility:** The supported `migration refresh-routing` path, exact
source-root/hash reconciliation, complete six-workstream intake, and **Push
Live** boundary are unchanged. This is a local repair candidate only; no merge,
push, public marketplace publication, or release is authorized.

**Reporting:** Routine recovery now exposes only **Ready**, **Safely paused**,
or **Need your decision**. Fixture proof is explicitly candidate-only; Ready
requires the exact real project snapshot to pass the same final command with no
later invalidating mutation. Technical details remain in diagnostics and QA.

**Installation or upgrade:** Generate the package, install the exact local
candidate through the configured marketplace snapshot, and open a fresh Codex
task before plugin-dependent consumer mutation.

## 0.9.0-beta — 2026-08-18

Build: `0.9.0-beta+codex.20260817211319`

Released from [PR #67](https://github.com/friedbeef1/fb-lane-coordination/pull/67)
at merge `823e51b`. The Git-backed `fb-lane` marketplace and installed cache
were verified against the exact merged package: 90/90 files match and the
bundled MCP exposes all 14 expected tools.

### TASK-086 — Graph Blueprint workflow

**What changed:** FB now presents one simple delivery sequence: define the goal,
split it into only relevant workstream questions, verify and merge their
findings, implement bounded slices, verify the integrated candidate once, and
return one clear result. Workstreams share the plain-language **Send this to
Product.** action. The operating manual distinguishes the evidence graph from
the execution graph and limits full sidebar identity reconciliation to setup,
upgrade, root-change, or detected-drift events.

**Why it matters:** Everyday use now matches a familiar fan-out, verify, and
merge graph without exposing boards, receipts, hashes, or internal route names
as extra user steps. The durable records and fail-closed safety controls remain
available when they are needed.

**Compatibility:** Six workstreams, Product/BFM authority, `$bfm`, existing
records, worktrees, verification gates, and **Push Live** are unchanged. All six
workstreams remain available, but unrelated workstreams stay idle.

**Installation or upgrade:** Upgrade the configured `fb-lane` marketplace,
reinstall `fb-lane-coordination@fb-lane`, then start a new Codex task to load
the refreshed guidance and runtime.

### TASK-085 — Complete repository-aware BFM intake

**What changed:** Canonical BFM handoff selection now uses the same ready-like
status contract as the false-negative audit and keeps User as its own evidence
workstream. BFM onboarding validates the strict receipt against the
repository-configured title prefix. A transactional `migration refresh-routing`
path can refresh existing source-bound routing hashes after coherent board,
index, or card changes without accepting handoff-content or source-root drift.
Migration inventory now preserves identity-matched routing receipts by default;
if an earlier supported migration erased them, refresh can rebuild only from
exact, dispositioned migration hashes that still match every current source.
Historical records receive content-only receipts instead of invented current
routing. An approved post-migration revision can be reconciled only by an exact
current canonical/source hash-and-root packet tied to one unambiguous prior
disposition.
Exact index task IDs may be wrapped in a Markdown code span, and erased-receipt
rebuild recognizes additional linked copies whose current content hash exactly
matches canonical content. Every content-different source still requires exact
dispositioned migration evidence.

**Why it matters:** Product/BFM can preserve approved User work and verified
release candidates in one complete intake, recognize configured titles such as
`Unmirror · User`, and update routing records through a supported fail-closed
path instead of editing clone-local receipts by hand.

**Compatibility:** Existing exact `ready` and blocked records, dispositions,
task identities, release authority, and provider boundaries remain unchanged.
Routing refresh requires a managed canonical checkout and either an existing
dispositioned receipt or exact matching dispositioned migration evidence;
changed handoff content or source roots require an exact current reconciliation
packet, while incomplete Ready-like routing, ambiguous or absent prior
disposition, a content-different unreceipted source, a mismatched packet, or
unresolved migration drift still blocks the operation.

**Installation or upgrade:** Candidate only. A bounded local reinstall and
fresh-task reload were explicitly approved for consumer repair on 2026-08-17;
versioning, merge, push, marketplace publication, and release remain behind the
exact current-conversation **Push Live** gate.

## 0.8.2-beta — 2026-08-15

Build: `0.8.2-beta+codex.20260815070021`

### TASK-084 — Graph fallback precision and sensitive-output hardening

**What changed:** Normalized graph fallbacks now identify their exact cause
with stable reason codes. Active-context insufficiency includes only bounded,
content-free connectivity diagnostics. Sensitive-output matching continues to
fail closed for credential-shaped assignments and bearer authorization values,
while harmless policy prose about explicitly blank provider tokens remains
readable.

**Why it matters:** Callers can distinguish an unhealthy graph from a missing
task or an under-connected active subgraph, take the correct authoritative
fallback route, and improve record connectivity without exposing graph content
or weakening credential protection.

**Compatibility:** Existing routes, human-readable reasons, Markdown/Git
authority, and release gates remain unchanged. No consumer record is rewritten
automatically.

**Installation or upgrade:** After explicit **Push Live**, upgrade the
configured `fb-lane` marketplace, reinstall
`fb-lane-coordination@fb-lane`, verify exact installed artifact parity, and
open a new Codex task before using the replaced runtime.

**Release evidence and boundary:** James explicitly supplied **Push Live** on
2026-08-15. Source candidate `11d8ed2` merged as `94829f6`; published main
reached `73a29fd`; the configured local marketplace was reconciled to the clean
canonical repository; and exact build
`0.8.2-beta+codex.20260815070021` installed enabled with 91/91 artifact parity,
runtime syntax, graph export, manifests, and a working 14-tool bundled MCP
route. No consumer deployment was included.

## 0.8.1-beta — 2026-08-10

Build: `0.8.1-beta+codex.20260810055302`

### TASK-083 — Project-qualified sidebar task titles

**What changed:** Optional repository-local `taskTitlePrefix` now derives all
seven visible FB task titles while preserving exact-project identity, stable IDs,
pins, complete-inventory proof, and receipts. Supported generic bindings rename
in place; duplicate, stale, relabeled, role-swapped, prefix-drift receipt, or
unrecognized project-qualified task evidence fails closed without creates or
automatic adoption.

**Why it matters:** Repositories can make their sidebar tasks unmistakable
without allowing a title change to replace identity or create duplicate tasks.

**Compatibility:** Default `FB · …` titles and existing generic aliases remain
compatible. Generic-to-configured migrations retain the same bound IDs; a
configured-prefix-to-configured-prefix drift requires explicit identity repair.

**Installation or upgrade:** After explicit **Push Live**, refresh the configured
`fb-lane` marketplace, reinstall `fb-lane-coordination@fb-lane`, and open a new
Codex task before running `$fb-setup` or a repair.

**Changelog approval:** Approved through Product/BFM standing delegation for
candidate-faithful TASK-083 wording.

**Release evidence and boundary:** Focused onboarding, native-setup, shortcut,
syntax, package-parity, targeted-preflight, Doctor, and release-checkpoint
evidence is recorded in [TASK-083 QA](docs/qa/TASK-083.md). After explicit
**Push Live**, PR #66 merged as `d310548`; the configured local marketplace was
advanced to that exact merge, and build
`0.8.1-beta+codex.20260810055302` was installed, enabled, and verified at
89/89 artifact parity with a working bundled MCP route. No consumer project or
MÉJA deployment was part of this release.

## 0.8.0-beta — 2026-08-10

Build: `0.8.0-beta+codex.20260810034353`

### TASK-082 — Release hardening and exact installation proof

**What changed:** FB now has one model-invoked `fb-release` skill for explicit
**Push Live** in Product/BFM. Before broad release validation, a
targeted release preflight checks the selected task's complete board, handoff,
Build Brief, Task
Receipt, QA, changelog, status, links, candidate range, and clean Git state in
one pass—even when a malformed current handoff omitted its normalized-record
marker. Release execution identifies whether the configured marketplace is
local or Git before refresh, verifies the exact installed runtime rather than
running root-only source-layout tests in cache, reconciles durable live state,
and requires a new Codex task after replacement. Archive fixtures now inherit
their dependencies from the canonical package manifest.

**Why it matters:** Incomplete release evidence fails before expensive broad
suites, repeated missing fields can be repaired together, local and Git
marketplaces use the correct path, and a matching version label can no longer
stand in for proof of the installed skills, runtime, manifest, and MCP server.

**Compatibility:** `$fb-setup`, `$bfm`, **Push Live**, the six workstreams,
Product/BFM, board and handoff formats, plugin IDs, MCP paths, existing projects,
and historical records remain compatible. New normalized handoffs declare
`record_model: normalized-v1`; historical records are not retrofitted. The new
skill adds no CLI command or additional phrase for users to remember.

**Installation or upgrade:** After explicit **Push Live**, refresh the configured
`fb-lane` marketplace through its proven local or Git route, reinstall
`fb-lane-coordination@fb-lane`, verify the exact build, and open a new Codex
task so the refreshed skill and MCP bundle loads.

**Changelog approval:** Approved through Product/BFM standing delegation for
candidate-faithful wording; reference TASK-082.

**Release evidence:** Focused preflight, archive dependency, skill behavior,
metadata, package-parity, syntax, link, Doctor, whitespace, candidate-review,
and final release-checkpoint evidence is recorded in
[TASK-082 QA](docs/qa/TASK-082.md). After explicit **Push Live**, PR #65 merged
as `742de6e`; the configured local marketplace was refreshed and exact build
`0.8.0-beta+codex.20260810034353` was installed and enabled.

## 0.7.1-beta — 2026-08-09

Build: `0.7.1-beta+codex.20260809105651`

**What changed:** `$fb-setup` no longer stops merely because Codex returns its
fixed 50-item global non-pinned task list. On a local host, FB can enumerate
active task IDs through read-only exact-root local state, then
join them to the saved native project, current task detail, and complete pinned
task evidence. Helper, guardian, and spawned-subagent rows are excluded. Unknown
sources, missing or contradictory evidence, and transcript-like fields still
fail closed before any sidebar mutation.

**Why it matters:** Projects with many Codex tasks can safely complete FB setup
without archiving unrelated history or risking duplicate Product/BFM, User,
Business, Design, Tech, Discovery, or Bugs tasks. The adapter retains only the
identity metadata needed for reconciliation; previews, turns, messages, tool
items, and rollout paths are forbidden.

**Compatibility:** Existing projects, onboarding receipts, task names, seven-role
topology, `$fb-setup`, `$bfm`, plugin IDs, MCP paths, and **Push Live** remain
compatible. Unsupported, remote, unavailable, or unprovable inventories keep
the existing honest manual fallback. The local state database never becomes
project, title, or pin authority by itself.

**Installation or upgrade:** After explicit **Push Live**, upgrade marketplace
`fb-lane`, reinstall `fb-lane-coordination@fb-lane`, and open a new Codex task.
Run `$fb-setup` in each affected project; FB reuses verified tasks and creates
only roles proven missing.

**Changelog approval:** Approved through Product/BFM standing delegation for
candidate-faithful wording; reference TASK-081.

**Release evidence:** The bounded root/package setup contracts, onboarding
runtime, live read-only consumer-project inventory smoke, package parity,
syntax, doctor,
whitespace, and final release checkpoint are recorded in
[TASK-081 QA](docs/qa/TASK-081.md). [PR #64](https://github.com/friedbeef1/fb-lane-coordination/pull/64)
passed GitHub readiness and merged as `3ef65a9`; the exact plugin build was
installed and enabled, and its setup adapter and bundled MCP route were
verified.

## 0.7.0-beta — 2026-08-09

Build: `0.7.0-beta+codex.20260809013127`

**What changed:** `$bfm` now runs an automatic deterministic preflight before
execution. It uses Direct BFM only for one isolated bounded item without graph
signals. Multiple items, dependencies, conflicts, changed decisions, blocked
or stale work, shared locks, applicable lessons, and release relationships use
graph-driven orchestration. The selected route and reasons are visible, and
missing, stale, or corrupt graph data uses the authoritative-record fallback.

**Why it matters:** Users no longer choose an internal execution mode. Small
work stays small, while complex work receives candidate-scoped dependency,
lock, context, learning, invalidation, and verification handling without
rehydrating unrelated completed history.

**Compatibility:** Existing boards, handoffs, workstreams, `$fb-setup`, `$bfm`,
plugin IDs, MCP paths, project-local learning, and **Push Live** remain
compatible. Markdown and Git remain authoritative. Existing projects can
rebuild derived graph state; no graph database or historical retrofit is
required.

**Installation or upgrade:** Upgrade marketplace `fb-lane`, reinstall
`fb-lane-coordination@fb-lane`, and open a new Codex task. Run `$fb-setup` in
consumer repositories to refresh FB-managed guidance without replacing
project-owned records or sidebar tasks.

**Changelog approval:** Approved through Product/BFM standing delegation for
candidate-faithful wording; reference TASK-080.

**Release evidence:** Focused router, graph compiler, scheduling, intake,
documentation, metadata, package-parity, syntax, links, whitespace, doctor,
and one final release checkpoint are recorded in
[TASK-080 QA](docs/qa/TASK-080.md). [PR #63](https://github.com/friedbeef1/fb-lane-coordination/pull/63)
passed GitHub readiness and merged as `c9d5d49`; the exact plugin build was
installed and enabled, and its automatic-router skill and bundled MCP route
were verified.

## 0.6.0-beta — 2026-08-08

Build: `0.6.0-beta+codex.20260808104938`

**What changed:** FB now has project-local continuous learning. Verified
delivery failures or avoidable rework can create one provisional lesson per
failure signature. Later relevant work receives only matching active lessons;
two helpful comparable applications confirm a lesson, one incomplete result may
use the one revision allowance, and failures or safety regressions reject it. New Full BFM
handoffs opt in through `learning_contract: v1` and record either a linked
lesson or a concrete no-learning reason before closeout.

**Why it matters:** Consumer projects can reuse verified lessons without
copying old chats or full project history into every agent. The next related
feature receives better context while unrelated work stays small. Continuous
learning remains bounded by the existing repair budget instead of creating an
endless retry loop.

**Compatibility:** Existing boards, historical handoffs, Quick BFM, Normal
Codex work, `$fb-setup`, `$bfm`, workstreams, plugin IDs, MCP paths, and **Push
Live** remain compatible. Historical handoffs need no retrofit. Automatic
learning treatments cannot edit application source, change product or eval
authority, cross project boundaries, or authorize release.

**Installation or upgrade:** After explicit **Push Live**, upgrade marketplace
`fb-lane`, reinstall `fb-lane-coordination@fb-lane`, and open a new Codex task.
Run `$fb-setup` in each consumer repository to add the learning page and empty
registry without overwriting project-owned lessons.

**Changelog approval:** Approved through Product/BFM standing delegation for
candidate-faithful wording; reference TASK-079.

**Release evidence:** Local focused learning, session, CLI/MCP, documentation,
metadata, package-parity, syntax, links, whitespace, doctor, and final release
checkpoint evidence is recorded in [TASK-079 QA](docs/qa/TASK-079.md). Merge,
marketplace publication, and reinstall remain gated by **Push Live**.

## 0.5.12-beta — 2026-08-08

Build: `0.5.12-beta+codex.20260808093008`

**What changed:** Codex users can now paste one sentence—`Install or update FB
from GitHub and set it up in this project.`—instead of remembering marketplace
commands. Setup guidance now says plainly that FB is safe to run again, reuses
matching project tasks, renames only clear legacy matches, and creates only
missing roles.

**Why it matters:** Fresh installation and existing-project upgrades now start
the same way. Users do not need to understand marketplace state, repeat-safe
setup terminology, or the seven-task reconciliation machinery before using FB.

**Compatibility:** Existing boards, handoffs, worktrees, sidebar tasks,
project-owned instructions, `$fb-setup`, `$bfm`, plugin IDs, and MCP paths remain
compatible. The plugin cannot install itself before it is loaded, so Codex owns
the initial GitHub detection step. A newly installed or refreshed plugin still
requires a new Codex task to load its skills.

**Installation or upgrade:** Paste `Install or update FB from GitHub and set it
up in this project.` while the target project is open. Codex adds or refreshes
the marketplace and installs or upgrades the plugin only when needed. Open a
new Codex task when prompted; setup then continues through `$fb-setup`.

**Changelog approval:** Approved through Product/BFM standing delegation for
candidate-faithful wording; reference TASK-078.

**Release evidence:** Local focused setup, metadata, package-parity, syntax,
link, whitespace, doctor, and release-checkpoint results are recorded in
[TASK-078 QA](docs/qa/TASK-078.md). [PR #61](https://github.com/friedbeef1/fb-lane-coordination/pull/61)
passed GitHub validation, merged as `414b191`, and the exact build was installed
and enabled after explicit **Push Live**.

## 0.5.11-beta — 2026-08-07

Build: `0.5.11-beta+codex.20260807112648`

**What changed:** FB now requires the active canonical checkout before setup or
BFM mutation, renders a complete intake ledger across the six evidence
workstreams plus the separate Product/BFM control centre, and fails closed on
missing, unreadable, drifting, hidden, or contradictory intake. Exact-project
setup reconciles Product/BFM, User, Business, Design, Tech, Discovery, and Bugs
only from a proven-complete inventory. Checkout moves use transactional migration:
every discovered difference is dispositioned, one canonical root is
recorded atomically, former roots are quarantined, and all seven pinned tasks
are rebound before retirement is eligible.

**Why it matters:** Product/BFM can no longer silently execute from the wrong
project, lose a ready handoff behind same-path or routing drift, or call a
partial sidebar rebind complete. The ledger makes `None relevant`, candidate
dispositions, locks, blockers, lifecycle state, and recommended order visible
before execution, while former checkouts remain recoverable as rollback
evidence.

**Compatibility:** `$fb-setup`, `$bfm`, the six evidence workstreams, the
Product/BFM control centre, technical identifiers, existing commands, MCP
routes, onboarding receipts, and repository-owned coordination records remain
compatible. The previously installed
`0.5.9-beta+codex.20260805042523` remains preserved as rollback; the active
installation is now `0.5.11-beta+codex.20260807112648`. Product/BFM standing delegation covers
candidate-faithful changelog wording and one release checkpoint; only **Push
Live** authorizes merge, publication, installation, or deployment.

**Installation or upgrade:** After explicit **Push Live**, upgrade the `fb-lane`
marketplace, reinstall `fb-lane-coordination@fb-lane`, start a new Codex task,
open the exact target project, and invoke `$fb-setup`. Do not retire a former
checkout until migration evidence is fresh and retirement is separately
approved.

**Changelog approval:** Approved — Product/BFM standing delegation; Reference:
TASK-FB-PRODUCT-BFM-RELIABILITY-20260807, local candidate review on 2026-08-07.

**Release evidence:** [PR #60](https://github.com/friedbeef1/fb-lane-coordination/pull/60)
merged as `57d1053`; GitHub validation passed after one whitespace-only repair;
the `fb-lane` marketplace upgraded successfully; and Codex reports
`0.5.11-beta+codex.20260807112648` installed and enabled with all expected
skills and the bundled relative MCP route.

## 0.5.10-beta — 2026-08-06

Build: `0.5.10-beta+codex.20260807084627`

**What changed:** FB now has a first-class `$fb-setup` plugin skill. It delegates
to the existing canonical setup workflow, bootstraps the repository
idempotently, and reconciles the seven Product/BFM and workstream sidebar tasks
without creating a second onboarding system. Active setup documentation now
uses the same exact invocation.

**Why it matters:** Starting FB no longer depends on a natural-language phrase
that can be interpreted inconsistently. `$fb-setup` gives new and returning
users one short, predictable entry point while preserving the full setup,
migration, pinning, idle-task, and honest-fallback safeguards. Product/BFM now
also approves candidate-faithful changelog wording and authorizes one release
checkpoint without repeatedly returning routine internal gates to the user.

**Compatibility:** The long-form
`$fb-lane-coordination:project-coordination-setup` skill and the natural request
`Set up FB in this project.` remain supported fallbacks. Existing projects,
onboarding receipts, seven-task reconciliation, `$bfm`, plugin and MCP
identifiers, and **Push Live** authority remain unchanged. Material product
decisions and sensitive gates still require the user. `/fb-setup` is not a
separate installed command.

**Installation or upgrade:** Upgrade the `fb-lane` marketplace, reinstall
`fb-lane-coordination@fb-lane`, start a new Codex task, open the target project,
and invoke `$fb-setup`.

**Changelog approval:** Approved — Product/BFM standing delegation; Reference:
TASK-076, 2026-08-07. James approved the earlier draft on 2026-08-06 and then
requested this delegated-approval addition before release.

## 0.5.9-beta — 2026-08-05

Build: `0.5.9-beta+codex.20260805042523`

**What changed:** FB now separates the User evidence workstream from the
Product/BFM control centre. Onboarding converges fresh and legacy projects on
seven pinned repository-scoped Codex tasks: Product/BFM, User, Business,
Design, Tech, Discovery, and Bugs. It deterministically reuses or renames
unambiguous legacy tasks, creates only missing tasks, and verifies every pin
before reconciliation. The plugin adds the dedicated User skill and aligns the
public model, setup guidance, templates, prompts, and package contracts.

**Why it matters:** User needs, outcomes, requirements, feedback, and acceptance
criteria now have one clear evidence owner, while Product/BFM has one clear
place to reconcile, prioritize, execute, and verify delivery. Fresh and
existing projects reach the same sidebar model without duplicate tasks, and
pinning never starts work.

**Compatibility:** The `product` runtime key, `fb-product` technical identifier,
legacy `fb-product` handoffs, and schema-v1 onboarding receipts remain
compatible. Product/User maps to User, while a lone legacy Product task maps to
Product/BFM. Existing commands, plugin and MCP identifiers, release authority,
and **Push Live** boundary remain unchanged; the upgrade does not mutate
consumer repositories automatically.

**Installation or upgrade:** Upgrade the `fb-lane` marketplace, reinstall
`fb-lane-coordination@fb-lane`, rerun `Set up FB in this project` to refresh
managed guidance and reconcile the seven repository tasks, then start a new
Codex task so the updated User and Product/BFM roles are loaded.

## 0.5.8-beta — 2026-08-04

Build: `0.5.8-beta+codex.20260804153114`

**What changed:** Graph Engineering is now FB's headline product category. The
README, full graph diagram, public explanation, plugin guidance, marketplace
copy, and metadata now describe FB as an open-source Codex plugin that turns
scattered AI conversations into a living product-delivery graph. Workstream
loops remain the way evidence and decisions move and improve inside that graph.
The public explanation also maps FB to graph-based agent orchestration while
plainly acknowledging that the terminology is not universally settled and can
also refer to graph-database or knowledge-graph engineering. First-run FB setup
now automatically pins all six exact workstream tasks after creation, verifies
their sidebar state, and repairs an unpinned task without duplicating it.

**Why it matters:** Everyday users can understand the whole system as one map:
six workstreams contribute decisions and evidence, `$bfm` reconciles,
prioritizes, and executes the graph, automated verification updates it, and
**Push Live** remains the final release decision.

**Compatibility:** Existing six-workstream projects, handoffs, graph runtime,
commands, plugin and MCP identifiers, worktrees, verification rules, and
**Push Live** authority remain unchanged. This is a positioning, documentation,
and plugin-guidance release; it does not introduce a graph database, knowledge
graph, GraphQL requirement, or new hosted dependency.

**Installation or upgrade:** Upgrade the `fb-lane` marketplace, reinstall
`fb-lane-coordination@fb-lane`, rerun `Set up FB in this project` where managed
guidance needs refreshing, and start a new Codex task so the updated Graph
Engineering guidance is loaded.

**Changelog approval:** Approved by James on 2026-08-05 before the release
checkpoint.

**Publication:** PR #58 merged as `72bfab0`; the marketplace was refreshed and
the exact build above was installed and enabled on 2026-08-05.

## 0.5.7-beta — 2026-08-04

Build: `0.5.7-beta+codex.20260804131420`

**What changed:** FB now separates eval definitions from candidate-specific
evaluation results and presents selected outcomes through a compact table of
result, evidence, authority, and delivery effect. BFM repair guidance now
requires the smallest sufficient and causally relevant correction, an
original-scenario rerun, focused regression proof, material improvement, and a
stop after one no-progress cycle.

**Why it matters:** Users and Product can see what was actually evaluated, what
the evidence says, and how each result affects delivery. Failed checks can no
longer be “repaired” through cosmetic changes that preserve the underlying
failure or waste repeated iterations.

**Compatibility:** Existing eval records, authority levels, six-workstream
projects, commands, plugin and MCP identifiers, worktrees, and **Push Live**
authority remain compatible. This release adds guidance and focused structural
coverage; it does not add an autonomous judge, numeric scoring system, hosted
service, or automatic eval promotion.

**Installation or upgrade:** Upgrade the `fb-lane` marketplace, reinstall
`fb-lane-coordination@fb-lane`, and start a new Codex task so the updated eval
and BFM guidance is loaded.

**Changelog approval:** Approved by James on 2026-08-04 before the release
checkpoint.

## 0.5.6-beta — 2026-08-04

Build: `0.5.6-beta+codex.20260804045203`

**What changed:** FB now keeps routine orientation focused on genuine active
state. Current board packets and workstream cards show current, next, blocked,
and recently delivered work, while older completed records move to durable
monthly archives. Product also treats every `ready` workstream handoff as
queued for intake: only `$bfm` freezes the snapshot, dispositions and
prioritizes every candidate, records the consolidated Build Brief, and starts
execution.

**Why it matters:** Product/BFM can start with materially less repeated history
without losing important context. Completed decisions, verification, and
release evidence remain searchable on demand through the board archive,
handoff index, exact handoff, QA artifact, changelog, and Git history.

**Compatibility:** Existing six-workstream projects, historical handoffs,
boards, archives, commands, plugin and MCP identifiers, worktrees, and **Push
Live** authority remain compatible. Bootstrap reruns update only managed FB
routes and summaries; project-owned instructions remain untouched.

**Installation or upgrade:** Upgrade the `fb-lane` marketplace, reinstall
`fb-lane-coordination@fb-lane`, rerun `Set up FB in this project` where managed
routes need refreshing, and start a new Codex task so the updated skills and
MCP server are loaded.

**Changelog approval:** Approved by James on 2026-08-04 before the release
checkpoint.

## 0.5.5-beta — 2026-08-04

Build: `0.5.5-beta+codex.20260803212323`

**What changed:** FB workstreams can now send explicit, queued planning and
evidence handoffs to another named workstream. The receiving task stays idle
until the user asks it to continue, and `$bfm` ignores these planning artifacts.
Product/BFM also owns one safe, scope-preserving recovery after an automatic
circuit breaker instead of returning a routine correction decision to the user.

**Why it matters:** Useful research can move directly from Discovery to Design,
or between any other pair of workstreams, without making Product a relay or
allowing handoff arrival to trigger unplanned work. Straightforward release
repairs also remain Product/BFM’s responsibility unless they change product
intent, weaken evidence, or cross a safety boundary.

**Compatibility:** Existing Product-ready handoffs, six-workstream projects,
`$bfm`, sidechat parent routing, board ownership, and **Push Live** authority
remain unchanged. Delivery still requires a separate Product-ready handoff.

**Installation or upgrade:** Upgrade the `fb-lane` marketplace, reinstall
`fb-lane-coordination@fb-lane`, and start a new Codex task so the updated
routing guidance is loaded.

**Changelog approval:** Approved by James on 2026-08-04 after the
Product-directed recovery addition. PR #54 merged as `2c3dc4c`; the marketplace
was refreshed and the exact build above was installed and enabled.

## 0.5.4-beta — 2026-08-01

Build: `0.5.4-beta+codex.20260801143809`

**What changed:** FB now defines execution authority by conversation context.
Product/BFM parent tasks can execute approved work; workstream parent tasks
plan and hand off; sidechats remain read-only unless the user explicitly
confirms one named, one-use execution exception.

**Why it matters:** Ordinary words such as `proceed`, `do it`, `merge it`, or
`install it` can no longer be mistaken for sidechat mutation authority. This
keeps execution in the intended Product/BFM task without slowing already
approved parent-thread work.

**Compatibility:** Existing commands, six workstreams, handoffs, projects,
provider gates, file locks, and **Push Live** authority remain unchanged. This
release adds guidance and deterministic structural coverage, not a new runtime
permission subsystem.

**Installation or upgrade:** Upgrade the `fb-lane` marketplace, reinstall
`fb-lane-coordination@fb-lane`, and start a new Codex task so the refreshed
guardrails and skills are loaded.

**Changelog approval:** Approved by James on 2026-08-01.

**Release evidence:** PR #53 passed GitHub validation and merged as `cfa1632`.
The `fb-lane` marketplace upgraded successfully, and Codex installed and
enabled `0.5.4-beta+codex.20260801143809` with the canonical authority table,
skill links, and bundled MCP server present.

## 0.5.3-beta — 2026-08-01

Build: `0.5.3-beta+codex.20260801141345`

**What changed:** BFM now runs every safe, locally executable verification
check itself, including available tests, builds, linting, typechecks, package
parity, Git checks, browser or simulator smoke, deployment-source checks, and
non-destructive runtime smoke. Routine test recovery stays with BFM instead of
being delegated to the user.

**Why it matters:** Users can approve an outcome and receive verified evidence
without being asked to perform checks Codex can already run. User input remains
reserved for physical-device actions, unavailable credentials or accounts,
payments and provider-state approval, destructive changes, subjective Product
judgment, and explicit live release approval.

**Compatibility:** This is a guidance and structural-contract update. Existing
projects, commands, worktrees, verification budgets, security boundaries,
provider gates, file locks, and **Push Live** authority remain unchanged.

**Installation or upgrade:** Upgrade the `fb-lane` marketplace, reinstall
`fb-lane-coordination@fb-lane`, and start a new Codex task so the refreshed BFM
and evidence guidance is loaded.

**Changelog approval:** Approved by James through the explicit 2026-08-01
instruction to push the TASK-066 candidate live.

**Release evidence:** GitHub `main` advanced through `dfc37b9`; the marketplace
upgrade and reinstall succeeded; and Codex reports
`0.5.3-beta+codex.20260801141345` installed and enabled with the new BFM and
evidence wording present in the active cache.

## 0.5.2-beta — 2026-08-01

Build: `0.5.2-beta+codex.20260801121142`

**What changed:** FB now defaults to approval-based, workspace-scoped access.
It verifies the authoritative checkout before mutation, never recommends Full
access merely to suppress routine prompts, and requests narrowly scoped
escalation only when a required operation genuinely crosses the workspace,
network, device, or provider boundary.

**Why it matters:** Routine BFM work should produce fewer unnecessary access
prompts without asking users to grant machine-wide access for convenience.
Real security and release boundaries remain visible instead of being hidden by
a broader permission setting.

**Compatibility:** This changes guidance, not Codex host permissions. Existing
projects, commands, worktrees, provider gates, Product/BFM approvals, file
locks, and **Push Live** authority remain unchanged. The release also includes
TASK-059's directional benchmark evidence; it does not publish a universal
speed or token-saving claim.

**Installation or upgrade:** Upgrade the `fb-lane` marketplace, reinstall
`fb-lane-coordination@fb-lane`, and start a new Codex task so the updated
guardrails are loaded from the refreshed plugin cache.

**Changelog approval:** Approved by James through the explicit 2026-08-01
instruction to push, publish, reinstall, and verify this sequence.

**Release evidence:** Complete release validation passed at `ed1db13`; GitHub
`main` was fast-forwarded, the marketplace upgraded, and the installed plugin
reports `0.5.2-beta+codex.20260801121142` with the approved guardrail present.

## 0.5.1-beta — 2026-07-29

Build: `0.5.1-beta+codex.20260729135705`

**What changed:** After repository bootstrap, FB now introduces its six
workstreams and asks once for permission to create repository-scoped
Product/User, Business, Design, Tech, Discovery, and Bugs Codex sidebar tasks.
It recognizes current and legacy workstream titles, creates only missing tasks,
and leaves every new task idle. Existing four-task projects add only Discovery
and Bugs. `$bfm` remains the supported invocation while `/bfm` may be treated
as user intent.

**Why it matters:** A new or upgraded project can acquire durable workstream
entry points without manual sidebar setup, duplicate tasks, automatic source
work, or repeated permission prompts.

**Compatibility:** Declining task setup does not disable FB. Environments
without Codex task-management tools receive honest paste-ready manual prompts.
Existing projects, handoffs, commands, worktrees, plugin identifiers, and
**Push Live** authority remain unchanged.

**Installation or upgrade:** Upgrade the `fb-lane` marketplace, reinstall
`fb-lane-coordination@fb-lane`, bootstrap or rerun bootstrap in the project,
and start a new Codex task.

**Changelog approval:** Approved by James on 2026-07-29.

**Release evidence:** Published from merged `main` commit `f3ed9a0`.
Marketplace upgrade and reinstall reported
`0.5.1-beta+codex.20260729135705` installed and enabled. The installed BFM and
setup skills contain the permission-gated onboarding contract, the onboarding
and CLI modules pass syntax checks, and the bundled MCP route resolves through
the repository-relative `./tools/fb-lane.cjs` entry point.

### Automatic BFM worktrees

**What changed:** After `$bfm` splits approved source work, FB now automatically
creates or reuses one linked Git worktree for every independent,
non-overlapping implementation slice. Planning-only work creates no worktree;
dependent, overlapping, shared-file, sensitive, and unresolved work stays
sequential. Each parallel slice receives a unique approved child task and claims
are registered serially before workers begin. After integration, FB removes a
worktree only when its branch is merged and the worktree is clean.

**Why it matters:** Users no longer need to create, choose, or organize
implementation worktrees. FB owns the slice-to-branch-to-worktree mapping while
preserving Product/BFM reconciliation and explicit integration. Dirty,
unmerged, missing, blocked, or deferred worktrees remain owned and visible
instead of being force-deleted or silently orphaned.

**Compatibility:** Existing `claim`, `quick`, `$bfm`, plugin identifiers,
workstreams, handoffs, and **Push Live** authority remain unchanged. Worktrees
remain ordinary Git worktrees, and legacy `--no-worktree` remains a compatibility
escape hatch rather than the default.

**Installation or upgrade:** Upgrade the `fb-lane` marketplace, reinstall
`fb-lane-coordination@fb-lane`, and start a new Codex task.

**Changelog approval:** Approved by James on 2026-07-29.

## 0.5.0-beta repair-efficiency update — 2026-07-28

**What changed:** FB now gives an earned repair one fresh, criterion-specific
delta packet containing the failed proof, changed files, relevant decisions,
candidate reference, and concrete correction. Missing corrections,
no-candidate-change results, and no-readiness-improvement results stop as
harness failures instead of widening into accumulated-context rediscovery.
Larger outcomes continue to split into bounded execution slices up front. New
normalized handoffs also fail focused validation immediately when their Goal
Alignment Session or matching approved board record is incomplete.

**Why it matters:** A prospective six-pair historical benchmark measured
Efficient-Graph FB at 23.6% less wall time and 15.8% fewer provider-reported
tokens than fresh Vanilla Codex, with repair tokens reduced 69.3%. Accepted
outcomes were 3/6 versus 1/6. These are directional results for the measured
task mix, not a universal performance claim.

**Compatibility:** Existing commands, plugin identifiers, workstreams, safety
gates, changelog authority, and **Push Live** release boundary remain
unchanged. Normal isolated tasks may still route to Vanilla Codex.

**Installation or upgrade:** Upgrade the `fb-lane` marketplace, reinstall
`fb-lane-coordination@fb-lane`, and start a new Codex task to load
`0.5.0-beta+codex.20260728113402`, the refreshed repair guidance, and the
shift-left Goal Alignment validation.

**Changelog approval:** Approved by James in the originating conversation on
2026-07-28.

**Release evidence:** Published from merged commit `708593a`; marketplace
upgrade and reinstall reported `0.5.0-beta+codex.20260728113402` installed and
enabled, with all six workstream skills, BFM, the relative bundled MCP route,
and shift-left Goal Alignment guidance present.

## 0.5.0-beta — 2026-07-26

**What changed:** FB adds an optional repository-local agent control loop:
rules-first process/skip routing, flat clone-local stage events, pairwise
candidate-versus-baseline comparison, distinct quality and safety gates,
bounded failure diagnosis, and isolated configuration candidates benchmarked
against frozen golden fixtures.

**Why it matters:** Projects can avoid unnecessary transformations, diagnose
which stage failed, protect good baseline output from degradation, and improve
prompts or configuration with repeatable evidence. The capabilities fit inside
the existing six workstreams and Product/BFM loop rather than adding mandatory
agents or a second authority system.

**Compatibility:** Existing six-workstream projects, handoffs, commands,
technical identifiers, repair budgets, and release boundaries remain valid.
The control loop is opt-in through the approved Build Brief. It does not capture
transcripts, require hosted telemetry, promote configuration autonomously, or
change **Push Live** authority.

**Installation or upgrade:** After release, upgrade the `fb-lane` marketplace,
install `fb-lane-coordination@fb-lane`, and start a new Codex task to load
`0.5.0-beta+codex.20260726130257`, the refreshed skills, harness, and bundled
MCP server.

**Changelog approval:** Approved by James in the originating conversation on
2026-07-26.

## 0.4.0-beta — 2026-07-26

**What changed:** FB's Codex plugin now provides read-only MCP
`fb_project_context` routing. For a known task and question, agents receive a
compact graph-derived packet with at most three relevant authoritative files
instead of automatically loading broad project coordination history.
Repository-specific task prefixes such as `MEJA-111` are supported alongside
the standard `TASK-*` format. Unanswered major changelog approvals now persist
in durable coordination records and return during later documentation reviews.

**Why it matters:** The TASK-048 controlled experiment preserved 6/6 answer
correctness while reducing uncached input tokens, orientation content, and
concurrent wall time. The plugin applies that behavior as targeted navigation,
not as a replacement for repository truth.

**Compatibility:** Existing boards, handoffs, workstream cards, task-ID
prefixes, commands, plugin IDs, and release gates remain unchanged. Missing,
stale, unhealthy, ambiguous, contradictory, or insufficient graph context
falls back to the normal board → index → handoff → card route.

**Installation or upgrade:** After release, upgrade the `fb-lane` marketplace,
install `fb-lane-coordination@fb-lane`, and start a new Codex task to load
`0.4.0-beta+codex.20260726101229`, the refreshed MCP tool, and skills.

**Changelog approval:** Approved by James in the originating conversation on
2026-07-26.

## 0.3.1-beta - 2026-07-18

**What changed:** Full BFM now records whether a delivered candidate requires a
user-facing changelog entry. New v3 closeout, submission, verification reuse,
and release-checkpoint gates reject missing, inconsistent, stale, or incomplete
changelog evidence. The Codex plugin release candidate is
`0.3.1-beta+codex.20260718021942`.

**Why it matters:** Users get a curated explanation of meaningful changes before
FB says **Ready to ship**, while Quick BFM and ordinary Codex work avoid
automatic changelog noise.

**Compatibility:** Existing v2 handoffs, four-workstream historical records,
plugin identifiers, `$bfm`, CLI paths, MCP names, and **Push Live** authority
remain unchanged.

**Installation or upgrade:** After **Push Live**, upgrade the `fb-lane`
marketplace, install `fb-lane-coordination@fb-lane`, and start a new Codex task
to load the refreshed plugin.

## 0.3.0-beta - 2026-07-17

- Plugin: rebuilt both active manifests as
  `0.3.0-beta+codex.20260717150502` while preserving the
  `fb-lane-coordination` plugin ID, `fb-lane` marketplace name, `$bfm`, CLI
  paths, and MCP names.
- Product model: refreshed marketplace metadata and default prompts for
  Product/User, Business, Design, Tech, Discovery, Bugs, ready handoffs,
  six-workstream `$bfm` reconciliation, automated testing and bounded repair,
  **Ready to ship**, and the separate **Push Live** release approval.
- Packaging: added a focused manifest/release metadata contract and regenerated
  every declared plugin mirror, including the full FB loop diagram.
- Release: PR #44 passed GitHub readiness and merged to `main`. The configured
  `fb-lane` marketplace was upgraded and Codex installed and enabled
  `fb-lane-coordination` at `0.3.0-beta+codex.20260717150502`; the installed
  cache verified all six workstream skills, bundled MCP resolution, and current
  documentation diagrams.

## Unreleased - 2026-07-16

- Coordination: added the repository-local seven-command session ledger with
  atomic clone-local state, linked-worktree execution and lock gates, curated
  recaps, validated checkpoint pushes, deterministic recall/review, Task
  Receipt and Brief Validation closeout enforcement, six-page bootstrap parity,
  and transcript-free privacy boundaries. Claims and quick tasks now use linked
  worktrees by default; `--no-worktree` preserves the compatibility path. No
  hosted capture, release, publication, deployment, merge, or plugin install
  was performed.

- Docs: rebranded active public documentation to FB; technical identifiers and
  prior changelog entries remain unchanged.

- Release: published Codex plugin build `0.2.0-beta+codex.20260716052513` with
  the verified Codex-only distribution, verification-handoff, and workspace-
  recovery guidance.

- Distribution: Codex is now the only supported, packaged, documented, and
  release-tested integration. Removed Claude Code and Antigravity distribution
  material; the concise [paused-integration checklist](docs/paused-integrations.md)
  records the contributor-owned revival gate. No plugin was published.
- Coordination: added lightweight Sidechat-to-Main Prompt Handoff guidance.
  Sidechats are discussion/planning spaces that can ask questions, compare
  options, review tradeoffs, recommend a path, and produce a paste-ready
  Product/BFM prompt. Product/BFM remains the execution owner for board updates,
  handoff files, source changes, commits, validation, and closeout; sidechat
  prompts are not source of truth until Product/BFM records them in durable repo
  docs. No command, dashboard, `doctor`, runtime, or required tiny-question
  ceremony was added.
- Coordination: clarified that repeated workflow failures can trigger a compact
  retro scorecard, but each repeated pattern yields at most one small guardrail.
  Quick tasks stay lightweight, and eval runners, dashboards, numeric scoring,
  CI eval jobs, bigger `doctor` checks, and per-task OKRs remain out of scope
  without a separate approved proposal.
- Plugin docs: added same-version cache-refresh verification guidance. After a
  reinstall or update, verify the active installed cache contains the expected
  wording; if not, reinstall while preserving plugin data where supported.
- Docs: clarified the Loop Engineering diagram as one Product loop containing
  smaller slice mini-loops. BFM now visibly returns to the board after each
  slice, continues only inside the approved OKR/scope, and stops or recommends
  before starting unrelated board work.
- Docs: refreshed the current version and upgrade guidance across README, FAQ,
  setup, Codex platform docs, versioning, and packaged plugin README for the
  current Codex plugin build.
- Plugin: refreshed the visible Codex version for the Loop Engineering public
  beta line: `0.2.0-beta+codex.20260707114230`.
- Coordination: tightened frontend visual planning guidance. Visible UI plans
  now default to a pre-build visual preview, using browser screenshot/mockup or
  imagegen asset/style option, with `skip with reason` reserved for non-visual
  work, tiny copy, spacing, or single-control fixes.
- Coordination: added Product/BFM execution-continuation guidance so approved
  safe work proceeds through routine diagnosis, implementation, verification,
  board/handoff updates, commit, staging, and cleanup without pausing before
  every routine step, while hard gates still stop.
- Coordination: added the awareness/isolation/integration rule across docs,
  templates, skills, generated prompts, and packaged plugin mirrors. Board plus
  handoff index provide shared awareness, branches/worktrees isolate execution,
  and BFM integrates outcomes; worktrees no longer read as a replacement for
  board/lock awareness or BFM reconciliation.
- Coordination: added a compact `Loop Learning` closeout field so repeated
  friction can escalate to a Product-approved guardrail, automation, or eval
  proposal without adding a new command or expanding `doctor`.
- Coordination: added a generic optional agent-behavior eval scorecard template
  for repeated loop failures. It stays Markdown-only and does not add eval
  runners, dashboards, numeric scoring, CI eval jobs, or `doctor` rules.
- Coordination: added phased approval-autonomy guidance so Product/BFM starts in
  Shadow Approval, may recommend bounded self-approval only after matching safe
  decisions, and never self-approves risky scope, live, data, provider, or
  unclear-goal surfaces.
- Coordination: documented `/goal` as a Product/BFM shortcut into the existing
  Goal Alignment Session, not a second goal system. Workstream handoffs now ask
  for `Product Goal`, `Workstream Goal`, and `User Approval Needed` so Product
  and the user can approve goal fit before BFM execution.
- Docs: named the current documentation line `FB-Lane 0.2.0-beta: Loop
  Engineering public beta` and added `docs/versioning.md` with the v1-to-latest
  before/after.
- Cleanup: closeouts now include external-service test state when checks create
  provider records/resources: test mode, cleanup evidence, or a pending cleanup
  gate.
- Docs/plugin guidance: added the objective mode-selection trigger rule. Agents
  now default to normal/simple coding unless the objective triggers FB-Lane
  light or Product/BFM through coordination files, lane/board/handoff mentions,
  payment/auth/privacy/analytics/secret/deploy gates, core product flows,
  locked files, multi-thread work, or build/sequence/approve/merge/release
  decisions.
- Handoff context: added OKF-lite progressive disclosure for Codex plugin projects.
  Bootstrap now creates `docs/handoffs/index.md`, `doctor` warns once a project
  has enough handoffs to need an index, BFM/Product skills read the index before
  detailed handoffs, and docs explain that `PROJECT_BOARD.md` remains the source
  of truth.
- CI readiness: added a GitHub Actions automation loop for pull requests and
  pushes to `main`, plus a local `tools/fb-lane.validate.cjs` runner so agents
  and CI use the same FB-Lane validation evidence. This is CI readiness only;
  CI passing is required before merge once `main` branch protection is enabled,
  while staging, live deploy, plugin release, and publish decisions remain
  manual Product decisions.
- Loop Engineering: clarified OKRs as stable Product/workstream and lane
  alignment anchors, not per-task planning churn. Mini-loops now return
  `Workstream Goal`, `Lane OKR Fit`, `User Approval Needed`, `Mini-loop Evidence`, and `Evidence Against Product OKR`
  against the approved OKR tree, and Product/BFM must stop for explicit user
  approval before any OKR addition or change.
- Doctor: kept checks advisory while warning when non-quick handoffs lack
  alignment to approved OKRs or imply a new/changed OKR without an approved
  board update. `TASK-Q-*` quick tasks remain exempt, and `submit` behavior is
  unchanged.
- Plugin: bumped the Codex plugin build suffix to
  `0.1.2+codex.20260627210000`.
- Upgrade notice: after this branch merges, reinstall the Codex plugin so local
  plugin caches pick up the packaged skill, template, and prompt changes:
  `codex plugin add fb-lane-coordination@fb-lane`.
- Maintenance cleanup: moved tracked demo MP4 assets out of git into GitHub release assets, added release asset links in demo READMEs, and documented canonical vs packaged maintenance boundaries in `docs/maintenance.md`.
- Docs: labeled Codex support as public beta and Claude Code / Antigravity support as alpha.
- Coordination: made normal workstream threads plan-only and documented Product-launched BFM as the source-change execution gate.
- Docs: added evals as lightweight agent-behavior scorecards for repeated loop failures, distinct from tests, `doctor`, CI readiness, and Definition of Done.
- Docs/plugin metadata: replaced user-specific approval wording with generic
  `the user` language, moved plugin display ownership to `FB-Lane Contributors`,
  and bumped the Codex plugin build suffix to `0.1.2+codex.20260627183826`.
- Reliability: the `fb-lane` MCP server now resolves `PROJECT_BOARD.md`
  independent of the launcher's working directory. `resolveWorkspaceStart`
  honors `CLAUDE_PROJECT_DIR` (which Claude Code injects into the spawned
  server's environment), the root `.mcp.json` uses
  `${CLAUDE_PROJECT_DIR:-.}/tools/fb-lane.cjs`, and the plugin `.mcp.json`
  uses `${CLAUDE_PLUGIN_ROOT}`. This addresses intermittent "Could not attach
  to MCP server fb-lane" failures when the server was started from a different
  directory.
- Security: hardened the `fb-lane` CLI against shell command injection. `runGit`
  now executes `git` with `execFileSync` and an argument array instead of
  building a `git ${args}` string for a shell, so task IDs, lane names, branch
  names, and commit messages — including values supplied as MCP tool arguments —
  can no longer inject commands. Task IDs and lane names are validated against
  strict allowlists at the CLI and MCP entry points, and option-like
  (`-`-prefixed) branch names are refused before reaching git.
- Added `tools/fb-lane.test.cjs`, a dependency-free regression suite covering the
  validators and proving shell metacharacters in arguments are inert. The CLI is
  now importable (guarded `main()`, exported helpers) so it can be unit-tested.
- Added `docs/fb-lane-upstream/` holding the change as a `git format-patch`
  (`0001-harden-fb-lane-cli.patch`) for upstream contribution.

## 0.1.2+codex.20260627174151 - 2026-06-27

- Reframed the public GitHub docs around Loop Engineering for Product Leads:
  concise README thesis, `docs/loop-engineering.md` deep dive, shorter FAQ, and
  tactical setup/platform pages.
- Added the BFM Goal Alignment Session with approved OKRs on `PROJECT_BOARD.md`
  for non-quick/non-trivial BFM runs: `Objective`, `Key Results`, `Definition
  of Done`, `Gate / Review Point`, `Approval`, and `Justification`.
- Updated BFM guidance to block before execution when OKR approval is missing,
  OKRs are unclear, or handoffs conflict with approved OKRs; conflicting work
  now routes to recommended aligned approach/scope/sequence alternatives.
- Updated lane handoffs to report `OKR Fit: aligned | suggest approach change |
  blocked by OKR ambiguity`.
- Added warning-only `doctor` checks for missing Goal Alignment Session sections,
  missing `OKR Fit`, and missing/unapproved board OKRs on non-quick handoff
  targets. `TASK-Q-*` remains exempt and `submit` behavior is unchanged.

## 0.1.2+codex.20260627171622 - 2026-06-27

- Renamed the canonical Goal Alignment evidence field to `Definition of Done`
  across docs, skills, bootstrap templates, generated prompts, packaged plugin
  copies, and CLI output.

## 0.1.2+codex.20260627164153 - 2026-06-27

- Updated the Codex plugin metadata/default prompts so the installed plugin
  explicitly presents BFM as a return loop: board and handoffs first,
  source/docs/tests reconciliation, durable state update, and no close until each
  handoff has an explicit final status.

## 0.1.2+codex.20260627163830 - 2026-06-27

- Added the visible BFM return-loop Mermaid diagram to the root README, packaged
  plugin README, and BFM skill so the loop is captured in reusable FB-Lane
  guidance.

## 0.1.2+codex.20260627161927 - 2026-06-27

- Added the BFM return-loop closeout standard: every processed handoff must be
  marked `implemented`, `already done`, `blocked`, `out of scope`, or
  `explicitly deferred`.
- Added return checks across BFM/Product and lane guidance so agents return to
  board, handoffs, source/docs/tests, lane status, and git status before
  closeout.
- Updated bootstrap templates, generated CLI prompts, and packaged plugin agent
  files so newly bootstrapped projects inherit the return-loop rule.

## 0.1.2+codex.20260625082239 - 2026-06-26

- Added lightweight Goal Alignment guidance for non-trivial FB-Lane work:
  `Working Goal`, `Definition of Done`, and `Gate / Review Point` stay canonical on
  `PROJECT_BOARD.md`, while lane handoffs report compact alignment, caveats, and
  evidence.
- Added the BFM skill for Product/Captain review, sequencing, routing, and
  integration of prepared handoffs.
- Clarified the Product/Lane execution boundary: Product gives direction and
  integration, ordinary workstreams produce markdown plans/handoffs, and
  source changes happen only inside Product-launched BFM execution.
- Added `doctor` warnings for missing exact `## Goal Alignment` sections on
  non-quick handoffs. `TASK-Q-*` quick tasks remain exempt.
- Added `doctor` checks for stale Git lock files and long-running local lane
  git/test/build processes so Product can record pending or blocked gates
  instead of absorbing lane execution.
- Updated Codex, Claude Code, and Antigravity bootstrap prompts/templates so new
  projects inherit the Goal Alignment loop and Product/Lane execution boundary.
- Refreshed the Codex marketplace source and reinstalled
  `fb-lane-coordination@fb-lane`; active Codex cache version is
  `0.1.2+codex.20260625082239`.

## 0.1.2+codex.20260625064349 - 2026-06-25

- Added Codex-first setup improvements, including Codex-only bootstrap guidance,
  `$fb-lane` invocation docs, and read-only `doctor` setup checks.
- Improved quick-task handling for generated `TASK-Q-*` IDs.
- Repositioned FB-Lane as a thin optional coordination protocol for work that
  benefits from lane ownership, file claims, durable handoffs, and Product
  sequencing.
