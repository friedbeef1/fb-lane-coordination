# Sidechat Parent-Thread Routing

## Routing Rule

A sidechat has exactly one eligible destination: the originating main thread
from which it was opened (its parent). It must not choose a destination by
matching a thread's role, project, name, recency, or Product/BFM status.

## Missing Parent Context

If the parent thread cannot be identified or reached, the sidechat returns the
paste-ready handoff with its source reference and reports **Pending routing**. It must not send, redirect, or imply a handoff to any
other main thread. The agent resumes routing when the parent is reachable.

## Receiving Main Threads

A main thread accepts a sidechat handoff only when it is identified as that
sidechat's parent. Any other main thread treats the material as ordinary
user-provided context, not an owned continuation or instruction.

## Durable Decision Record

The authorized originating or receiving lane records substantive handoffs at
intake. Follow [the project record procedure](fb/records.md#record-a-side-chat-handoff).
Read back the source reference, parent job, status, owner, next gate and
handoff/index/board/card links before reporting a verified handoff. Keep
execution and release with Product/BFM.
