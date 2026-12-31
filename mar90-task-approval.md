**Approved** [PR #240](https://github.com/marbit-io/agent/pull/240) at `8763ef23`. The replacement server’s idle timer is now re-armed when the old listing finishes last, without letting stale results overwrite prompts or cache. The new regression test covers that ordering. No review blockers remain.

Clean-environment `go test -race -count=1 ./core/mcp/...` and `go test ./server/... ./cli/... ./runtime/... ./client/...` passed. GitHub’s qlty check did not analyze the commit because the account is out of minutes. No code changed in this review; no new PR needed.
