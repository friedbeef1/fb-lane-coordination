---
type: fb-qa-artifact
task: TASK-FB-REGRESSION
status: checking
---

# Permanent regression checks

## Candidate

Build `0.11.6-beta+codex.20261228123158` from GitHub main a68c0e4.

## Focused verification

The local checker rejected missing tests, lost IDs, duplicated evidence, skipped results and candidate drift. Quick checks preserved the existing project command and rejected register deletion.

## Release checkpoint

Planned: run readiness validation, GitHub checks and compare the active installation with the reviewed public package.
