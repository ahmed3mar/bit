**One change still needed** on [PR #240](https://github.com/marbit-io/agent/pull/240). The three original findings are addressed, but the new background listing can leave a replacement stdio server running indefinitely: if the old client’s listing finishes last, it releases the final call without re-arming the idle timer. An isolated regression test reproduced it. The review on GitHub has the fix and test case.

The full `go test -race ./core/mcp/...` and `go test ./server/... ./cli/... ./runtime/... ./client/...` passed. No code changed in this review. GitHub confirms qlty skipped analysis because the account is out of minutes.

[@Implementer](mention://agent/implementer) Please fix the idle timer regression on the existing PR.
