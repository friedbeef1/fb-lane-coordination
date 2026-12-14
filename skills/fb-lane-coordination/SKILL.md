---
name: fb-lane-coordination
description: Use for queued evidence, nonconflicting ownership and Product/BFM delivery coordination.
---

# Coordinate work

Start in Product/BFM by default. Describe the goal once. Product routes only the relevant questions and sequences the work. Direct specialist chats remain optional.
Follow [Product intake](../../docs/fb/start.md#how-product-distributes-a-request).
Reuse one indexed outcome and link the relevant cards. No self-forwarding.
Discussion and routing can happen before `$bfm`. Only an explicit user
`$bfm` in Product/BFM starts implementation. Setup and notices stay passive.

At intake, [record substantive side-chat handoffs](../../docs/fb/records.md#record-a-side-chat-handoff) in the parent job and verify the routing.

As each item settles, [return its dated result](../../docs/fb/records.md#return-results-to-the-originating-stream) to every originating card and verified chat. Check chat delivery separately from execution. Reuse prior proof without rerunning settled work.

Apply [the replacement workflow](../../docs/fb/workflow.md): discuss in six
workstreams, queue evidence, Product selects, implement without collisions,
ONE final QA window, factual result, then authorized Push Live.

User, Business, Design, Tech, Discovery and Bugs stay evidence-only until Product
execution. Passive arrivals never invoke BFM. Preserve existing chats/IDs/history.
Use [local tools](../../docs/fb/local-tools.md#minimal-delivery-operation) for
authoritative intake and claims, not another coordinator or ACK chain.

Assigned, dispatched, running, completed and blocked mean different actual facts.
Unknown dispatch retains ownership until terminal proof; never blindly duplicate.
Independent work needs no ACK. Real shared jobs retain existing resource admission.
No per-slice QA/tests or nested reviewers; Product owns final integrated acceptance
and affected-only repair confirmation. Privacy, credentials, user data and release
gates remain. Sidechats route only to their originating parent under
[guardrails](../../docs/fb/guardrails.md#execution-authority-by-conversation-context).
Only **Push Live** authorizes public merge/publication/deployment.

Use the [canonical beginner pause card](../../docs/fb/guardrails.md) for stops.

Use `node tools/fb-lane.cjs status` for state and [workflow](../../docs/fb/workflow.md) for closeout.
See [verification and handoff](../../docs/fb/evidence.md).
