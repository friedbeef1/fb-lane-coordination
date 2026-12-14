---
type: fb-lane-handoff
task: TASK-FB-UNIFIED
lane: fb-product
status: done
approval: approved
record_model: normalized-v1
---

# One GitHub release source

14 December 2026 · Product request following [the earlier routing release](TASK-FB-PRODUCT-ENTRY.md). Build `0.11.5-beta+codex.20261214120520`.

## Goal Alignment Session

Product Goal: Keep the installed plugin aligned with the reviewed public package.
Lane OKR Fit: aligned with a single release source and evidence-based delivery.
Mini-loop Evidence: The previous public and local packages had different delivery tooling and instructions.
Evidence Against Product OKR: Publishing a development checkout wholesale would expose unrelated project records.

## Approved Decision

The maintainer explicitly authorised Push Live for 0.11.5 and switching the maintainer installation to the GitHub marketplace after verification.

## Build Brief

Approved scope: Reconcile public 0.10.6 with reusable changes from local 0.11.4. Preserve Product-first intake, bring across queued delivery, safety guidance, recovery and result handling. Verify GitHub installation and future release checks.
Changelog expectation: required.
Release boundary: GitHub main, its Git marketplace and the authorised maintainer installation. Preserve project history, existing checkouts and unrelated settings. Directory submissions are separate.

## Task Receipt

Approved brief and decisions: Release the unified build and make GitHub authoritative.
Confirmed assumptions and approved scope changes: Use the reviewed public tree as the base. Keep private development history and project-specific evidence outside the public diff.
Branch, source commits, and changed surfaces: codex/fb-unified-0.11.5 from e1f7a8f. CLI, tests, package, skills, templates, documentation and installation verification.
Checks, failures, recovery, and results: Both upgrade paths, the repaired readiness checks and the installed package comparison passed.
Review state, direct links, limits, and external gates: [QA evidence](../qa/TASK-FB-UNIFIED.md) tracks release checks separately from project rollouts.
Repository state: Published through PR #81 at 33b5a5e.
Remaining owner and action: Product completed publication and installation. Open a new Codex task to load the updated skills.
Changelog: updated — [Changelog](../../CHANGELOG.md#0115-beta--2026-12-14).

## Live release verification

- [PR #81](https://github.com/friedbeef1/fb-lane-coordination/pull/81) merged candidate `401ce8e2c0e00b5e9fad00afda4ddd532cf93e69` as [33b5a5e](https://github.com/friedbeef1/fb-lane-coordination/commit/33b5a5e3235a28e4cc6f53b026d6c16dcf1e1ba9). The published tree matched the tested candidate.
- The maintainer switched from a local checkout to the official Git marketplace on main. Codex reported `0.11.5-beta+codex.20261214120520` installed and enabled. Two read-only comparisons verified the marketplace and all 109 installed files against GitHub. The other 23 installed plugins and 10 marketplace registrations retained their versions, enablement and sources as applicable.
- Fresh setup and an existing project both passed using the installed runtime. All seven role prompts worked. Project instructions and board history survived. Existing conversations reload skills in a new task.
- Future authorised releases refresh the Git marketplace, install the published package and run the [read-only comparison](../../tools/fb-github-sync.cjs). There is no background polling. The old checkout remains available for recovery.

## Product/BFM Result

BFM ran · 14 Dec 2026 · Flow Builder 0.11.5. Published on GitHub and verified on the maintainer installation. [Evidence](../qa/TASK-FB-UNIFIED.md#live-release-verification).

Final status: Done. Product owns the parity check at the next authorised release.
Return delivery: Product-only request, reported directly in the originating conversation.
