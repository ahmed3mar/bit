Approve `8763ef23`. The listing now releases its call and re-evaluates idle shutdown under the registry lock even when its client was replaced. The client identity guard still prevents stale prompt and cache writes. The new regression test covers the stale-listing-last order.

Clean-environment `go test -race -count=1 ./core/mcp/...` and `go test ./server/... ./cli/... ./runtime/... ./client/...` passed. GitHub reports that qlty skipped analysis because the account is out of minutes.
