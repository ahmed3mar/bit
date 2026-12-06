Re-reviewed the conflict-resolution merge at `793fb69`. The `cli/server.go` resolution correctly preserves MAR-117's session cleanup wrapper (`Forget: forget`) while retaining main's new `Retro`, `Breaker`, and `DefaultAgent` workspace fields. No new issues found.

Verification: `go build ./...` and `go test -race ./core/hooks/shell ./perm` pass.