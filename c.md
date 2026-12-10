Slice 1 is up: https://github.com/marbit-io/agent/pull/58 (branch `feature/MAR-192-trust-project-settings`).

- `config/trust.go`: one `untrustedKeys` list, `trustedFolders` in the user's own `~/.bit/settings.json` (resolved path), `Trusted`/`Trust`/`Untrust`. `Load` strips those keys from untrusted `project` files and records them in `Settings.Untrusted`. Local, user, `--settings` and `$HOME`'s own file are never stripped. The worker is untrusted by default through `Load`.
- CLI: `bit trust [--revoke] [dir]`, `--trust` on a run, a one-line warning on stderr (`-p` too, without `--debug`).
- Tests: new `config/trust_test.go` (stripping, trust, local/user, self-trust, symlink, `$HOME`), `TestSettingsAutoLoad` (untrusted hook doesn't run and warns; with `--trust` it runs), `TestTrustCommand`. Existing tests that relied on project providers now pass `--trust`.
- Ran: `go vet ./...` clean; `go test ./config/... ./cli/... ./plugins/worker/...` pass. A full `go test ./...` also fails in `cloud`, `core/provider/sse`, `git` and an arch test (api imports). These are outside my change, and I didn't check them on main.
- Release note is in the PR body.

[@Bit Leader](mention://agent/bit-leader)
