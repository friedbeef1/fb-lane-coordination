---
name: bfm
description: Use when Product/BFM selects, coordinates, executes or closes queued workstream handoffs.
---

# Build For Me

Start in Product/BFM by default. [Route the goal once](../../docs/fb/start.md#how-product-distributes-a-request).
Direct specialist chats remain optional. Planning can precede `$bfm`.
Only an explicit user `$bfm` in Product/BFM starts implementation.
Setup and notices stay passive.

For setup or identity drift, follow [project-coordination-setup](../project-coordination-setup/SKILL.md).
Use `node tools/fb-onboarding.cjs needs-reconciliation` for the canonical seven roles.
Require a proven-complete task inventory for the verified project ID and canonical repository root
before changing bindings. Reconcile only with all seven exact tasks present and pinned.
If inventory is incomplete, provide all seven prompts for manual recovery without duplicating chats.

At intake, [record substantive side-chat handoffs](../../docs/fb/records.md#record-a-side-chat-handoff) in the parent job and verify the routing.

As each item settles, [return its dated result](../../docs/fb/records.md#return-results-to-the-originating-stream) to every originating card and verified chat. Check chat delivery separately from execution. Reuse prior proof without rerunning settled work.

Execute only in the exact Product/BFM main task. Elsewhere prepare a parent
handoff; a sidechat requires its existing named one-off exception before mutation.
`$bfm` is supported; explicit /bfm is intent, not another runtime command.

Check each linked Git worktree for branch-unique commits and dirty, staged, or untracked handoffs. An untouched older snapshot adds no new input. If provenance is unavailable, the shared audit fails closed.

Before showing any BFM plan, run the enabled shared plugin’s bundled read-only `fb_delivery_coordinate` preview with the exact canonical project as `workspacePath`. Use this for existing projects with older local tools as well as new projects. Run any project-specific intake audit too. Read [the handoff reconciliation steps](../../docs/fb/workflow.md#queue-preview-and-approval) before naming the queue.

Follow [the replacement workflow](../../docs/fb/workflow.md):

1. Passive arrivals stay queued. Explicit BFM shows the queue, dispositions and
   deduplicates inputs, then freezes ONE plan with named owners and scope.
2. Reserve exclusive paths; independent scope runs concurrently. Retain unresolved
   old owners. Use native Codex directly, without a Root/ACK/controller chain.
3. Implement/compile/package. No per-slice QA/tests or reviewer gates.
4. ONE integrated end-of-candidate QA/UAT/security/core-journey window, with one
   candidate review. Repair failures there with affected-only confirmation.
5. Return one factual result to source lanes; stop at Ready to ship.

Use [local tools](../../docs/fb/local-tools.md#minimal-delivery-operation) and
`fb_delivery_coordinate` for canonical intake, selected scope and exclusive claims.
Assignment, native dispatch acceptance, actual start and completion are distinct.
Unknown dispatch retains ownership until actual terminal/cancellation proof.
A docs edit does not cancel an old job. Do not send competing invocations.

Only actual shared build/device work needs existing resource admission; ordinary
planning/editing does not require Root. A blocked dispatch does not block unrelated
safe work. Keep chats/IDs/history and dirty source; repair setup only for real drift.

Apply [security-first delivery](../../docs/fb/evidence.md#security-first-risk-proportionate-delivery)
and [autonomy.md](../../docs/fb/autonomy.md). Preserve privacy, user data,
credential/spend, destructive, resource and device gates. Only **Push Live**
authorizes public merge/publication/deployment. Local install has its own authority.
No MCP server, mandatory graph/session promotion or repeated routine okay.

Use the [canonical beginner pause card](../../docs/fb/guardrails.md) for stops.
