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

Plan: run the candidate preflight, full readiness and GitHub checks, then verify GitHub main, the Git-backed marketplace and all installed files. Prove a second check is a no-op.
