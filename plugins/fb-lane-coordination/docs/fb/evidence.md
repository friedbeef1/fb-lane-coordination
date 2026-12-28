# Evidence and review

The graph is the product-delivery map. Workstream loops investigate and improve
parts of it. Product/BFM navigates the graph, and Codex executes its approved
sequence.

Focused proof attaches evidence to each slice. The complete canonical candidate
receives one whole-candidate review and one final release checkpoint.
Full recovery follows [Autonomous BFM](autonomy.md); each correction reruns
only the affected proof within the cumulative issue budget. Slice proof does not create a separate
reviewer or re-review ceremony. Existing safety and release evidence gates
remain unchanged.

Before claiming a substantial unpushed candidate review-ready, preserve its exact source in a
commit on a durable branch and record a verified local Git bundle or equivalent
preservation receipt. A temporary worktree alone is not durable. Record the
branch, commit, bundle path, and verification result in QA; this does not
authorize any automatic push, merge, or release.

Store complete command output and verification fingerprints in the authoritative
QA artifact described by [records.md](records.md). Handoffs and chat link to it
instead of copying logs.

<!-- fb-security-first-delivery-start -->
## Security-first, risk-proportionate delivery

Deliver the smallest approved change that achieves the goal. Preserve the working
candidate, newer accepted work and personal data. Select checks by changed risk,
not coverage totals or ceremonies; stricter project rules remain controlling.

Classify each finding before making it a blocker:

- Confirmed security vulnerabilities, privacy breaches, data loss, crashes and
  broken core journeys block the affected candidate until safely resolved or
  explicitly dispositioned by the authorized owner under existing gates.
  Credible unresolved material security risk requires its smallest discriminating
  check; lack of reproduction alone does not prove safety.
- Hardening suggestions, minor attribution errors, test portability, polish and
  subjective preferences are normally nonblocking backlog. Elevate one only for
  concrete user impact or an applicable explicit requirement.
- Missing verification is unknown, not a pass or confirmed defect. Runner,
  capacity, signing and delivery failures are execution/release gates, not proof
  that the application crashed or is vulnerable. Name the actual gate.

For each approved change, record the candidate, changed behavior, concrete risk,
smallest meaningful check and completion condition. Implement without per-slice
QA/test or reviewer gates. Product coordinates one integrated final candidate
QA/UAT/security/core-journey window, including the applicable release checkpoint.
Repair real failures within that same window and confirm affected failed proof
only; reuse valid unaffected evidence under [verification reuse](records.md).
Stop when that evidence is sufficient; recovery allowances are
ceilings, not work quotas. A failed unchanged run does not authorize a retry.

Use supported build stages with bounded settings appropriate to the actual Mac.
Qualify a smaller method by evidence; preserve safety floors and shared-resource
ownership. Existing specialists retain scoped decisions, implementation and
quality evidence; Product/BFM coordinates priorities, dependencies, conflicts and
overall release acceptance. Continue authorized routine work without another
go-ahead. Report source, tests, artifacts, installation and deployment separately.

| Situation | Smallest sufficient response |
|---|---|
| Small copy-only change | Relevant content/link/layout check; no unrelated full app suite. |
| Changed storage admission formula | Boundary/save/data-preservation checks; reuse valid unrelated proof. |
| Credible media-disclosure path | Investigate entrypoint-to-sink reachability; hold affected release while unresolved material risk remains. |
| Reproduced save crash or lost trail | Candidate blocker: fix the cause and run the original case plus regression. |
| TEST-only analytics attribution error | Normally nonblocking for an otherwise safe private trial; state impact and configuration/consent prerequisites without assuming those gates passed. |
| A development test assumes /tmp | Test portability, not an installed-app crash; honor any explicit platform requirement. |
| A build chat cannot receive work | Execution gate; report tests unrun, not a fabricated app failure or permission to duplicate the executor. |
| The candidate changes after passing checks | Invalidate affected proof only; retain valid unaffected results. |
| Scoped checks, review and required final checkpoint pass | Stop the loop; report the actual result and remaining Push Live gate. |

This policy promises neither zero vulnerabilities nor conflict-free execution.
Privacy, credential/spend, signing, device, ownership, lane, passive-handoff and
release gates remain. Only **Push Live** retains its existing release authority.
<!-- fb-security-first-delivery-end -->

Use the seven-field Project Start Brief and Build For Me (BFM) boundary from
[start.md](start.md). Execution begins only after approval and explicit `$bfm`;
then prepare the execution and review evidence here.

For an opted-in [generic control loop](control-loop.md), keep pairwise
criterion results and distinct focused/comparison/safety/integration/release
gate references in the QA artifact. Link to clone-local stage-event summaries
and counts; do not copy JSONL or raw agent material into committed Markdown.

