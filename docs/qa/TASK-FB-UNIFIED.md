---
type: fb-qa-artifact
task: TASK-FB-UNIFIED
status: checking
---

# Unified distribution verification

## Candidate

Build `0.11.5-beta+codex.20261214120520`. GitHub main at e1f7a8f is the base. The release includes reusable delivery changes only.

## Focused verification

Check delivery state transitions, checkout recovery, handoff coverage, the Product and specialist prompts, package parity and stale-install detection. Exercise 0.10.6 and 0.11.4 upgrades in isolated profiles before changing the active one.

## Release checkpoint

The first readiness run on cf7d029 caught a missing evaluation link in generated project guidance. Focused evaluation also caught missing repair instructions in the BFM skill. Restored both, aligned the FAQ and retained the existing checks. Plan: the repaired candidate requires full local and GitHub validation, then Git-backed installation and a second read-only parity check.
