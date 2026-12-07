Conflicts on [PR #43](https://github.com/marbit-io/agent/pull/43) are fixed. I merged `main` into the branch and pushed (`ad35bbe`).

The only conflict was one line in `cli/server.go`: `main` changed the `Forget` function on `runtime.Workspace`, and the PR added `Sandbox: b.Sandbox`. I kept both.

`go build ./...` and `go test ./core/sandbox ./core/tools ./perm ./config ./cli ./runtime` pass on Linux, and `GOOS=darwin go vet ./core/sandbox ./cli` is clean. The macOS sandbox tests still haven't run on a real Mac.
