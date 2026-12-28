---
type: fb-lane-handoff
task: TASK-FB-REGRESSION
lane: fb-product
status: done
approval: approved
record_model: normalized-v1
---

# Permanent regression checks

Build `0.11.6-beta+codex.20261228123158`.

## Goal Alignment Session

Product Goal: Keep known failures covered across future changes.
Lane OKR Fit: aligned with verified delivery.
Mini-loop Evidence: Checks tied to only one screen missed equivalent flows.
Evidence Against Product OKR: Running a register check alone cannot verify a real product outcome.

## Approved Decision

Maintainer authorised Push Live for the Flow Builder framework only.

## Build Brief

Approved scope: Add a local regression register, evidence checker, Quick check selection and instructions for new and existing projects.
Changelog expectation: required.
Release boundary: Only reusable Flow Builder changes and installation from GitHub main. Exclude private project data and app releases.

## Task Receipt

Approved brief and decisions: Preserve regression cases across projects and updates.
Confirmed assumptions and approved scope changes: Use existing project suites, manual steps for device checks and no additional service.
Branch, source commits, and changed surfaces: codex/permanent-regression-28 from a68c0e4. Skills, tools, tests, mirrors and guides.
Checks, failures, recovery, and results: Local negative and positive register tests passed. Integrated checks passed after shortening the shortcut and workflow text.
Review state, direct links, limits, and external gates: [QA evidence](../qa/TASK-FB-REGRESSION.md) covers candidate and release.
Repository state: Published on GitHub main in PR #83.
Remaining owner and action: Product repeats verification on the next release.
Changelog: updated — [Changelog](../../CHANGELOG.md#0116-beta--2026-12-28).

## Product/BFM Result

BFM ran · 28 Dec 2026 · Permanent regression checks. [PR #83](https://github.com/friedbeef1/fb-lane-coordination/pull/83) merged 439c591 as 12b9fa1. The installed Git marketplace package matched all 111 files. Product owns future release verification. [Evidence](../qa/TASK-FB-REGRESSION.md#live-release-verification)
