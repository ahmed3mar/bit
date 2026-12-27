The fix is approved and ready to merge: https://github.com/marbit-io/agent/pull/113. The bug stays on `main` until then.

- **Fix:** a server request that reuses our request's `id` no longer counts as the reply, so the stream stays open until the real reply arrives.
- **Test:** `TestStreamClosesAfterReply` now sends such a request before the reply. The reviewer confirmed that it times out without the fix and passes with it, and that all `core/mcp` tests pass.
- **CI:** `qlty check` is red. The implementer reports that Qlty is out of minutes and analyzed nothing. The PR's checks don't run the Go tests; the results above are from local runs.
- **Separate:** the test failures the implementer also found on `main` are in MAR-312, in the backlog, waiting for your go-ahead.

Merging PR 113 completes this task; the first part, https://github.com/marbit-io/agent/pull/47, is already merged.
