---
type: fb-qa-artifact
task: TASK-FB-PRODUCT-ENTRY
record_model: normalized-v1
status: passed
---

# Product-first release checks

## Candidate

GitHub build `0.10.6-beta+codex.20261214023903` in [PR #79](https://github.com/friedbeef1/fb-lane-coordination/pull/79). Compare the package against main at 70475a3. Release changes after 9ae7455 cover versioning, documentation, metadata checks and required records.

## Focused verification

The old Product prompt failed the regression test. Updated Product planning and six specialist prompts passed in both source and package. The 97 focused checks and [GitHub readiness](https://github.com/friedbeef1/fb-lane-coordination/actions/runs/49199284181) passed at 9ae7455. Release preflight required explicit approval, normalized records, QA and changelog links. Those records accompany the package. A disposable Git marketplace profile installed 0.10.5 before the upgrade test.

## Release checkpoint

Result: passed on 58c9019. Targeted candidate preflight, all 97 focused tests, the readiness validator and [GitHub validation](https://github.com/friedbeef1/fb-lane-coordination/actions/runs/49199905010/job/151354781834) passed. Fresh GitHub checkout matched the tested tree and passed package parity, metadata, doctor and readiness checks.

## Live release verification

- [PR #79](https://github.com/friedbeef1/fb-lane-coordination/pull/79) merged release candidate `58c9019c37126d2dc3f7d0cee30c0fd6ae7e9172` as [74b2442](https://github.com/friedbeef1/fb-lane-coordination/commit/74b2442e18ee9f801e3be841cdbe41404938c89f) on 14 December 2026. The trees matched. These release records follow the published package.
- An isolated Git marketplace profile upgraded from 0.10.5 using `codex plugin marketplace upgrade fb-lane` and `codex plugin add fb-lane-coordination@fb-lane`. Codex reported the plugin installed and enabled. Its marketplace checkout resolved to the merge commit. All 105 files matched, including both manifests, the release skill and runnable tools.
- Fresh setup and a project upgraded from 0.10.5 both showed Product/BFM first. The six direct specialist prompts stayed idle at setup. Existing project instructions and board history survived. The public README showed the exact version and linked to the routing guide.
- This release covers GitHub and its Git-backed marketplace. Separate developer installations and directory submissions were unchanged.
