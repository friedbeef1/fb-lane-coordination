# Project Board

## Statuses
- `Inbox`: Newly requested tasks requiring triage.
- `Ready`: Triaged tasks, fully scoped, ready to be claimed.
- `In Progress`: Tasks currently being worked on by an owner.
- `Staging QA`: Candidate awaiting verification. Record the actual local, sandbox, staging, or completed-build environment separately.
- `Done`: Checked, verified, and merged to production by FB-Product.

---

## Active Workstreams

| ID | Status | Owner | Area | Scope | Affected Screens / Locks | Links & Deliverables |
|---|---|---|---|---|---|---|
| TASK-FB-REGRESSION | Done | Product/BFM | Permanent regression checks | Shared register, review and release evidence | Skills, tools, docs | [Handoff](docs/handoffs/TASK-FB-REGRESSION.md) · [QA](docs/qa/TASK-FB-REGRESSION.md) |
| TASK-FB-UNIFIED | Done | Product/BFM | Unified distribution | Published 0.11.5 on GitHub main and verified the maintainer installation | Released | [Handoff](docs/handoffs/TASK-FB-UNIFIED.md) · [QA](docs/qa/TASK-FB-UNIFIED.md) |
| TASK-FB-PRODUCT-ENTRY | Done | Product/BFM | Product as the default entry point | Route goals to relevant workstreams and retain direct specialist access | No locks · GitHub 0.10.6-beta published via [PR #79](https://github.com/friedbeef1/fb-lane-coordination/pull/79) | [Handoff](docs/handoffs/TASK-FB-PRODUCT-ENTRY.md) · [QA](docs/qa/TASK-FB-PRODUCT-ENTRY.md) |
| TASK-098 | Blocked | Product/BFM current task | Flow Builder `0.10.5-beta+codex.20261009115545` | GitHub published and installed; official submission In review | OpenAI review/approval — no remaining routine user approval | [Handoff](docs/handoffs/TASK-098.md); [QA](docs/qa/TASK-098.md) |
| TASK-096 | Staging QA | Product/BFM, current task | PM-first prioritization and priority-change guidance | Explain recommended sequence, blockers, displacement and native-agent boundary; notification-only acknowledgment; explainer script | Source complete in isolated `codex/pm-priority-explainer`; no consumer locks | [Handoff](docs/handoffs/TASK-096.md); [QA](docs/qa/TASK-096.md); focused checks and one review passed; not installed or released |
| TASK-095 | Staging QA | Product/BFM, current task | Passive Product intake signal; FB `0.10.3-beta+codex.20260928093237` candidate | Unshipped no-message policy amended by TASK-096: brief acknowledgment allowed, no automatic BFM cycle | No new consumer changes; historical adoption proof retained | [Handoff](docs/handoffs/TASK-095.md); [QA](docs/qa/TASK-095.md); amended consumer adoption not claimed; release waits for Push Live |
| TASK-094 | Done | Product/BFM, current task | Editable queue preview and complete intake repair | All four real planning scans passed; FB 0.10.2 merged, published through the Git marketplace, and installed | None; locks released and app work preserved | [PR #73](https://github.com/friedbeef1/fb-lane-coordination/pull/73); [Handoff](docs/handoffs/TASK-094.md); [QA](docs/qa/TASK-094.md) |
| TASK-093 | Done | FB-Product / BFM; task 01a0ccc1 | FB 0.10.1 scoped managed upgrades | MÉJA, Unmirror and TT upgraded; Memory verified; MÉJA and TT setup settled | Locks released; existing task IDs/history and app work preserved | [Handoff](docs/handoffs/TASK-093.md); [QA](docs/qa/TASK-093.md); PR #72 merged `aa03038` |
| TASK-091 | Done | FB-Product / BFM + FB-Discovery | FB `0.10.0-beta`; versioned graph contract and legacy exact-task adapter | Preserve the seven proven sidebar tasks, then introduce one machine-readable graph/state/transition contract with v1 read compatibility and fail-closed authority semantics | None; released | PR #70 merged as `e1fcac5`; Git marketplace `main` and exact installed build `0.10.0-beta+codex.20260827100222` verified with 94/94 parity and 14 MCP tools; [Handoff](docs/handoffs/TASK-091.md); [Discovery input](docs/handoffs/TASK-FB-GRAPH-LOOPS-20260826.md); [QA](docs/qa/TASK-091.md) |
| TASK-FB-GRAPH-LOOPS-20260826 | Done | FB-Discovery → FB-Product / BFM | Compatibility-first graph recommendation | Identify a versioned contract slice without forcing a monolithic graph migration | None; absorbed into TASK-091 | Product dispositioned the recommendation into TASK-091; [Discovery handoff](docs/handoffs/TASK-FB-GRAPH-LOOPS-20260826.md); [TASK-091 QA](docs/qa/TASK-091.md) |
| TASK-090 | Done | FB-Product / BFM | Workstream result return; released in FB `0.10.0-beta+codex.20260827100222` | Return every Product/BFM disposition and delivery result to its originating workstream through the durable handoff/card plus one exact-task passive summary per BFM cycle | None; released | [PR #69](https://github.com/friedbeef1/fb-lane-coordination/pull/69) merged as `4527b6a` and was published with TASK-091 through FB 0.10.0; [Handoff](docs/handoffs/TASK-090.md); [QA](docs/qa/TASK-090.md) |
| TASK-089 | Done | FB-Product / BFM | FB `0.9.3-beta+codex.20260820032957` release | Publish the combined TASK-087–089 reliability stack while preserving existing six workstream tasks and refreshing only Product/BFM where exact project identity is proven | None; released | PR #68 merged as `9fff83f`; Git marketplace and installed exact build verified; 92/92 parity and 14 MCP tools; final native relist proves all three active projects retain exactly seven original pinned tasks; stale delegated Product replacement attempts failed closed and were archived; [Handoff](docs/handoffs/TASK-089.md); [QA](docs/qa/TASK-089.md) |
| TASK-088 | Superseded | FB-Product / BFM | Exact onboarding receipt identity repair | Accept one durable approval-bound replacement of an archived canonical task while keeping every other exact task binding unchanged | None; source is inherited by TASK-089 | Exact installed 0.9.2 runtime reports seven pinned bindings and `needsReconciliation: false` on real Unmirror; source and evidence are incorporated into TASK-089 / FB 0.9.3; [Handoff](docs/handoffs/TASK-088.md); [QA](docs/qa/TASK-088.md) |
| TASK-087 | Superseded | FB-Product / BFM | Dataless quarantined-root BFM intake reliability | Make intake terminate deterministically from exact migration-manifest and routing-receipt evidence while failing closed on missing or changed evidence | None; source preserved and inherited by TASK-089 | Dataless probe now returns deterministically; exact Unmirror freeze exposed a distinct linked-worktree baseline false drift owned by TASK-089; [Handoff](docs/handoffs/TASK-087.md); [QA](docs/qa/TASK-087.md) |
| TASK-BUG-FB-CONFIDENCE-20260818 | Done | FB-Bugs → FB-Product / BFM | Trustworthy recovery reporting | Prevent intermediate fixture proof from being reported as consumer success; expose Ready / Safely paused / Need your decision | Absorbed into TASK-087; no separate source lock | Accepted into TASK-087; exact-real-snapshot proof remains pending; [Handoff](docs/handoffs/TASK-BUG-FB-CONFIDENCE-20260818.md); [QA](docs/qa/TASK-BUG-FB-CONFIDENCE-20260818.md) |
| TASK-086 | Done | FB-Product / BFM | Graph Blueprint workflow simplification; FB `0.9.0-beta+codex.20260817211319` | Make the visible workflow Goal → Split → relevant parallel workstreams → verify → merge findings → bounded implementation → integrated verification → one clear result, while keeping the durable graph and safety machinery underneath | None; published and installed | PR #67 merged as `823e51b`; Git marketplace tracks public `main`; exact build installed and enabled; 90/90 artifact parity and 14-tool MCP proof; [Handoff](docs/handoffs/TASK-086.md); [QA](docs/qa/TASK-086.md) |
| TASK-085 | Done | FB-Product / BFM + FB-Tech | Six-workstream intake and erased-receipt recovery | Preserve User/Ready-to-ship selection, rebuild historical content receipts without invented routes, normalize exact backticked index IDs, recognize canonical-identical linked copies, and reconcile an approved changed handoff only from exact current hashes plus one prior disposition | None; inherited by FB 0.9.0 and published | Source `ef0d064` included in PR #67 merge `823e51b`; exact 0.9.0 build installed and enabled; [Handoff](docs/handoffs/TASK-085.md); [QA](docs/qa/TASK-085.md) |
| TASK-084 | Done | FB-Product / BFM + FB-Tech | Graph fallback precision and sensitive-output hardening; FB `0.8.2-beta+codex.20260815070021` | Harden graph fallback precision and sensitive matching, then publish the approved exact plugin build | None; published and installed | Push Live completed; source `11d8ed2`, merge `94829f6`, published main `73a29fd`; exact build installed and enabled with 91/91 artifact parity; [Handoff](docs/handoffs/TASK-084.md); [QA](docs/qa/TASK-084.md); [Changelog](CHANGELOG.md#082-beta--2026-08-15) |
| TASK-083 | Done | FB-Product / BFM | Project-qualified sidebar task titles; FB `0.8.1-beta+codex.20260810055302` | Add optional repository-visible task-title prefixes to the existing exact-project onboarding runtime and setup skills while preserving stable IDs, pins, duplicate protection, and fail-closed receipts | None; published and installed | [PR #66](https://github.com/friedbeef1/fb-lane-coordination/pull/66) merged as `d310548`; exact build installed and enabled; [Handoff](docs/handoffs/TASK-083.md); [QA](docs/qa/TASK-083.md); [Changelog](CHANGELOG.md#081-beta--2026-08-10) |
| TASK-082 | Done | FB-Product / BFM | Coordination retro, release hardening, and FB `0.8.0-beta+codex.20260810034353` | Retrospect commits `1da10b5..74a017b`; add one `fb-release` skill, targeted release preflight, manifest-derived archive fixtures, environment-specific proof, record repairs, and generated plugin mirrors | None; published and installed | [PR #65](https://github.com/friedbeef1/fb-lane-coordination/pull/65) merged as `742de6e`; exact build installed and enabled; [Handoff](docs/handoffs/TASK-082.md); [QA](docs/qa/TASK-082.md) |
| TASK-081 | Done | FB-Product / BFM | Complete exact-project sidebar inventory and FB `0.7.1-beta+codex.20260809105651` | Replace the capped global non-pinned listing with a read-only, exact-root local candidate enumeration joined to current native project, thread-detail, and pinned-task evidence; preserve duplicate protection and fail closed | None; published and installed | [PR #64](https://github.com/friedbeef1/fb-lane-coordination/pull/64) merged as `3ef65a9`; exact build installed and enabled; [Changelog](CHANGELOG.md#071-beta--2026-08-09); [Handoff](docs/handoffs/TASK-081.md); [QA](docs/qa/TASK-081.md) |
| TASK-080 | Done | FB-Product / BFM | Automatic Direct-vs-Graph BFM routing and `0.7.0-beta+codex.20260809013127` | Make `$bfm` select Direct, graph-driven, or authoritative-record fallback automatically while Markdown/Git remain authoritative | None; published and installed | [PR #63](https://github.com/friedbeef1/fb-lane-coordination/pull/63) merged as `c9d5d49`; exact build installed and enabled; router skill and bundled MCP route verified; [Handoff](docs/handoffs/TASK-080.md); [QA](docs/qa/TASK-080.md) |
| TASK-079 | Superseded | FB-Product / BFM | Project-local recursive learning and `0.6.0-beta+codex.20260808104938` | Make each FB project learn bounded preventative lessons from its own verified delivery outcomes without creating nested repair loops | Learning runtime, harness guidance, plugin mirrors, focused contracts, version/release records | Candidate and evidence preserved; incorporated into TASK-080 / FB 0.7.0; [Handoff](docs/handoffs/TASK-079.md); [QA](docs/qa/TASK-079.md) |
| TASK-078 | Done | FB-Product / BFM | One-sentence GitHub setup and `0.5.12-beta+codex.20260808093008` | Integrate task-reuse permission, plain-language safe reruns, and one GitHub install-or-upgrade prompt into the canonical plugin release | None; published and installed | [PR #61](https://github.com/friedbeef1/fb-lane-coordination/pull/61) merged as `414b191`; exact build installed and enabled; [Handoff](docs/handoffs/TASK-078.md); [QA](docs/qa/TASK-078.md) |
| TASK-Q-20260808-ONBOARDING-REUSE | Done | FB-Product / BFM | Codex onboarding | Make setup approval explicitly authorize reuse, rename, and pin of matching project tasks, with creation only for missing lanes | None; source/docs/tests only | User-approved in current conversation; 54 focused tests passed; root/package parity and `git diff --check` passed |
| TASK-077 | Superseded | Side conversation, one-off approved | Plain-language FB setup status | Replace user-facing setup jargon with clear safe-rerun wording | None; absorbed into TASK-078 | Candidate `228610d` integrated through `e14ab9b`; release evidence belongs to TASK-078 |
| TASK-FB-PRODUCT-BFM-RELIABILITY-20260807 | Done | FB-Product / BFM | Canonical-project and complete-intake reliability; FB 0.5.11-beta | Enforce the canonical checkout, complete seven-role intake ledger, exact-project onboarding, and transactional migration | None; published and installed | [PR #60](https://github.com/friedbeef1/fb-lane-coordination/pull/60) merged as `57d1053`; `0.5.11-beta+codex.20260807112648` installed and enabled; [Handoff](docs/handoffs/TASK-FB-PRODUCT-BFM-RELIABILITY-20260807.md); [QA](docs/qa/TASK-FB-PRODUCT-BFM-RELIABILITY-20260807.md) |
| TASK-076 | Superseded | FB-Product / BFM | Exact FB setup invocation, delegated internal approvals, and FB 0.5.10-beta | Add `$fb-setup`; let Product/BFM approve routine changelog wording and one release checkpoint without user prompts; preserve material, sensitive, and **Push Live** gates | Setup and Product/BFM skills, active docs, focused contracts, plugin mirrors, version/changelog | Candidate preserved at `0b8039f`; release checkpoint superseded by the combined reliability candidate; [Handoff](docs/handoffs/TASK-076.md); [QA](docs/qa/TASK-076.md) |
| TASK-FB-CHECKOUT-MIGRATION-GUARD-20260807 | Done | FB-Product / BFM | Checkout migration reliability | Detect same-path handoff drift, model checkout lifecycle, block noncanonical writes, and expose pending task rebind | None; absorbed into published 0.5.11 | Guard included in [PR #60](https://github.com/friedbeef1/fb-lane-coordination/pull/60) and installed 0.5.11 build; [Handoff](docs/handoffs/TASK-FB-CHECKOUT-MIGRATION-GUARD-20260807.md); [QA](docs/qa/TASK-FB-CHECKOUT-MIGRATION-GUARD-20260807.md) |
| TASK-075 | Done | FB-Product / BFM | User workstream and Product/BFM control centre; FB 0.5.9-beta | Replace Product/User with User, add the Product/BFM control centre, and converge onboarding on seven pinned repository tasks | Canonical candidate, generated package mirrors, version/metadata contracts, and release records | Published and installed `0.5.9-beta+codex.20260805042523`; PR #59 merged as `3e7f31c`; [Handoff](docs/handoffs/TASK-075.md); [QA](docs/qa/TASK-075.md) |
| TASK-074 | Done | FB-Product / BFM | Graph Engineering positioning and FB 0.5.8-beta | Make Graph Engineering the headline product category, align the public story and packaged plugin, and preserve existing runtime contracts | None; published and installed | [Handoff](docs/handoffs/TASK-074.md); [QA](docs/qa/TASK-074.md); [PR #58](https://github.com/friedbeef1/fb-lane-coordination/pull/58) merged as `72bfab0`; exact build installed and enabled |
| TASK-073 | Done | FB-Product / BFM | Evaluation results, meaningful repair, and FB 0.5.7-beta | Show eval results clearly, reject superficial repair loops, and publish `0.5.7-beta+codex.20260804131420` | None; published and installed | [Handoff](docs/handoffs/TASK-073.md); [QA](docs/qa/TASK-073.md); [PR #57](https://github.com/friedbeef1/fb-lane-coordination/pull/57) merged as `c1e63f1`; exact build installed and enabled |
| TASK-072 | Done | FB-Product / BFM | Lifecycle truth, historical retrieval, and FB 0.5.6-beta | Keep routine orientation current-state only while preserving complete on-demand history; publish `0.5.6-beta+codex.20260804045203` | None; published and installed | [Handoff](docs/handoffs/TASK-072.md); [QA](docs/qa/TASK-072.md); [PR #56](https://github.com/friedbeef1/fb-lane-coordination/pull/56) merged as `894d4a1`; exact build installed and enabled |
| TASK-071 | Done | FB-Product / BFM | Cross-workstream planning handoffs | Queue cross-workstream planning and keep routine circuit-breaker recovery with Product/BFM | Published and installed as `0.5.5-beta+codex.20260803212323` | [Handoff](docs/handoffs/TASK-071.md); [QA](docs/qa/TASK-071.md); PR #54 merged as `2c3dc4c` |
| TASK-067 | Done | FB-Product / BFM | Conversation execution authority + Plugin Release | Define conversation authority and publish FB `0.5.4-beta+codex.20260801143809` | None; published and installed globally | [Handoff](docs/handoffs/TASK-067.md); [QA](docs/qa/TASK-067.md); PR #53 merged as `cfa1632` |
| TASK-066 | Done | FB-Product / BFM | Verification autonomy + Plugin Release | Require BFM to run every safe locally executable check itself and publish FB 0.5.3-beta after explicit Push Live approval | None; published and installed | [Handoff](docs/handoffs/TASK-066.md); [QA](docs/qa/TASK-066.md); published build `0.5.3-beta+codex.20260801141345` |
| TASK-Q-20260713-SIDECHAT-PARENT | Done | FB-Product | Coordination | Define and distribute a parent-thread-only sidechat handoff rule for this project and the Codex FB-Lane plugin | `docs/sidechat-parent-thread-routing.md`, `AGENTS.md`, bundled FB-Lane coordination skills and docs | [Handoff](docs/handoffs/TASK-Q-20260713-SIDECHAT-PARENT.md); released in [PR #39](https://github.com/friedbeef1/fb-lane-coordination/pull/39) as `0.2.0-beta+codex.20260716052513` |

---

### TASK-FB-REGRESSION - Permanent regression checks

* **Owner / Thread**: Flow Builder Product, 28 December 2026.
* **Scope**: Framework only. Keep private project registers local.
* **Goal Alignment Session**:
    * **Objective**: Keep confirmed failures covered after a fix.
    * **Key Results**: Catch missing cases and mismatched candidate evidence.
    * **Definition of Done**: Verified package, instructions and release checks.
    * **Gate / Review Point**: BFM ran · 28 Dec 2026 · Permanent regression checks. [PR #83](https://github.com/friedbeef1/fb-lane-coordination/pull/83) merged 439c591 as 12b9fa1. The installed Git marketplace package matched all 111 files. Product owns future release verification.
    * **Approval**: approved — maintainer authorised Push Live for Flow Builder.
    * **Justification**: Repeated failures escaped checks limited to one screen.
* **Links & Deliverables**: [Handoff](docs/handoffs/TASK-FB-REGRESSION.md) · [QA](docs/qa/TASK-FB-REGRESSION.md).

### TASK-FB-UNIFIED - One GitHub release source

* **Owner / Thread**: Flow Builder Product, 14 December 2026.
* **Scope**: Reusable coordination, setup and delivery rules, upgrade verification, package and release records.
* **Goal Alignment Session**:
    * **Objective**: Keep public and maintainer installs on the same verified GitHub package.
    * **Key Results**: Preserve Product intake, deliver the coordination tools, verify both upgrade paths and compare installed files.
    * **Definition of Done**: The approved GitHub build installs from main with matching version and contents.
    * **Gate / Review Point**: Both migrations passed. [PR #81](https://github.com/friedbeef1/fb-lane-coordination/pull/81) merged at 33b5a5e. The maintainer Git installation matches all 109 files.
    * **Approval**: approved — maintainer explicitly authorised Push Live for 0.11.5 and migration to GitHub.
    * **Justification**: Separate local and Git release lines had diverged.
* **Links & Deliverables**: [Handoff](docs/handoffs/TASK-FB-UNIFIED.md) · [QA](docs/qa/TASK-FB-UNIFIED.md).

### TASK-FB-PRODUCT-ENTRY - Start in Product/BFM

* **Owner / Thread**: Product/BFM, maintainer request on 14 December 2026.
* **Scope**: Routing guidance, sidebar prompts, CLI, setup, package, docs and regression checks.
* **Goal Alignment Session**:
    * **Objective**: Let people describe a goal once and keep direct specialist conversations optional.
    * **Key Results**: Product handles planning before `$bfm`. Specialist chats stay available. Passive notices never launch implementation.
    * **Definition of Done**: Verify fresh prompts, project guidance, mirrored files and the execution boundary.
    * **Gate / Review Point**: Push Live received for PR #79. GitHub marketplace upgrade verified with the separate local channel preserved.
    * **Approval**: approved — maintainer explicitly requested Push Live for Flow Builder PR #79 on 14 December 2026.
    * **Justification**: Choosing a specialist and repeating a request delays useful discussion.
* **Links & Deliverables**: [Routing guide](docs/fb/start.md#start-in-productbfm) · [Checks](docs/handoffs/TASK-FB-PRODUCT-ENTRY.md).

### TASK-098 - Autonomous Flow Builder release

* **Owner / Thread**: Product/BFM current task.
* **Scope**: Canonical autonomy, recovered submitted local-command plugin, generated mirrors, metadata, GitHub and portal release.
* **Goal Alignment Session**:
    * **Objective**: Continue routine BFM work independently with bounded evidence-backed recovery.
    * **Key Results**: Visible plan followed by execution; passive arrivals stay idle; fifth failed correction stops; package and remote identity verified.
    * **Definition of Done**: Focused proof, parity, candidate review, release checkpoint and exact publication results recorded.
    * **Gate / Review Point**: Candidate checks precede release; portal approval controls publication.
    * **Approval**: approved — James explicitly requests update, upload, publication and GitHub update in this conversation.
    * **Justification**: Repeated routine approval stops obstruct authorized progress while existing sensitive and release gates remain necessary.
* **Locks**: None — source published; only external portal submission/publication remains.
* **Links & Deliverables**: [Handoff](docs/handoffs/TASK-098.md); [QA](docs/qa/TASK-098.md).

### TASK-096 - PM-first priorities and explainer

* **Owner / Thread**: Product/BFM, current task.
* **Scope**: PM-first explanation, forced-priority impact, notification acknowledgment, focused contracts and explainer script.
* **Goal Alignment Session**:
    * **Objective**: Explain feasible sequence and priority trade-offs without duplicating native execution planning.
    * **Key Results**: Blocked priority preserves prerequisites; displacement and unknowns visible; notification never starts a cycle; script makes no unsupported benefit claims.
    * **Definition of Done**: Focused proof, one candidate review, aligned mirrors, valid links and script delivered.
    * **Gate / Review Point**: Review candidate only; release checkpoint and Push Live remain separate from GitHub review update.
    * **Approval**: approved — James said “Okay, please do that” and requested GitHub and explainer updates.
    * **Justification**: The human PM needs understandable priorities and implications, not another execution engine or unsupported savings promise.
* **Locks**: Source changes complete; no consumer, installed-cache or release mutations.
* **Links & Deliverables**: [Handoff](docs/handoffs/TASK-096.md); [QA](docs/qa/TASK-096.md); [Script](docs/media/fb-priorities-explainer.md); [19-slide presentation](docs/media/slides/README.md).
* **2026-10-04 sharing candidate**: Flow Builder public naming and the current deck PDF are prepared for GitHub readers. PDF rendered for visual review; positioning and whitespace checks passed. Editable Google source remains private. Documentation only; no plugin release, install or main merge.

### TASK-095 - Passive Product intake signal

**Current amendment:** TASK-096 supersedes the unshipped no-message policy below.
James permits a brief notification acknowledgment, but not an automatic BFM
cycle. The original scope and evidence below remain historical; consumer rollout
of the amended guidance is not claimed.

* **Owner / Thread**: Product/BFM, current task.
* **Scope**: Handoff arrival records a durable indexed queue entry and, when an exact Product/BFM task is proven, a non-running unread cue. A handoff does not send a follow-up prompt or wake Product/BFM. Apply the same managed workflow rule to FB, Unmirror, MÉJA, Tough Talks, and Memory App without replacing tasks.
* **Out of Scope**: Consumer app source, backlog execution, new sidebar tasks, public plugin publication, marketplace replacement, and app deployment. Push Live remains separate.
* **Goal Alignment Session**:
    * **Objective**: Preserve useful handoff awareness without spending agent turns or accidentally changing priorities before `$bfm`.
    * **Key Results**: No task message on arrival; exact-project unread cue only when available; queued handoffs remain discoverable; all five active FB-managed groups receive the rule.
    * **Definition of Done**: Focused RED/GREEN contract, mechanical package parity, targeted consumer-diff proof and truthful delivery states.
    * **Gate / Review Point**: Public plugin release and installed-cache upgrade require separate Push Live; project-local guidance may be adopted under this task.
    * **Approval**: approved — James said “Please execute” and asked to roll this behavior out to all active Codex projects.
    * **Justification**: A Codex task message is a follow-up prompt, not a passive notification; the old wording conflates no source execution with no agent turn.
* **Locks**: Canonical delivery policy and focused contract; consumer workflow sections only. Preserve unrelated active diffs.
* **Links & Deliverables**: [Handoff](docs/handoffs/TASK-095.md); [QA](docs/qa/TASK-095.md).

---

### TASK-094 - Queue preview and existing-task adoption

Released plugin build: `0.10.2-beta+codex.20260925083556`. PR #73 merged as `ad765f5`; the Git marketplace and enabled local installation match this build.

* **Owner / Thread**: Product/BFM, current task.
* **Scope**: Approved editable queue preview, shared intake repairs, four exact consumer coordination recoveries and FB 0.10.2 candidate preparation.
* **Out of Scope**: App source, backlog execution, new tasks, and consumer-app deployment. Plugin publication and installation were separately authorized by James's Push Live instruction.
* **Goal Alignment Session**:
    * **Objective**: Show James what BFM intends to process before execution.
    * **Key Results**: Complete candidate preview; okay bound to current Include now scope; all four existing consumers instructed and adoption evidence recorded.
    * **Definition of Done**: Focused skill proof, generated parity, changed-doc checks and consumer status receipts.
    * **Gate / Review Point**: Future queue execution needs okay; publication and release still need Push Live.
    * **Approval**: approved — James said “Yep, let's do it” after the rollout plan and implementation-gap check.
    * **Justification**: Existing active guidance bypasses the explicitly requested preview approval.
* **Locks**: Released. Four real planning scans and the public release checks passed; existing consumer tasks and active app work were preserved.
* **Links & Deliverables**: [Handoff](docs/handoffs/TASK-094.md); [QA](docs/qa/TASK-094.md).

### TASK-093 - Focused efficiency and evidence hardening

Release build: `0.10.1-beta+codex.20260923044148`.

* **Owner / Thread**: FB-Product / BFM; current Product task.
* **Scope**: One bounded hardening candidate based on verified public `ce259d07b668ea81ef907beceffe9122f5f3c765`.
* **Out of Scope**: Recreating the missing eval runner, app-source mutation, task creation, paid experiments and app deployment. James's September 23 release amendment authorizes framework publication/install and safe managed upgrades only.
* **Goal Alignment Session**:
    * **Objective**: Remove demonstrated coordination overhead without weakening authority, safety, or evidence truth.
    * **Key Results**: Negated risk wording and safe document names do not over-escalate; sensitive changes still gate; focused checks prove owned changes; saved handoffs are not reported as delivered.
    * **Definition of Done**: Focused regression proof, one integrated review, generated parity, syntax, links, whitespace, and durable candidate preservation.
    * **Gate / Review Point**: James authorized Push Live on 2026-09-23; required release and installed-runtime proof must pass before completion.
    * **Approval**: approved — James said “Great, make it happen” after the once-off recommendations.
    * **Justification**: Published routing and verification defects were reproduced; contradictory guidance and saved-versus-delivered evidence create avoidable overhead and confusion.
* **Locks**: Released. Framework live proof passed; approved managed consumer rollout completed from 507f5e0. MÉJA, Unmirror and Tough Talks upgraded; Memory App verified and missing reference documents restored. App source and task topology preserved. Tough Talks task rebinding and MÉJA pin-state limitations remain explicit in QA.
* **Links & Deliverables**: [Handoff](docs/handoffs/TASK-093.md); [QA](docs/qa/TASK-093.md).

---

### TASK-091 - Versioned graph contract and legacy exact-task adapter

*   **Status**: Done — PR #70 merged as `e1fcac5`; the Git marketplace and exact installed 0.10.0 build are verified.
*   **Owner / Thread**: FB-Product / BFM with FB-Discovery evidence.
*   **Area**: Exact-project onboarding compatibility, graph schema, state registry, transition validation, plugin packaging.
*   **Scope**: Reuse the existing seven pinned tasks when legacy native records omit project IDs but complete saved-project, exact-root, local-candidate, pinned-title, and read-thread evidence agree. Recognize the historical `FB-LANE` task prefix only for stable-ID migration. Add one versioned machine-readable contract for graph nodes, edges, aliases, directionality, entity-scoped states, terminality, and allowed transitions. Preserve v1 reads, canonicalize new writes, and keep authority edges incapable of granting approval, verification, release, or **Push Live**.
*   **Out of Scope**: Loop-run entities, orchestration decomposition, task replacement, graph database, transcript capture, merge, publication, global install, or live release.
*   **Goal Alignment Session**:
    *   **Objective**: Make FB's product-delivery graph deterministic and inspectable without weakening exact-project identity or release authority.
    *   **Key Results**: Seven original task IDs reconcile with no duplicates; invalid graph types, directionality, transitions, aliases, and authority inference fail with actionable diagnostics; v1 artifacts remain readable.
    *   **Definition of Done**: Focused RED/GREEN onboarding and graph contracts, exact-project receipt proof, generated package parity, affected syntax, links, and whitespace, one whole-candidate review, and release-candidate preflight.
    *   **Gate / Review Point**: Stop at Ready to ship. **Push Live** remains the only merge/publication authority.
    *   **Approval**: approved — James approved the identity-safe adapter recovery and the Discovery recommendation in the current Product/BFM task.
    *   **Justification**: The existing graph vocabulary and procedural loops are useful, but states and transitions are fragmented; the exact project also exposed a safe legacy-identity case that should reuse rather than replace tasks.
*   **Story Split Pass**: Slice A — legacy exact-task adapter and strict receipt; Slice 1 — versioned graph/state contract. Later loop evidence and orchestration decomposition remain separate Product decisions.
*   **Locks**: None; committed candidate is release-gated.
*   **Visual Preview Decision**: Skip — nonvisual runtime and coordination work.
*   **Links & Deliverables**: [Handoff](docs/handoffs/TASK-091.md); [Discovery input](docs/handoffs/TASK-FB-GRAPH-LOOPS-20260826.md); [QA](docs/qa/TASK-091.md).

---

### TASK-FB-GRAPH-LOOPS-20260826 - Discovery graph recommendation

*   **Status**: Done — Product dispositioned the compatibility-first contract into TASK-091; later loop-run evidence remains deferred.
*   **Owner / Thread**: FB-Discovery → FB-Product / BFM.
*   **Goal Alignment Session**:
    *   **Objective**: Identify the smallest safe step toward deterministic graph orchestration.
    *   **Key Results**: One versioned node/edge/state contract is recommended with v1 compatibility and fail-closed authority.
    *   **Definition of Done**: Product records a disposition and a linked Build Brief; Discovery receives the terminal result.
    *   **Gate / Review Point**: Recommendation only; TASK-091 owns implementation and release gates.
    *   **Approval**: approved — James approved the Discovery recommendation for Product sequencing.
    *   **Justification**: A compatibility-first contract removes vocabulary drift without forcing a monolithic graph migration.
*   **Links & Deliverables**: [Discovery handoff](docs/handoffs/TASK-FB-GRAPH-LOOPS-20260826.md); [TASK-091](docs/handoffs/TASK-091.md).

---

### TASK-090 - Workstream result return

*   **Status**: Done — PR #69 merged as `4527b6a`; its workstream return behavior is published and installed in FB `0.10.0-beta+codex.20260827100222`.
*   **Owner / Thread**: FB-Product / BFM.
*   **Scope**: Require Product/BFM to send one passive kickoff after the Build Brief and slice ownership freeze to each materially involved exact receipt-bound workstream task, record every acted-on handoff result durably, refresh the originating workstream card, and send one grouped passive result per cycle. Include blocked and non-execution dispositions, notification caps, private-agent visibility, idempotency, and an honest pending fallback.
*   **Out of Scope**: New commands, new workstreams, app-level task discovery, public marketplace publication, or merge. Supported local candidate installation is separately authorized for verification.
*   **Goal Alignment Session**:
    *   **Objective**: Let a reopened workstream see what Product/BFM ultimately did with its handoff.
    *   **Key Results**: Materially involved workstreams receive one passive kickoff; every disposition has a compact result; cards refresh; exact-task notices are bounded, grouped, and idempotent; unavailable delivery remains visibly pending.
    *   **Definition of Done**: Focused RED/GREEN root/package contract, generated parity, syntax, links, and whitespace.
    *   **Gate / Review Point**: Stop at Ready to ship; **Push Live** remains separate.
    *   **Approval**: approved — James explicitly approved this behavior in the current Product/BFM conversation.
    *   **Justification**: Durable records alone are discoverable but do not give the originating sidebar task an immediate result when it is reopened.
*   **Locks**: None; released.
*   **Links & Deliverables**: [PR #69](https://github.com/friedbeef1/fb-lane-coordination/pull/69) merged as `4527b6a`; source `704f958`; released with TASK-091 in the exact 0.10.0 installation; [Handoff](docs/handoffs/TASK-090.md); [QA](docs/qa/TASK-090.md).

---

### TASK-089 - Linked-worktree handoff delta audit

*   **Status**: Done — `0.9.3-beta+codex.20260820032957` is published, installed, enabled, and runtime-verified.
*   **Owner / Thread**: FB-Product / BFM.
*   **Area**: Canonical BFM handoff audit, linked-worktree provenance, focused regression, and generated plugin package.
*   **Scope**: Release the combined TASK-087–089 reliability stack. In linked Git worktrees, audit handoffs changed by branch-unique commits or current dirty/untracked state. Ignore untouched files that differ only because canonical coordination advanced after the branch point. Preserve full auditing for canonical, former, and quarantined roots and fail closed when Git cannot prove the delta. After installation, refresh only Product/BFM for exact verified active projects and preserve their six workstream task bindings.
*   **Out of Scope**: Ignoring branch-authored handoffs, weakening duplicate or source-root drift gates, recreating workstream tasks, guessing project identity, or changing consumer application source.
*   **Goal Alignment Session**:
    *   **Objective**: Keep BFM intake complete without treating ordinary stale branch snapshots as newly authored coordination evidence.
*   **Key Results**: Untouched older worktree files do not block; committed branch changes, dirty changes, and untracked handoffs remain visible; uncertain Git provenance fails closed; exact Unmirror comparison removes two stale copies while preserving nineteen real active-branch conflicts.
    *   **Definition of Done**: Focused RED/GREEN root/package regression, exact Unmirror rerun, package parity, syntax, whitespace, one candidate review, and durable evidence.
    *   **Gate / Review Point**: James explicitly said **Push Live** for this exact candidate. Run one release checkpoint and prove the published and installed build.
    *   **Approval**: approved — current Product/BFM request asks for evidence-based enhancements without breaking existing projects.
    *   **Justification**: Real Unmirror intake reports many content conflicts from a linked release worktree whose branch merely predates canonical coordination closeout; actual worktree-authored records must still fail closed.
*   **Story Split Pass**: One bounded behavioral repair with one focused proof and one exact-project rerun.
*   **Locks**: Exact release records and publication only; consumer workstream tasks are preserved.
*   **Visual Preview Decision**: Skip — nonvisual coordination reliability work.
*   **Links & Deliverables**: [Handoff](docs/handoffs/TASK-089.md); [QA](docs/qa/TASK-089.md).

---

### TASK-088 - Exact approved onboarding receipt rebind

*   **Status**: Superseded — source and evidence are incorporated into TASK-089 / FB 0.9.3.
*   **Owner / Thread**: FB-Product / BFM.
*   **Area**: Strict onboarding identity, setup guidance, focused regression, and generated plugin package.
*   **Scope**: Permit one `receiptRebindings` record only when it exactly matches the prior bound task ID, one exact pinned same-role replacement, and a durable approval reference. Keep all other task bindings exact.
*   **Out of Scope**: Weakening duplicate protection, task creation/rename/pin/archive, consumer source changes, merge, push, publication, or release.
*   **Goal Alignment Session**:
    *   **Objective**: Reconcile the fresh canonical Unmirror Product/BFM task without hand-editing the strict receipt.
    *   **Key Results**: Wrong prior IDs, wrong-role targets, unpinned targets, blank approval, duplicates, and ordinary missing identities fail closed; all unaffected bindings remain byte-for-byte equivalent.
    *   **Definition of Done**: RED/GREEN focused root/package proof, package parity, complete validator, clean local commit, exact local install/runtime proof, and successful strict Unmirror reconcile from fresh native inventory.
    *   **Gate / Review Point**: James explicitly authorized the fresh Product replacement and autonomous safe local recovery. Stop before merge, push, publication, or release.
    *   **Approval**: approved — delegated continuation names the exact replacement task and preserves the Push Live gate.
    *   **Justification**: Installed 0.9.1 correctly failed closed but offered no supported strict route to replace one archived canonical binding.
*   **Locks**: `tools/fb-onboarding.cjs`, `tools/fb-setup-native-onboarding.test.cjs`, `skills/project-coordination-setup/SKILL.md`, generated plugin mirrors, TASK-088 version/records.
*   **Visual Preview Decision**: Skip — nonvisual coordination identity repair.
*   **Links & Deliverables**: [Handoff](docs/handoffs/TASK-088.md); [QA](docs/qa/TASK-088.md).

---

### TASK-087 - Dataless quarantined-root BFM intake repair

*   **Status**: In Progress — **Safely paused; candidate checks passed; exact project proof pending.** Reinstall and fresh-runtime proof remain.
*   **Owner / Thread**: FB-Product / BFM.
*   **Area**: Canonical BFM handoff audit, cross-root routing inventory, focused regression, and generated plugin package.
*   **Scope**: Reconcile registered quarantined handoffs from exact migration-manifest content snapshots and existing source-bound routing receipts without opening dataless source files. Verify live canonical hashes, preserve every quarantined root in the audit, and fail closed on incomplete, mismatched, or unrecorded evidence.
*   **Absorbed Bugs Evidence**: TASK-BUG-FB-CONFIDENCE-20260818 adds the three-state recovery-reporting contract and exact-real-snapshot completion boundary. Intermediate fixture proof is reported only as `candidate checks passed; exact project proof pending`.
*   **Out of Scope**: Consumer source changes, excluding quarantined roots, inventing dispositions, merge, push, marketplace publication, or release.
*   **Goal Alignment Session**:
    *   **Objective**: Let complete BFM intake terminate over preserved dataless quarantine evidence without weakening drift detection.
    *   **Key Results**: No quarantined-file opens during freeze; live canonical hashes remain verified; exact receipts/dispositions authorize only their recorded source tuples; missing or changed evidence fails closed.
    *   **Definition of Done**: RED/GREEN regression, package parity, full validator, exact local install/runtime proof, supported Unmirror reconciliation, and successful complete intake freeze.
    *   **Gate / Review Point**: James authorized the local repair and reinstall; stop before merge, push, publication, or release.
    *   **Approval**: approved — James said, “Continue running. I authorise everything you recommend.”
    *   **Justification**: The published 0.9.0 freeze opened iCloud dataless handoffs and could not complete the approved Unmirror intake.
*   **Locks**: `tools/fb-lane.cjs`, `tools/fb-bfm-intake-ledger.test.cjs`, `plugins/fb-lane-coordination/`, `docs/handoffs/TASK-087.md`, `docs/qa/TASK-087.md`, `docs/handoffs/index.md`, `docs/workstreams/fb-product.md`, `.codex/current_task.md`.
*   **Visual Preview Decision**: Skip — nonvisual runtime reliability repair.
*   **Links & Deliverables**: [Handoff](docs/handoffs/TASK-087.md); [QA](docs/qa/TASK-087.md).

---

### TASK-086 - Graph Blueprint workflow simplification

*   **Status**: Done — PR #67 merged as `823e51b`; exact build `0.9.0-beta+codex.20260817211319` is published, installed, enabled, and runtime-verified.
*   **Owner / Thread**: FB-Product / BFM.
*   **Area**: Public workflow, graph/evidence model, BFM guidance, and generated Codex plugin.
*   **Scope**: Present one simple Graph Blueprint sequence—Goal, split into only relevant workstreams, parallel investigation, evidence verification, merge into one Product plan, bounded implementation, one integrated candidate verification, and one clear result. Keep board, receipts, exact-project identity, internal route selection, worktrees, safety gates, and durable graph detail available underneath rather than making them ordinary user steps. Make `Send this to Product.` the common workstream CTA; separate the evidence graph from the execution graph; perform task-identity reconciliation only on lifecycle/drift triggers while routine BFM uses the verified receipt and fails closed on an unhealthy state.
*   **Out of Scope**: Removing authoritative records, weakening duplicate/drift/sensitive/release gates, graph databases, consumer-repository mutation, plugin publication, installation, merge, or deployment.
*   **Goal Alignment Session**:
    *   **Objective**: Make FB feel as direct as the Graph Blueprint without losing the delivery controls proven necessary in real projects.
    *   **Key Results**: One visible sequence; only relevant workstreams fan out; evidence and execution graphs are distinct; routine BFM avoids full task reconciliation; every slice gets focused proof and the integrated candidate gets one fresh-context verification; package guidance remains aligned.
    *   **Definition of Done**: Focused RED/GREEN structural contract, generated package parity, directly affected graph/setup/skill checks, syntax/links/whitespace, one whole-candidate review, and durable handoff/QA evidence.
    *   **Gate / Review Point**: James approved the recommendation in the current Product/BFM conversation. Stop at **Ready to ship**; **Push Live** remains the only release authorization.
    *   **Approval**: approved — James said, “OK please make it happen. I agree with your recommendation.”
    *   **Justification**: The current machinery is materially stronger than the simple diagram but exposes too much coordination detail. The approved change keeps those controls while making the everyday route match the mental model users already understand.
*   **Story Split Pass**: One bounded candidate: add the structural contract first, update canonical guidance once, generate mirrors once, then run focused proof. No per-slice reviewer ceremony.
*   **Locks**: Released after the verified candidate. TASK-085 runtime commits are inherited unchanged.
*   **Visual Preview Decision**: Use Mermaid in README and the full-loop page; no application UI is changed.
*   **Links & Deliverables**: [Handoff](docs/handoffs/TASK-086.md); [QA](docs/qa/TASK-086.md); [FB 0.9.0-beta changelog](CHANGELOG.md#090-beta--2026-08-18).

---

### TASK-085 - Six-workstream intake false-negative repair and reload candidate

*   **Status**: Done — source `ef0d064` is inherited by FB 0.9.0, merged through PR #67 as `823e51b`, and installed in exact enabled build `0.9.0-beta+codex.20260817211319`.
*   **Owner / Thread**: FB-Product / BFM + FB-Tech
*   **Area**: Canonical BFM handoff scanning, intake selection, package parity, and installed-runtime reload readiness.
*   **Scope**: Repair the canonical scanner so `fb-user` participates as one of the six evidence-producing workstreams and Ready-to-ship records remain selected rather than being reported as orphan false negatives. Rebuild historical content receipts without forcing them through modern routing, accept exact index task IDs wrapped in Markdown code ticks, recognize canonical-identical linked copies without inventing migration evidence, and reconcile an approved changed handoff only from an exact current source-bound packet plus one prior disposition. Add behavioral RED/GREEN proof, synchronize the generated plugin package, and prepare the exact locally installable candidate.
*   **Out of Scope**: Unmirror application/source mutation, weakening duplicate or cross-root drift detection, task duplication, credential/provider changes, public merge, push, marketplace publication, or release without explicit current-conversation **Push Live**.
*   **Goal Alignment Session**:
    *   **Objective**: Let Unmirror Product/BFM freeze the complete approved intake without losing User work or already verified Ready-to-ship candidates.
    *   **Key Results**: User appears in the canonical six-workstream scan; Ready-to-ship records remain selected; duplicate and drift failures remain fail-closed; root/package behavior and representative files match; installed-runtime provenance can be re-proved from a fresh task.
    *   **Definition of Done**: Focused RED/GREEN regression, relevant intake suites, package synchronization, syntax, whitespace, whole-candidate review, and an exact install/reload path that does not bypass the release boundary.
    *   **Gate / Review Point**: James explicitly authorized the repair and local upgrade on 2026-08-15. Stop before any merge, push, public publication, or release because **Push Live** was not supplied.
    *   **Approval**: approved — James said, “just make it happen,” “settle it,” and “I trust you.”
    *   **Justification**: Current `0.8.2` correctly maps `fb-user` into the historical Product scanner slot, but canonical selection accepts only exact `ready` while the audit treats `Ready to ship` as ready-like. That status mismatch reproduces the Unmirror `READINESS_FALSE_NEGATIVE` and prevents the complete intake from freezing.
*   **Story Split Pass**: No split needed — one scanner behavior, one focused contract, and one mechanical package mirror share the same source surface and verification boundary.
*   **Locks**: `tools/fb-lane.cjs`, `tools/fb-bfm-intake-ledger.test.cjs`, `plugins/fb-lane-coordination/`, `docs/handoffs/TASK-085.md`, `docs/qa/TASK-085.md`, `docs/handoffs/index.md`, `CHANGELOG.md`.
*   **Visual Preview Decision**: Skip — nonvisual coordination runtime repair.
*   **Links & Deliverables**: [Handoff](docs/handoffs/TASK-085.md); [QA](docs/qa/TASK-085.md); candidate only — the bounded local reinstall is approved, while merge, push, public publication, and release remain blocked without exact **Push Live**.

---

### TASK-084 - Graph fallback precision and sensitive-output hardening

*   **Status**: Done — source candidate `11d8ed2` merged as `94829f6`, published through `73a29fd`, and exact build `0.8.2-beta+codex.20260815070021` is installed and enabled with 91/91 artifact parity.
*   **Owner / Thread**: FB-Product / BFM + FB-Tech.
*   **Area**: Project graph runtime, fallback reporting, sensitive-output safety, focused contracts, and generated plugin package.
*   **Scope**: Add stable machine-readable fallback reason codes; expose bounded non-content diagnostics for active-context insufficiency; document accurate caller reporting; refine sensitive-output detection so credential-shaped assignments remain fail-closed and redacted while harmless policy prose such as explicitly blank provider-token guidance does not invalidate the graph.
*   **Out of Scope**: Consumer-project mutation, automatic canonical-record rewrites, quarantined-root scanner performance, credential changes, provider changes, or consumer deployment. Versioning, merge, publication, and reinstall were added only after explicit Push Live.
*   **Goal Alignment Session**:
    *   **Objective**: Make graph fallback safe, precise, and actionable without weakening credential protection.
    *   **Key Results**: Every normalized fallback has a stable reason code; active-context insufficiency is not reported as graph unhealth; its diagnostics contain only bounded counts/booleans and a fixed repair hint; harmless token-policy prose stays readable; credential-shaped values still trigger generic sensitive-output fallback and never persist.
    *   **Definition of Done**: Focused RED/GREEN graph tests, root/package parity, whole-candidate review, relevant full verification, Doctor, whitespace, durable QA/handoff closeout, and a clean isolated candidate pass.
    *   **Gate / Review Point**: Passed — James explicitly supplied **Push Live** on 2026-08-15; exact merge, marketplace-source reconciliation, reinstall, and installed proof completed.
    *   **Approval**: approved — James said “OK do those changes to FB-Lane” on 2026-08-15.
    *   **Justification**: The Unmirror diagnosis exposed both a caller-level overstatement of a precise active-context fallback and a false-positive sensitive-output finding caused by harmless policy prose.
*   **Locks**: None.
*   **Links & Deliverables**: [handoff](docs/handoffs/TASK-084.md) · [QA](docs/qa/TASK-084.md) · [changelog](CHANGELOG.md#082-beta--2026-08-15).

---

### TASK-083 - Project-qualified sidebar task titles

*   **Status**: Done — PR #66 passed GitHub readiness and merged reviewed head `d6e8abe` as `d310548`; the configured local marketplace was advanced to that exact merge, and `0.8.1-beta+codex.20260810055302` is installed and enabled with 89/89 artifact parity and a working bundled MCP route.
*   **Owner / Thread**: FB-Product / BFM, delegated from MÉJA Product/BFM.
*   **Area**: Exact-project onboarding, sidebar identity, setup skills, and generated plugin package.
*   **Scope**: Add optional repository-visible `taskTitlePrefix` configuration; derive the seven expected titles per repository; migrate supported generic/legacy bindings through stable-ID rename actions; prove the final titles, IDs, and pins through a fresh complete relist and receipt; keep setup repair in the existing skill pair.
*   **Out of Scope**: Consumer-project source changes, installed-cache edits, a new sidebar skill, blind archive/rename, weakened inventory checks, TASK-082 mutation, merge, marketplace publication, reinstall, or deployment.
*   **Goal Alignment Session**:
    *   **Objective**: Make each repository's seven FB tasks visually unambiguous without weakening exact-project identity or duplicate protection.
    *   **Key Results**: Configured prefix produces seven stable-ID renames and zero creates; strict post-mutation reconciliation becomes a seven-role no-op; default behavior remains compatible; invalid or ambiguous configuration fails closed; root/package guidance and runtime agree.
    *   **Definition of Done**: Focused RED/GREEN onboarding and setup-skill contracts, one whole-candidate review, one consolidated repair maximum, generated package parity, syntax, links, Doctor, whitespace, and durable QA all pass at the appropriate boundary.
    *   **Gate / Review Point**: Complete — James explicitly supplied **Push Live** for TASK-083; PR #66 merged, the marketplace source was refreshed, and the exact plugin build was reinstalled and verified. No MÉJA deployment was authorized or performed.
    *   **Approval**: approved — James approved the coordination-retro skill-hardening design and implementation on 2026-08-10.
    *   **Justification**: Generic `FB · …` titles caused two exact-project suites to look interchangeable even though the duplicate-safe runtime was healthy; visible project qualification is a deterministic, reusable setup responsibility.
*   **Locks**: None. TASK-082's release records and the canonical checkout's unrelated local setup edits remain untouched.
*   **Links & Deliverables**: [handoff](docs/handoffs/TASK-083.md) · [QA](docs/qa/TASK-083.md) · MÉJA MEJA-122 consumer acceptance is summarized in TASK-083 QA and remains separate from package durability.

---

### TASK-082 - FB coordination retro and release hardening

*   **Status**: Done — PR #65 passed GitHub readiness and merged as `742de6e`;
    the configured local marketplace was refreshed, and exact build
    `0.8.0-beta+codex.20260810034353` is installed and enabled.
*   **Owner / Thread**: FB-Product / BFM.
*   **Area**: Coordination reliability, plugin release execution, records, packaging, and retrospective evidence.
*   **Scope**: Produce the approved 46-commit retro; add exactly one model-invoked `fb-release` skill; shift complete candidate-record validation before broad gates; derive archive fixtures from the package manifest; repair current TASK-080/TASK-081 state drift; prepare FB `0.8.0-beta+codex.20260810034353`.
*   **Out of Scope**: Consumer-project source changes, historical-record retrofits, merge, marketplace publication, global reinstall, or deployment before **Push Live**.
*   **Goal Alignment Session**:
    *   **Objective**: Make FB releases repeatable and fail early on incomplete or contradictory durable evidence without adding duplicate ceremony.
    *   **Key Results**: One release skill with exact authority and provenance checks; one-pass record preflight; manifest-derived archive dependencies; complete environment-to-proof guidance; accurate current records; focused proof, one candidate review, and one release checkpoint.
    *   **Definition of Done**: Root/package release contracts, skill validation, package parity, syntax, links, Doctor, whitespace, whole-candidate review, one final validator, GitHub readiness, and a review candidate all pass.
    *   **Gate / Review Point**: Stop at **Ready to ship** after pushing a review candidate. Merge, publication, and reinstall require a later explicit **Push Live**.
    *   **Approval**: approved — James supplied and explicitly requested implementation of TASK-082.
    *   **Justification**: The last three releases exposed repeatable late-record, dependency-closure, marketplace-source, and installed-proof mistakes that deterministic preflight and one narrow release owner can prevent.
*   **Links & Deliverables**: [handoff](docs/handoffs/TASK-082.md) · [QA](docs/qa/TASK-082.md) · [retro](docs/retros/2026-08-10-fb-coordination-retro.md).
*   **Locks**: None. `MEJA-123` owns its separate setup/runtime follow-up based
    on the released TASK-082 commit and does not alter this completed record.

---

### TASK-081 - Complete exact-project sidebar inventory

*   **Status**: Done — `0.7.1-beta+codex.20260809105651` published and installed.
*   **Owner / Thread**: FB-Product / BFM, delegated from the MÉJA Product task.
*   **Area**: First-run setup inventory and duplicate-safe reconciliation.
*   **Scope**: Add the smallest complete local-host inventory route by joining
    verified saved-project identity, a read-only exact-root Codex state query,
    current per-task native details, and the native pinned-task set.
*   **Out of Scope**: MÉJA application changes, blind task creation, weakened
    duplicate protection, transcript capture, push, merge, publication,
    reinstall, or deployment.
*   **Goal Alignment Session**:
    *   **Objective**: Let `$fb-setup` reconcile the seven sidebar tasks even
        when the global non-pinned list reaches its fixed 50-task limit.
    *   **Key Results**: Complete user-visible candidate enumeration for one
        canonical root; current titles and pin state from native controls;
        helper/subagent exclusion; fail-closed identity and evidence checks.
    *   **Definition of Done**: Focused root/package contracts, package parity,
        syntax, links, whitespace, durable handoff/QA, and a clean local commit.
    *   **Gate / Review Point**: One clean release-candidate checkpoint before
        **Ready to ship**; **Push Live** remains the publication boundary.
    *   **Approval**: approved — James explicitly delegated this remaining FB
        repair to Product/BFM and prohibited publication without Push Live.
    *   **Justification**: Busy Codex hosts need complete duplicate-safe setup
        without forcing users to archive unrelated task history.
*   **Gate / Review Point**: James said **Push Live**; PR #64 passed readiness,
    merged, and the exact plugin build was installed. A new MÉJA Product/BFM
    task must now invoke `$fb-setup`.
*   **Links & Deliverables**: [handoff](docs/handoffs/TASK-081.md) ·
    [QA](docs/qa/TASK-081.md).

---

### TASK-080 - Graph-driven orchestration

*   **Status**: Done — [PR #63](https://github.com/friedbeef1/fb-lane-coordination/pull/63)
    merged as `c9d5d49`; `0.7.0-beta+codex.20260809013127` is installed and enabled.
*   **Owner / Thread**: FB-Product / BFM.
*   **Area**: Derived graph schema/compiler, active-subgraph context,
    dependency-aware scheduling, invalidation, bounded learning integration,
    status projections, plugin guidance, and release evidence.
*   **Scope**: Execute the eight slices in the approved
    [implementation plan](docs/superpowers/plans/2026-08-08-fb-graph-driven-orchestration.md)
    from the verified FB 0.6.0 candidate.
*   **Out of Scope**: Graph database, hosted service, cross-project learning,
    invented decisions, changed safety/release authority, merge, publication,
    reinstall, or deployment.
*   **Goal Alignment Session**:
    *   **Objective**: Make FB's repository-local graph determine the smallest
        relevant context and safe execution sequence while durable records
        remain authoritative.
    *   **Key Results**: Deterministic source-cited graph; correct dependencies
        and conflicts; no unnecessary reopen; relevant-only context; visible
        fallback; package parity; one final release checkpoint.
    *   **Definition of Done**: Eight bounded slices pass focused proof, one
        whole-candidate review and one consolidated repair close material
        findings, complete release evidence and GitHub readiness pass, and the
        exact plugin is installed and verified.
    *   **Approval**: approved — James supplied the plan, asked Product/BFM to
        run it, and explicitly authorized the live release in this task.
    *   **Justification**: The graph should drive coordination rather than act
        only as an optional reading aid.
*   **Gate / Review Point**: Focused proof ran per slice; one whole-candidate
    review, one consolidated repair if needed, and one final release checkpoint
    govern the candidate. `$bfm` chooses Direct, graph-driven, or visible
    authoritative fallback through deterministic preflight; the user never
    selects the route. Per-slice reviewer/re-review ceremonies are not required.
    Sensitive-operation and release gates remain unchanged. Live release was
    explicitly authorized by James in the current Product/BFM task.
*   **Links & Deliverables**: [plan](docs/superpowers/plans/2026-08-08-fb-graph-driven-orchestration.md) ·
    [handoff](docs/handoffs/TASK-080.md) · [QA](docs/qa/TASK-080.md).

---

### TASK-079 - Project-local recursive learning

*   **Status**: Superseded — its verified learning candidate is incorporated
    into TASK-080 / FB 0.7.0; historical evidence remains factual.
*   **Owner / Thread**: FB-Product / BFM.
*   **Scope**: Connect verified project outcomes to bounded provisional lessons,
    relevant future context, confirmation, one revision, rejection, and
    retirement; update the reusable plugin and project harness.
*   **Out of Scope**: Autonomous source or prompt mutation, cross-project data
    transmission, unbounded repair, automatic eval-authority changes, merge,
    publication, or deployment.
*   **Goal Alignment Session**:
    *   **Objective**: Let each FB consumer project reuse verified delivery
        lessons without increasing retry loops or broad context.
    *   **Key Results**: Project-local registry and observations; relevant-only
        selection; bounded lifecycle; prospective Full BFM closeout gate;
        root/package/plugin parity; release checkpoint pass.
    *   **Definition of Done**: `0.6.0-beta` candidate passes focused contracts,
        doctor, and one complete release validator, then stops at Ready to ship.
    *   **Approval**: approved by James in the current Product/BFM task.
    *   **Justification**: Consumer projects should improve from verified
        outcomes without hidden source changes, cross-project transfer, or
        additional repair attempts.
*   **Gate / Review Point**: Product/BFM standing delegation approved faithful
    changelog wording and one release checkpoint; **Push Live** remains the
    merge, marketplace publication, and reinstall boundary.
*   **Links & Deliverables**:
    [design](docs/superpowers/specs/2026-08-08-project-recursive-learning-design.md) ·
    [plan](docs/superpowers/plans/2026-08-08-project-recursive-learning.md) ·
    [handoff](docs/handoffs/TASK-079.md) · [QA](docs/qa/TASK-079.md).

---

### TASK-078 - One-sentence GitHub setup

*   **Status**: Done — [PR #61](https://github.com/friedbeef1/fb-lane-coordination/pull/61)
    merged as `414b191`; `0.5.12-beta+codex.20260808093008` is installed and enabled.
*   **Owner / Thread**: FB-Product / BFM.
*   **Area**: Setup skills, installation documentation, plugin metadata,
    release records, focused contracts, and generated mirrors.
*   **Scope**: Integrate TASK-077 and TASK-Q-20260808-ONBOARDING-REUSE; let
    users point Codex at GitHub with one sentence; preserve existing project
    work and create only genuinely missing sidebar roles.
*   **Out of Scope**: Runtime command changes, MCP changes, automatic hot-load
    in the current Codex task, and consumer-repository mutation.
*   **Goal Alignment Session**:
    *   **Objective**: Make fresh install and safe upgrade start the same way.
    *   **Key Results**: One public GitHub sentence; plain-language repeat
        setup; deterministic task reuse; root/package contracts and release
        checkpoint pass.
    *   **Definition of Done**: Focused setup, onboarding, metadata, parity,
        syntax, links, whitespace, doctor, and one final validator pass;
        candidate stops at **Ready to ship**.
    *   **Approval**: approved by James in the current Product/BFM task.
    *   **Justification**: Users should not need to remember marketplace
        commands or migration terminology to install or upgrade FB safely.
*   **Gate / Review Point**: Faithful changelog wording and the one release
    checkpoint passed; James then authorized **Push Live**. GitHub merge,
    marketplace installation, and active-bundle verification passed.
*   **Links & Deliverables**: [handoff](docs/handoffs/TASK-078.md) ·
    [QA](docs/qa/TASK-078.md) ·
    [changelog](CHANGELOG.md#0512-beta--2026-08-08).

---

### TASK-FB-PRODUCT-BFM-RELIABILITY-20260807 - Canonical project and complete intake

*   **Status**: Done — [PR #60](https://github.com/friedbeef1/fb-lane-coordination/pull/60)
    merged as `57d1053`; `0.5.11-beta+codex.20260807112648` is installed and enabled.
*   **Owner / Thread**: FB-Product / BFM.
*   **Scope**: Canonical checkout enforcement; exact-project seven-role
    reconciliation; complete fail-closed intake; visible dependency/lock-aware
    ledger and sequencing; transactional migration; plugin guidance, tests,
    mirrors, and a local release candidate.
*   **Out of Scope**: Unmirror application behavior, destructive checkout
    retirement, provider state, publication, installation/cache replacement,
    merge, or deployment.
*   **Goal Alignment Session**:
    *   **Objective**: Make Product/BFM a reliable visible control centre that
        cannot lose approved work or operate from the wrong project.
    *   **Key Results**: Wrong-checkout mutation fails closed; all six evidence
        workstreams plus Product/BFM are reconciled visibly; same-path drift and
        incomplete inventory cannot disappear; migration remains recoverable.
    *   **Definition of Done**: Focused migration, onboarding, intake, CLI/MCP,
        session, package, consumer, syntax, doctor, and whitespace evidence pass;
        release remains separately gated.
    *   **Approval**: approved by James through the Unmirror Product/BFM handoff
        on 2026-08-07.
    *   **Justification**: The Unmirror split-brain incident demonstrated a real
        missed Design amendment and incomplete sidebar reconciliation.
*   **Gate / Review Point**: Release complete. Checkout retirement remains a
    separate destructive-operation decision.
*   **Links & Deliverables**:
    [handoff](docs/handoffs/TASK-FB-PRODUCT-BFM-RELIABILITY-20260807.md) ·
    [QA](docs/qa/TASK-FB-PRODUCT-BFM-RELIABILITY-20260807.md) ·
    [changelog](CHANGELOG.md#0511-beta--2026-08-07).

---

### TASK-076 - Exact FB setup shortcut

*   **Status**: Superseded — the 0.5.10 candidate and its release checkpoint
    were absorbed into the combined 0.5.11 reliability candidate. Its
    historical handoff and QA remain factual; it is no longer an active
    **Ready to ship** route.
*   **Owner / Thread**: FB-Product / BFM
*   **Area**: Setup skill, active setup documentation, plugin metadata,
    versioning, focused contracts, and generated package mirrors.
*   **Scope**: Add `$fb-setup` as the exact primary invocation; let Product/BFM
    approve routine candidate-faithful changelog wording and one release
    checkpoint without user prompts; preserve compatibility and external gates.
*   **Out of Scope**: New CLI or slash commands, setup-policy redesign,
    consumer-repository mutation, merge, publication, reinstall, or deployment.
*   **Goal Alignment Session**:
    *   **Objective**: Make FB setup short, exact, and difficult to
        misinterpret without creating a second onboarding system.
    *   **Key Results**: `$fb-setup` exists as a thin canonical skill; active
        root and package guidance leads with it; long-form and natural-language
        fallbacks remain; root/package and metadata contracts pass.
    *   **Definition of Done**: Focused shortcut, skill, package, metadata,
        beginner, link, syntax, whitespace, doctor, changelog approval, and one
        final release checkpoint pass.
    *   **Approval**: approved.
    *   **Justification**: James approved the dedicated thin-skill approach and
        asked Product/BFM to implement it in this task.
*   **Gate / Review Point**: Superseded by
    `TASK-FB-PRODUCT-BFM-RELIABILITY-20260807`; use that candidate's pending
    release state. Material decisions, sensitive gates, and **Push Live**
    remain with James.
*   **Links & Deliverables**: [handoff](docs/handoffs/TASK-076.md) ·
    [QA](docs/qa/TASK-076.md) ·
    [design](docs/superpowers/specs/2026-08-06-fb-setup-shortcut-design.md).

---

### TASK-FB-CHECKOUT-MIGRATION-GUARD-20260807 - Checkout migration guard

*   **Status**: Done — absorbed into FB 0.5.11, published through PR #60, and installed.
*   **Owner / Thread**: FB-Product / BFM.
*   **Area**: Checkout migration reliability and BFM handoff intake.
*   **Scope**: Detect same-relative-path handoff drift by SHA-256 and metadata;
    model explicit machine-local checkout lifecycle and registration; block CLI,
    MCP, and session mutations outside the canonical checkout; keep task rebind
    visibly open until every pending task has moved.
*   **Out of Scope**: Publication, installation, active-cache replacement,
    merge, consumer-repository mutation, checkout deletion, or implicit
    retirement.
*   **Goal Alignment Session**:
    *   **Objective**: Make checkout migration content-safe, visible,
        reversible, and impossible to close before task rebind.
    *   **Key Results**: Same-path drift fails closed; noncanonical writes fail
        before mutation; lifecycle and task-rebind state are visible; existing
        orphan detection and BFM ordering remain intact.
    *   **Definition of Done**: Focused and full runtime tests, syntax, package
        parity, doctor, whitespace, and a clean local commit pass.
    *   **Gate / Review Point**: Local verified candidate only. Publication,
        installation, cache replacement, merge, and retirement require explicit
        James approval.
    *   **Approval**: approved.
    *   **Justification**: James explicitly directed implementation in this
        clean checkout on 2026-08-07.
*   **Links & Deliverables**: [handoff](docs/handoffs/TASK-FB-CHECKOUT-MIGRATION-GUARD-20260807.md) ·
    [QA](docs/qa/TASK-FB-CHECKOUT-MIGRATION-GUARD-20260807.md).

---

### TASK-075 - User workstream and Product/BFM control centre

*   **Status**: Done — `0.5.9-beta+codex.20260805042523` published, installed,
    and enabled.
*   **Owner / Thread**: FB-Product / BFM
*   **Area**: Onboarding runtime, sidebar migration, skills, public and harness
    documentation, plugin metadata, templates, contracts, and package mirrors.
*   **Scope**: Establish User, Business, Design, Tech, Discovery, and Bugs as
    evidence workstreams; establish Product/BFM as the control centre; converge
    fresh and legacy projects on seven pinned repository-scoped tasks.
*   **Out of Scope**: Consumer-repository mutation in this slice, app-level task
    discovery, implicit execution, merge, publication, reinstall, or deployment.
*   **Goal Alignment Session**:
    *   **Objective**: Make ownership and navigation obvious without weakening
        compatibility or release authority.
    *   **Key Results**: Seven-task setup is repository-scoped and idempotent;
        Product/User migrates to User; Product/BFM is unique; all observed tasks
        are pinned or exact failures are reported; root/package guidance agrees.
    *   **Definition of Done**: Focused runtime and structural contracts,
        package parity, metadata, syntax, links, whitespace, doctor, changelog
        approval, and one final release checkpoint pass.
    *   **Approval**: approved.
    *   **Justification**: James invoked `$bfm` after directing implementation
        of the frozen TASK-075 scope in Product/BFM.
*   **Gate / Review Point**: Complete. James approved the changelog, clean
    release checkpoint, and **Push Live**. PR #59 passed GitHub readiness and
    merged as `3e7f31c`; marketplace upgrade, reinstall, and active verification
    passed.
*   **Links & Deliverables**: [handoff](docs/handoffs/TASK-075.md) ·
    [QA](docs/qa/TASK-075.md) ·
    [plan](docs/superpowers/plans/2026-08-05-user-product-bfm-control-centre.md).

---

### TASK-074 - Graph Engineering positioning

*   **Status**: Done — PR #58 merged as `72bfab0`; marketplace upgraded;
    `0.5.8-beta+codex.20260804153114` installed and enabled.
*   **Owner / Thread**: FB-Product / BFM.
*   **Area**: Public product category, explanation, diagram, plugin guidance,
    marketplace copy, metadata, versioning, and structural contracts.
*   **Scope**: Make **Graph Engineering for Everyday People** the headline;
    explain graph as the delivery map and loops as movement inside it; preserve
    `$bfm` navigation/execution and **Push Live** release authority; package as
    `0.5.8-beta+codex.20260804153114`.
*   **Out of Scope**: Runtime behavior changes, graph database or GraphQL
    concepts, technical identifier migration, consumer-repository changes,
    merge, marketplace publication, reinstall, or deployment before approval.
*   **Goal Alignment Session**:
    *   **Objective**: Give FB a clear, understandable category that accurately
        describes how it connects scattered conversations to product delivery.
    *   **Key Results**: Graph Engineering is the primary active tagline; one
        accessible explanation and primary diagram tell the same story; plugin
        and public metadata agree; historical facts and runtime contracts remain
        unchanged.
    *   **Definition of Done**: Focused positioning, metadata, release, package
        parity, link, syntax, and whitespace checks pass; James approves the
        changelog; one final release checkpoint then passes.
*   **Gate / Review Point**: Complete. James approved the changelog and **Push
    Live**; GitHub readiness, merge, marketplace reinstall, and active checks
    passed.
    *   **Approval**: approved through `$bfm` intake of James's ready Product
        positioning handoff.
    *   **Justification**: Product reconciled the sole incoming handoff and
        selected one bounded release slice with no competing work.
*   **Links & Deliverables**: [handoff](docs/handoffs/TASK-074.md) ·
    [QA](docs/qa/TASK-074.md).

---

### TASK-073 - Evaluation results and meaningful repair

*   **Status**: Done — PR #57 merged as `c1e63f1`; marketplace upgraded;
    `0.5.7-beta+codex.20260804131420` installed and enabled.
*   **Owner / Thread**: FB-Product / BFM, named one-off sidechat exception.
*   **Area**: Eval result visibility and repair quality.
*   **Scope**: Distinguish eval definitions from evaluation results; add a
    compact result table; require sufficient, causally relevant repairs,
    original-scenario rerun, focused regression proof, and no-progress stop.
*   **Out of Scope**: New semantic judge, numeric score, automatic eval
    promotion, plugin version change, publication, merge, or reinstall.
*   **Goal Alignment Session**:
    *   **Objective**: Make eval outcomes understandable while preventing
        cosmetic repairs that merely circle a failed criterion.
    *   **Key Results**: Root/package guidance agrees; selected results link to
        evidence and delivery effect; superficial repairs fail the contract.
    *   **Definition of Done**: Focused root/package eval tests, 58-mirror
        parity, syntax, and whitespace pass.
    *   **Gate / Review Point**: James approved the exact 0.5.7-beta changelog
        wording on 2026-08-04. The release checkpoint and publication passed.
    *   **Approval**: approved.
    *   **Justification**: James explicitly confirmed the named one-off
        sidechat documentation and plugin update.
*   **Links & Deliverables**: [handoff](docs/handoffs/TASK-073.md) ·
    [QA](docs/qa/TASK-073.md).

---

### TASK-072 - Lifecycle truth and historical retrieval

*   **Status**: Done — PR #56 merged as `894d4a1`; marketplace upgraded;
    `0.5.6-beta+codex.20260804045203` installed and enabled.
*   **Owner / Thread**: FB-Product / BFM.
*   **Area**: Active-state orientation, lifecycle reconciliation, archived
    retrieval, and plugin release guidance.
*   **Scope**: Reconcile historical Staging QA truth; keep active board packets
    and workstream cards compact; preserve exact archives, handoffs, QA, and Git
    retrieval; align Product/BFM/setup/coordination guidance and release
    metadata.
*   **Out of Scope**: Technical identifier changes, automatic deletion,
    publication, merge, marketplace upgrade, reinstall, or deployment.
*   **Goal Alignment Session**:
    *   **Objective**: Reduce routine orientation overhead without hiding or
        weakening durable historical evidence.
    *   **Key Results**: Zero unsupported lifecycle closure; current packets
        contain genuine active state; all 21 reconciled tasks remain exactly
        retrievable; ready remains Product intake rather than execution; root
        and package guidance agree.
    *   **Definition of Done**: Focused lifecycle, board, graph, onboarding,
        metadata, parity, syntax, link, and whitespace checks pass; changelog
        wording is approved; the one final release validator then passes.
    *   **Gate / Review Point**: James approved the drafted 0.5.6-beta
        changelog and the historical compatibility repair on 2026-08-04.
        The single release checkpoint passed; invented retrospective OKRs remain
        forbidden. James approved **Push Live** and publication completed.
    *   **Approval**: approved.
    *   **Justification**: James explicitly approved execution of the lifecycle
        truth and historical retrieval plan in this Product/BFM parent task.
*   **Links & Deliverables**: [handoff](docs/handoffs/TASK-072.md) ·
    [QA](docs/qa/TASK-072.md) ·
    [changelog draft](CHANGELOG.md#056-beta--2026-08-04).

---

### TASK-071 - Workstream-to-workstream queued handoffs

*   **Status**: Ready to ship — `0.5.5-beta+codex.20260803212323`; release checkpoint and revised changelog passed; **Push Live** required.
*   **Owner / Thread**: FB-Product / BFM
*   **Area**: Cross-workstream planning and evidence routing
*   **Scope**: Let any main workstream queue a durable planning handoff for
    another named workstream, with no automatic destination work and no
    execution authority.
*   **Out of Scope**: Source execution outside Product/BFM, automatic chat
    discovery, hosted routing, transcript capture, release, or deployment.
*   **Goal Alignment Session**:
    *   **Objective**: Move useful evidence directly between FB workstreams
        without turning Product into a relay or allowing handoff arrival to
        trigger unplanned work.
    *   **Key Results**: A distinct queued artifact type; explicit source and
        destination; user-controlled continuation; Product-ready output remains
        separate; `$bfm` ignores unfinished workstream handoffs.
    *   **Definition of Done**: The approved design is reviewed, implementation
        follows a focused RED/GREEN contract, canonical/package guidance agrees,
        and release remains behind its normal Product checkpoint.
    *   **Gate / Review Point**: James reviews the written design before Product
        writes the implementation plan.
    *   **Approval**: approved
    *   **Justification**: James explicitly approved queue-and-wait behavior for
        workstream-to-workstream handoffs on 2026-08-03.
*   **Links & Deliverables**: [design](docs/superpowers/specs/2026-08-03-workstream-to-workstream-handoffs-design.md) · [plan](docs/superpowers/plans/2026-08-04-cross-workstream-handoffs.md) · [handoff](docs/handoffs/TASK-071.md) · [QA](docs/qa/TASK-071.md).

### TASK-067 - Sidechat execution authority

*   **Status**: Done — published to GitHub `main`, marketplace upgraded, and
    `0.5.4-beta+codex.20260801143809` installed and enabled.
*   **Owner / Thread**: FB-Product / BFM
*   **Area**: Conversation execution authority
*   **Scope**: Define Product/BFM parent execution, workstream-parent planning,
    sidechat read-only behavior, and named one-use sidechat exceptions.
*   **Out of Scope**: Runtime permission machinery, CLI changes, unrelated
    consumer source changes, deployment, or provider mutation.
*   **Goal Alignment Session**:
    *   **Objective**: Prevent accidental sidechat mutation without slowing
        approved Product/BFM parent execution.
    *   **Key Results**: One canonical four-context table, explicit confirmation
        prompt, consumed exception, unchanged safety gates, and concise links from
        BFM plus all six workstream skills.
    *   **Definition of Done**: Focused skill contract, 53-mirror parity,
        metadata, complete validator, doctor, syntax, links, whitespace,
        GitHub merge, marketplace upgrade, reinstall, and active guidance pass.
    *   **Gate / Review Point**: Complete. James approved the changelog, push,
        merge, marketplace upgrade, and active-repository adoption on 2026-08-01.
    *   **Approval**: approved
    *   **Justification**: James supplied a ready Product/BFM handoff in this
        parent task and directed Product/BFM to implement the smallest solution.
*   **Links & Deliverables**: [handoff](docs/handoffs/TASK-067.md) ·
    [QA](docs/qa/TASK-067.md) · [PR #53](https://github.com/friedbeef1/fb-lane-coordination/pull/53).

### TASK-066 - Automatic local verification

*   **Status**: Done — published to GitHub `main`, marketplace upgraded, and
    `0.5.3-beta+codex.20260801141345` installed and enabled.
*   **Owner / Thread**: FB-Product / BFM
*   **Area**: Verification autonomy
*   **Scope**: Make automatic execution the generic default for every safe,
    locally executable test, build, lint, typecheck, simulator/browser smoke,
    package consistency, Git, and deployment-source check available to BFM.
*   **Out of Scope**: Physical-device actions, unavailable credentials or
    accounts, payments, destructive/provider-state changes, subjective Product
    judgment, live release approval, CI automation, or a new test runner.
*   **Goal Alignment Session**:
    *   **Objective**: Remove routine test work from the user while preserving
        real human, external-access, and release boundaries.
    *   **Key Results**: Generic BFM and evidence guidance require automatic
        local verification, record results before asking for input, and name
        the narrow categories that still require the user.
    *   **Definition of Done**: The focused root/package skill contract fails
        before the guidance, passes after it, package mirrors match, and the
        isolated candidate is clean and committed.
*   **Gate / Review Point**: Complete. Focused skill contract, complete release
        validator, package parity, syntax/whitespace, doctor, GitHub `main`,
        marketplace upgrade, reinstall, and active-cache verification passed.
    *   **Approval**: approved
    *   **Justification**: James explicitly requested that all tests Codex can
        perform be run automatically and that this become generic FB behavior.
*   **Links & Deliverables**: [handoff](docs/handoffs/TASK-066.md) ·
    [QA](docs/qa/TASK-066.md) · release build
    `0.5.3-beta+codex.20260801141345`.

### TASK-093 setup settlement — approved follow-up

James asked to settle Tough Talks and MÉJA. Owner: task 01a0ccc1, Product/BFM. Scope: tested native-inventory/parent-task-root compatibility, existing-task title/pin reconciliation and current receipts. Locks: tools/fb-onboarding.cjs, tools/fb-lane.cjs, focused onboarding/migration tests and consumer copies, exact setup records. No app source, deployment, task creation, history deletion or unrelated task mutation. Existing seven role task IDs remain fixed; additional noncanonical tasks remain intact.

Settlement outcome: both projects now have their original seven lanes pinned and verified. TT parent-root compatibility and native project receipt are repaired; zero migration rebindings remain. Focused tests and independent review pass. Source repair is local, mirrored and preserved; no new global publication or app deployment.
