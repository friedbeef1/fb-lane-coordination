# Local tools — no MCP required

Flow Builder (FB) is a Codex plugin containing skills and a local Node.js
coordination engine. The installed plugin does not register an MCP server.
Codex calls the engine through local commands; people still use `$fb-setup`
and `$bfm`. No hosted FB service or additional account is required.

## Structured operations

### Minimal delivery operation

For a plan preview use the enabled FB-Lane plugin's bundled runtime, including
when the project has an older local tool. Resolve the active installation from
Codex plugin metadata and pass a request file containing
`{"workspacePath":"/absolute/canonical/project","event":{"type":"preview"}}`.

```sh
node "$FB_PLUGIN_ROOT/tools/fb-lane.cjs" local fb_delivery_coordinate "$request"
```

The preview returns `queue` for selectable work and `coverage` for all handoffs,
seven workstream cards and their references, amendment headings and missing local
handoff links. Use both before presenting the sequence. Follow project-specific
audits and reconcile handoffs supplied outside the repository too.

The default protocol uses `fb_delivery_coordinate` through the same local
transport. Supply `workspacePath` and `event`. `preview` is read-only and passive;
`select` requires the exact Product `actor`, actual user `intent: "$bfm"`,
`invocationRef`, `briefRef`, all candidate `dispositions` and included `slices`
with `task`, named `owner`, explicit repository-relative `paths`, and optional
shared `resources`. Do not place credentials/transcripts in these references.

`reserve` takes the selected `task`; it blocks conflicting paths/resources and
changed handoffs. Actual shared jobs also require current `resourceAdmission`
from the existing qualified guard/operator (`resources`, `expiresAt` epoch
milliseconds and actual `proofRef`). This supplied evidence is not independently
authenticated by the core; inspect the original authoritative receipt before use.
Never manufacture admission to clear a gate or create a second resource guard.

After an actual native operation, record `dispatch` with `outcome` and
`receiptRef`; accepted delivery is only dispatched, not running. `start` needs
actual `jobRef` and `evidenceRef`. `finish` needs `terminalRef`, `candidateRef`
and `evidenceRef`. `retire` needs actual terminal/cancellation and evidence
references. Unknown dispatch remains blocked and keeps ownership. `status` reads
the current clone-local state. No event cancels native jobs or edits app source.

The state is `.git/fb-delivery-v2.json` in the common Git directory; an exclusive
transaction lock prevents simultaneous claim writes across linked worktrees.
Interrupted transaction locks fail closed for owner recovery, never expire into
an automatic takeover. Legacy active board locks remain visible to reservations.
Do not move an old uncertain invocation into a new executor without terminal proof.

Write the arguments as a JSON object in a temporary request file, then run:

```bash
node tools/fb-lane.cjs local fb_project_context /absolute/path/request.json
```

Example request:

```json
{"workspacePath":"/absolute/project/root","taskId":"TASK-001","question":"What prerequisites are still blocked?"}
```

Use the project-managed runtime after setup, or the absolute path to the
verified plugin's `tools/fb-lane.cjs` before setup. Explicitly provide the
target `workspacePath` when invoking a bundled runtime from another directory.
Never guess a cache version or edit installed package files.

Success returns `{"ok":true,"result":{"content":[{"type":"text","text":"..."}]}}`.
Failure returns `{"ok":false,"error":"..."}` and a nonzero exit code.
The result text may contain structured JSON. Read the exit status and result;
never describe a failed call as an empty queue or completed action. JSON input
is a regular file limited to 1 MiB. Do not include secrets or transcripts.

| Operation | Arguments besides optional `workspacePath` |
|---|---|
| `fb_lane_status` | Optional `context` or `details` boolean |
| `fb_project_context` | `taskId`, concrete `question` |
| `fb_lane_claim` | `taskId`, `lane`, optional comma-separated `lockedFiles` |
| `fb_lane_submit` | `taskId`, optional `stagingUrl` |
| `fb_lane_merge` | `taskId`; requires the existing explicit Push Live authority |
| `fb_checkout_migration_inventory` | `canonicalPath`, `formerPaths`, `repository`, `taskInventory` |
| `fb_checkout_migration_commit` | Inventory arguments plus `dispositions` |
| `fb_checkout_migration_rebind` | `repository`, `taskInventory` |
| `fb_learning_record` | Validated `receipt` |
| `fb_learning_status` | Optional `workTypes` array |
| `fb_learning_apply` | `lessonId`, `observation` |
| `fb_control_event_validate` | Flat event fields from the control-loop contract |
| `fb_control_event_record` | Same event fields; persists validated evidence |
| `fb_control_route` | `artifactRef` and the control-loop routing criteria |

Existing `status`, `doctor`, `bootstrap`, `claim`, `submit`, `migration`,
`learning`, and `session` commands remain supported. All operations retain
their existing validation and authority requirements. Local commands do not
grant permission to execute, push, merge, publish, or deploy.

### Recovery when a former checkout has lost its Git inventory

Normal migration still requires complete inventories. Do not recreate the old
folder, omit a known former root or copy a receipt to bypass this requirement.
With a specific human canonical-recovery decision, Product may use:

`node tools/fb-lane.cjs migration recovery-inventory <request.json>`

then `node tools/fb-lane.cjs migration recover <request.json>` after dispositioning
every returned difference. Preserve the exact inventory response in the commit
request's `reviewedInventory`; the CLI rejects changed evidence or extra/missing
disposition IDs rather than regenerating what was reviewed. The request contains `canonicalPath`, exact current
`repository` and complete native `taskInventory`, `priorManifestPath` (the genuine
registered source), `priorManifestSha256`, durable `approvalRef`, and
`unavailableFormerRoots: [{path, reason}]`. Commit also requires `dispositions`
keyed by the returned difference IDs. Both the existing onboarding receipt and
native inventory must retain the prior manifest's seven original task IDs.

Recovery preserves the old registry bytes and former folder. The compatible v1
receipt labels retained snapshots `inventoryState: unavailable` and records
`recovery.status: accepted-historical-gap`; this is not a claim that unavailable
history was fully inventoried. Readable roots are still inspected. Changed prior
hashes, stale current evidence, partial identities and existing target receipts
fail closed. Product must read back through the actual installed runtime before
returning execution to the existing app owner. No release or app work is implied.
The prior active canonical root itself must have lost its Git root. A readable
root with a failed file inventory is not a lost checkout. The configured registry
is the trust root; a request cannot select another registry or overwrite an
existing target receipt, even if malformed.

Sidebar task tools are Codex capabilities, not FB's former MCP server. Keep
exact-project identity and delivery receipts; report unavailable native task
capabilities honestly. Never replace existing tasks just because FB is upgraded.

## Compatibility and proof

The unregistered `mcp` command remains for older integrations and regression
tests. The plugin's normal path never starts it. Both interfaces call the same
operation implementation; no second coordination engine is maintained.

Verify an isolated package with `tools/fb-local-operations.test.cjs`, runtime
doctor and the affected coordination contracts. A local package test is not
proof of marketplace acceptance, global installation or consumer rollout.
