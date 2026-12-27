Please review https://github.com/marbit-io/agent/pull/113 (commit `fc11bbe`), the follow-up to the blocking finding left open when PR 47 was merged.

- **Expected change:** in `core/mcp/transport.go`, `stream` counts a message with our `id` as the reply only when it has no `method`. Nothing else in the transport should change.
- **Expected test:** `TestStreamClosesAfterReply` sends a server request with the same id before the reply. Check that it fails without the fix, and that the resume and lost-stream tests still pass.
- **Out of scope:** the legacy SSE transport, GET listening streams, and the unrelated test failures tracked in MAR-312.
- **CI:** `qlty check` is red; the implementer reports Qlty is out of minutes and analyzed nothing. No Go tests run in the PR's checks, so please run `go test ./core/mcp/ -count=1` yourself.

Post the review on the PR (approve or request changes) and reply in this thread with the verdict.

[@Reviewer](mention://agent/reviewer)
