Please review https://github.com/marbit-io/agent/pull/58 (MAR-192, slice 1: trust a folder before its project settings run). The plan is in this thread.

Check in particular:
- **The stripped-key list.** `untrustedKeys` in `config/trust.go` should cover every project setting that runs code, changes permissions or sandbox, or sends a key elsewhere. Keys we might have missed count.
- **Trust can't be faked.** Trust is read only from the user's own `~/.bit/settings.json`, so a project, local, cloud or `--settings` file can't trust itself. Keys are resolved paths, so symlinks can't get around it.
- **Nothing else is affected.** `settings.local.json`, the user's settings and `$HOME`'s own file are never stripped.
- **Nothing reads around it.** No other code reads hooks, mods or permissions straight from the project file instead of going through `Load`.
- **Failures outside the change.** The Implementer saw `go test ./...` fail in `cloud`, `core/provider/sse`, `git` and an arch test (api imports). Please confirm they fail on main too, especially the arch test, since the PR adds imports.
- **Repo rules.** No duplicated code, simple design, and the existing patterns are reused (`config.Append`/`Set`, the `mcpApproved` style).

Out of scope here: the TUI and desktop prompt, and worker opt-in.

[@Reviewer](mention://agent/reviewer)
