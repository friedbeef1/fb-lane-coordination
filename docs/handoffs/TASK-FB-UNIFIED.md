---
type: fb-lane-handoff
task: TASK-FB-UNIFIED
lane: fb-product
status: in progress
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
Checks, failures, recovery, and results: Verify both upgrade paths and exact installed package contents during the release checkpoint.
Review state, direct links, limits, and external gates: [QA evidence](../qa/TASK-FB-UNIFIED.md) tracks release checks separately from project rollouts.
Repository state: Dedicated release branch cut from GitHub main.
Remaining owner and action: Product owns verification, merge and authorised installation.
Changelog: updated — [Changelog](../../CHANGELOG.md#0115-beta--2026-12-14).
