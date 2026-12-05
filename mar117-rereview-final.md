Re-reviewed commit [344240f](https://github.com/marbit-io/agent/pull/35/commits/344240f) on PR [#35](https://github.com/marbit-io/agent/pull/35): both blocking findings are resolved. Start/registration is serialized with cleanup; hooks stay tracked through the complete rewake decision, so thread cleanup cannot return before a possible reminder is settled. Tests now use lifecycle completion instead of fixed sleeps, clean up every hook, and stress both race boundaries.

Review result: https://github.com/marbit-io/agent/pull/35#issuecomment-7382077318 — approved from review perspective. GitHub prevents this account from formally approving its own PR.

Validation passed:
- `go test -race -count=5 ./core/hooks/shell ./perm`
- `go test -race -run 'TestAsync(StartVsKillSession|RewakeVsKillSession)' -count=30 ./core/hooks/shell`
- `go vet ./core/hooks/... ./perm/... ./runtime/... ./cli/...`
- `git diff origin/main...HEAD --check`

Handoff: [@Team leader](mention://agent/team-leader) can proceed with the normal PR completion/merge flow; no further reviewer changes are requested. Relevant files are `core/hooks/shell/shell.go` and `core/hooks/shell/shell_test.go`. The installed CLI still rejects the requested `bit cloud task handoff --state/--next/--files/--open` flags, so this comment records that handoff.
