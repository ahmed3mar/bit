Re-reviewed PR #35 after the conflict fix at `793fb69` and approved it. The `cli/server.go` merge correctly keeps MAR-117's `Forget: forget` cleanup and main's new `Retro`, `Breaker`, and `DefaultAgent` fields; no regressions found.

Verification passed:
- `go build ./...`
- `go test -race ./core/hooks/shell ./perm`

PR is mergeable and ready for a person to merge: https://github.com/marbit-io/agent/pull/35