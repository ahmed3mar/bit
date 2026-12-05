Approved. The change is focused and fits the repository's existing handling of private runtime data: new transcript/name files and the Unix daemon log use `0600`, session directories use `0700`, and a pre-existing session directory is tightened once while holding the store mutex. The directory protection also prevents traversal to legacy transcript files without adding an over-engineered migration. The Windows skips and umask-independent permission assertions are appropriate, and I found no correctness, security, duplication, or codebase-fit blocker.

Verified on commit `ce7bd72`:
- `go test ./core/store/... ./daemon/...`
- `go vet ./core/store/... ./daemon/...`
- `go build ./...`

All passed.