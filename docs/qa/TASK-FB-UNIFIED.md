---
type: fb-qa-artifact
task: TASK-FB-UNIFIED
status: passed
---

# Unified distribution verification

## Candidate

Build `0.11.5-beta+codex.20261214120520`. GitHub main at e1f7a8f is the base. The release includes reusable delivery changes only.

## Focused verification

119 tests passed on the final candidate, covering delivery coordination, intake, checkout recovery, autonomy, onboarding, metadata, positioning and installation drift. The comparison rejected a stale installation and changed, missing, linked and extra files. All 105 declared package mirrors matched.

Two isolated Codex profiles upgraded from public 0.10.6 and local 0.11.4 to the exact candidate fetched from GitHub. Both verified identical installed files, new and existing projects, preserved instructions and board history, Product-first intake and all six optional specialist prompts.

## Release checkpoint

Result: passed on 401ce8e. The first pass on cf7d029 caught a missing evaluation link. A focused check also caught incomplete recovery guidance. Restored both and aligned the FAQ. All 19 evaluation checks, targeted candidate preflight, the local regression suites and [GitHub validation](https://github.com/friedbeef1/fb-lane-coordination/actions/runs/49284017779/job/151633840289) passed. The local validator stopped at doctor because it identified its own long-running parent shell. After the wrapper exited, doctor reported Ready and the remaining committed-diff whitespace check passed separately on the unchanged commit. GitHub ran the complete validator successfully.

## Live release verification

- [PR #81](https://github.com/friedbeef1/fb-lane-coordination/pull/81) merged candidate `401ce8e2c0e00b5e9fad00afda4ddd532cf93e69` as [33b5a5e](https://github.com/friedbeef1/fb-lane-coordination/commit/33b5a5e3235a28e4cc6f53b026d6c16dcf1e1ba9). The published tree matched the tested candidate.
- The maintainer switched from a local checkout to the official Git marketplace on main. Codex reported `0.11.5-beta+codex.20261214120520` installed and enabled. Two read-only comparisons verified the marketplace and all 109 installed files against GitHub. The other 23 installed plugins and 10 marketplace registrations retained their versions, enablement and sources as applicable.
- Fresh setup and an existing project both passed using the installed runtime. All seven role prompts worked. Project instructions and board history survived. Existing conversations reload skills in a new task.
- Future authorised releases refresh the Git marketplace, install the published package and run the [read-only comparison](../../tools/fb-github-sync.cjs). There is no background polling. The old checkout remains available for recovery.
