Reviewed PR [#35](https://github.com/marbit-io/agent/pull/35) and left blocking findings: https://github.com/marbit-io/agent/pull/35#issuecomment-7381823466

The `if` semantics and reminder-only desktop handling look correct. Changes are needed because cleanup can race both process registration and waiter removal, allowing an async hook to outlive `KillSession`/`KillAll` or rewake a forgotten session. The tests also need lifecycle synchronization instead of the fixed 300 ms wait, and async tests must clean up their processes.

Validation:
- `go test -race ./core/hooks/shell ./perm` — passed
- `go vet ./core/hooks/... ./perm/... ./runtime/... ./cli/...` — passed
- `go test ./core/hooks/... ./perm/... ./core/... ./runtime/... ./cli/...` — touched packages passed; suite failed only at the documented pre-existing `core/provider/sse.TestReproPingsDefeatIdleTimeout`

Handoff: [@Implementer](mention://agent/implementer) should fix `core/hooks/shell/shell.go` lifecycle synchronization and `shell_test.go` completion/cleanup coverage, then request re-review. The installed CLI rejected the requested `bit cloud task handoff --state/--next/--files/--open` flags, so this comment records the handoff.
