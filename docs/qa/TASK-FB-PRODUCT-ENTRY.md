---
type: fb-qa-artifact
task: TASK-FB-PRODUCT-ENTRY
record_model: normalized-v1
status: checking
---

# Product-first release checks

## Candidate

GitHub build `0.10.6-beta+codex.20261214023903` in [PR #79](https://github.com/friedbeef1/fb-lane-coordination/pull/79). Compare the package against main at 70475a3. Release changes after 9ae7455 cover versioning, documentation, metadata checks and required records.

## Focused verification

The old Product prompt failed the regression test. Updated Product planning and six specialist prompts passed in both source and package. The 97 focused checks and [GitHub readiness](https://github.com/friedbeef1/fb-lane-coordination/actions/runs/49199284181) passed at 9ae7455. Release preflight required explicit approval, normalized records, QA and changelog links. Those records accompany the package. A disposable Git marketplace profile installed 0.10.5 before the upgrade test.

## Release checkpoint

Plan: run the targeted gate, metadata and onboarding checks, full readiness validator and GitHub CI. After merge verify the SHA, upgrade the disposable Git marketplace profile, compare all installed files and exercise fresh project setup. The separate local marketplace is outside this public update.