## Test This Now

Harness-v2 review enforcement is opt-in. New Full BFM handoffs use
`fb_harness: v3`, which preserves the v2 review rules and adds the canonical
[changelog closeout decision](workflow.md#internal-approval-record). Historical
v2 handoffs remain valid. Add `fb_harness: v2` to an older detailed
handoff and use one exact visible `Review state` value:

- `not reviewable`
- `runnable sandbox`
- `staging candidate`
- `completed build`

An approved initial v2 handoff must contain both `## Project Start Brief` and
`## Build Brief`. Historical and other non-v2 handoffs are exempt. A v2 handoff
with `Review state: not reviewable` is also exempt from review-packet checks.
The other three states are reviewable and require a complete `## Test This Now`
packet before `doctor` will accept them.

The board enum `Staging QA` means only that a candidate awaits verification.
Record its actual environment separately as local, sandbox, staging, or
completed build; the enum alone is not evidence of a staging deployment.

For an accessible candidate, record this canonical bullet/bold packet. Do not
leave `TODO`, `TBD`, example tokens, or angle-bracket prompts in place. System
verification is primary; review links are optional and `Your input needed: none`
does not ask the user to perform routine manual testing:

- **System verification:** passed — smoke/result/evidence are recorded below.
- **Your input needed:** none.
- **Outcome type:** Runnable sandbox for the approved build
- **Direct links:** Optional review links — replace the example
  `[Open the review surface](review/sandbox.html)` with the actual candidate URL.
- **Exact steps and expectations:**
  1. System smoke opens the candidate and records the result/evidence.
  2. System verification confirms the approved flow and expected result.
- **Pass criteria:** System smoke passes and its recorded evidence matches the approved flow.
- **Known limits:** External account and device coverage are not included in this review.
- **Failure-report format:** what happened, what was expected, link or screenshot, and environment.
- **What was evaluated:** selected eval IDs and authority with the evaluated surface.
- **Exact scenarios and expected results:** original scenario plus concrete expectation.
- **Known quality gaps:** unresolved gaps or an explicit scoped none/limit.
- **Required user judgment:** only subjective judgment, unavailable access, a real
  device/account/payment/permission gate, a scope-changing decision, or final
  release approval not replaced by checks.

Local Markdown links must resolve relative to the handoff file. Remote links
are checked only for valid Markdown-link shape and are not fetched.

If access is absent, state `Status: blocked — review access is missing`; do not
call it ready to test. For a not-yet-runnable v2 handoff, use the
[canonical beginner pause card](guardrails.md#canonical-beginner-pause-card)
with a concrete next action:

```md
Paused here

Why: Blocked — no review environment yet; review access is missing.
What FB already tried: Confirmed that no runnable review environment or direct link is available.
What can continue safely: Product/BFM can prepare the environment and preserve completed verification evidence.
What I need from you: Nothing yet unless Product/BFM identifies an external access decision only you can make.
Next action and owner: Product/BFM owns review-access recovery.
Next Product/BFM action: Create the runnable review environment and add its direct Markdown link.
What happens after: FB verifies the link, updates Test This Now, and returns the candidate for review.
```

This remains blocked until Product/BFM completes the action and supplies the
runnable review environment.

System-run smoke is the default review contract. An accessible candidate says
`System verification: passed`, records its smoke/result/evidence, may include
review links, and says `Your input needed: none`. A handoff file is a Markdown
artifact: it is not itself an owner transfer, review package, or release
checkpoint.

BFM runs every relevant, safe, locally executable verification check automatically before
requesting user input. Do not ask the user to run a routine test or check that
Codex can perform with the available repository, browser, simulator, build
toolchain, or non-destructive deployment access. Record the command, result,
environment, and recovery in the QA artifact. User action remains appropriate
only for a physical device, unavailable credential or account access, payment
or provider-state approval, destructive external change, subjective Product
judgment, or explicit live release approval.

## Verification Handoff

Before testing is handed to the user, add `## Verification Handoff` to the
detailed task handoff with the candidate branch or commit, test-plan link,
exact commands, environment, results, runnable evidence links, manual pass
criteria, and recovery already attempted. Record the next Product/BFM recovery
action. Missing or stalled checks are pending or blocked evidence; ordinary
recovery stays with Product/BFM. Ask the user only for a real approval or an
external manual, device, or account gate.

When evals are selected, Verification Handoff and Task Receipt include
`Selected eval results and evidence`. A failure closes only with the original
scenario rerun, fresh evidence, root cause, regression case, record/Git
consistency, visible limits, and approval for changed user decisions. See
[evals.md](evals.md).

At a release checkpoint, evidence also records the passing changelog decision
against the exact candidate commit. A missing, stale, unresolved, or
candidate-mismatched decision cannot be reused and cannot reach **Ready to
ship**.

### Release preflight and proof environment

Every new normalized Full BFM handoff declares
`record_model: normalized-v1`. Historical records remain valid without a
retrofit, but the selected release task is always checked as a complete current
record—even if its marker was accidentally omitted. After the exact candidate
and release records are committed, run the targeted release preflight before
the broad validator:

```bash
node tools/fb-release-preflight.cjs --task TASK-ID --phase candidate --base BASE --candidate CANDIDATE
```

The preflight reports the complete handoff, board Goal Alignment, Build Brief,
Task Receipt, QA, changelog, status, link, commit-range, and clean-candidate
invariant in one pass. Repair the complete record once; do not wait for a broad
validator to reveal one missing field at a time.

Choose proof by environment:

| Environment | Authoritative proof |
|---|---|
| Canonical source checkout | Source/runtime contracts, package generation and parity, targeted record preflight, Doctor, and the repository release validator. |
| Fresh clone or CI | Portability, clean-checkout behavior, package generation, and supported repository tests without clone-local state. |
| Configured marketplace | Proven source identity and the refresh route appropriate to its local or Git source type. |
| Installed cache | Exact installed version and package identity, skill discovery, runtime syntax or exports, bundled manifest, and local-command resolution. |

An installed cache is not a source checkout. Do not use a root-only package
manifest or source-layout test as installed-runtime authority. Public release
copy stays product-generic; named consumer-project evidence belongs in the
linked QA artifact.

Use the [standing delegated approvals](workflow.md#standing-delegated-approvals)
contract. Candidate-bound evidence records Product/BFM's changelog approval and
single release-checkpoint authorization without a user prompt. Ask the user
only when the wording exposes a changed user or product decision, material
scope, or sensitive gate. **Push Live** remains separate release evidence.

## Quality and cleanup

When verified failure or rework yields a reusable lesson, link the QA evidence
from the compact [project-learning receipt](learning.md#closeout). Evidence may
confirm or reject a later lesson; it never grants an extra repair attempt.

Evidence names the exact split: delivered work, checks that passed, and any
remaining gate. UI work also needs actual visual verification: text must not
clip or spill, expected theme/assets must load, and responsive/interactions must
be checked. If external services were touched, record test mode, created
records/resources, cleanup evidence, or the pending cleanup gate.

## Permanent regression checks

During an authorised setup or first implementation, inventory existing tests and seed a nonempty `.fb-regressions.json` array at the repository root. Link native suites instead of replacing them. During intake read the register without running it. For each confirmed bug, retain its stable ID, trigger, expected outcome, affected surfaces and a failing example. Reuse existing coverage when it reproduces the problem. Verify failure before fixing where safe, then record a pass. For an unavailable baseline record why. Keep prior IDs through replacements and document changes in the handoff.

Example entry in the array:

```json
[{"id":"card-title","risk":"Caption hides a face","surface":"Mobile and desktop, both themes","kind":"automated","test":"tests/card.test.js","steps":"Open the card with a long title at both widths","expected":"Caption clears the face"}]
```

For a manual check use kind `manual`, replace test with `owner` and `reason`, and give reproducible steps. Use synthetic fixtures. Never copy private input, recordings or credentials into evidence. Review changes against the trusted prior register. Never run untrusted commands from a register. Test changes require the same scrutiny as code.

Use the bundled checker from the plugin root. Save the prior array from the approved base outside the checkout. Use a dash only on first adoption when no register existed. Report that distinction.

```sh
node tools/fb-regression.cjs ROOT PRIOR.json
node tools/fb-regression.cjs ROOT PRIOR.json CANDIDATE RECEIPT.json
```

Run relevant checks during the single integrated QA window. Include the original flow, equivalent entry points, recovery and supported platform variants. For visual bugs check actual rendering, bounds and overlap at narrow and wide sizes with long content, themes and offline modes where offered. For every release and Ready to ship decision run all registered cases and supported journeys on the exact candidate. Use an immutable build identity covering uncommitted changes and assets. Never carry results across builds.

Product must review actual output and verify a receipt before sign-off. Use the first command's digest, candidate and a results array containing one row per ID, with id, status, environment and evidence reference. Example row:

```json
{"id":"card-title","status":"passed","environment":"Chromium 412 and 1280, both themes","evidence":"qa/report.md#card-title"}
```

The second command checks completeness and identity, not truth of evidence. It never runs tests or publishes. Missing, failed, skipped, stale or blocked checks prevent sign-off. Report owner, reason and next step. Keep the existing release and safety gates. Add the check to existing authorised CI where appropriate. Otherwise record the local command and run it during BFM. No extra lane, background execution or service is required.
