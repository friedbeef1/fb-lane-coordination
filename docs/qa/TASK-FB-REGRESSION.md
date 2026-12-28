---
type: fb-qa-artifact
task: TASK-FB-REGRESSION
status: passed
---

# Permanent regression checks

## Candidate

Build `0.11.6-beta+codex.20261228123158` from GitHub main a68c0e4.

## Focused verification

The local checker rejected missing tests, lost IDs, duplicated evidence, skipped results and candidate drift. Quick checks preserved the existing project command and rejected register deletion.

## Release checkpoint

Result: passed on 439c591. The first two focused checks caught oversized BFM and workflow text. Shortened both without relaxing the limits. Candidate preflight, 22 focused tests, the full local validator, 107 package mirrors and [GitHub validation](https://github.com/friedbeef1/fb-lane-coordination/actions/runs/52225550147) passed. The register checker accepted the candidate receipt on first adoption.

## Live release verification

BFM ran · 28 Dec 2026 · Permanent regression checks. [PR #83](https://github.com/friedbeef1/fb-lane-coordination/pull/83) merged 439c591 as 12b9fa1. The installed Git marketplace package matched all 111 files. Product owns future release verification. The merge tree matched the candidate. The Git marketplace upgrade and reinstall reported the new build enabled. Project-specific test execution is separate from this framework release.
