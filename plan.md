## Plan: slice 1 of MAR-192, one PR in marbit-io/agent

**Goal:** a repo's committed project settings file stops running code until the user trusts that folder. Hooks, mods, sandbox, permissions and providers in it are dropped. Harmless keys still apply. The stripping goes inside `config.Load`, so every caller gets it, the Bit Cloud worker included (its checkouts start untrusted and need no worker change).

### Changes

1. **`config/trust.go` (new): the trust store and one list of keys**
   - `untrustedKeys`: the single list of top-level keys dropped from a `project` file when its folder isn't trusted:
     - `hooks`, `mods`, `plugins`, `enabledPlugins`
     - `permissions`, `autoMode`, `sandbox`
     - `provider`, `baseURL`, `apiKey`, `env`
     - `chromePath` (starts a program)
     - `voice` (its `Speech.Command` runs commands)
   - `mcpServers` stays: `cli/mcp.go` already gates it with approvals.
   - Trust store: `"trustedFolders": [<root>, …]` in the user's own `~/.bit/settings.json` (`Paths.User`). Read it from that file only, as `mcpApproved` does in `cli/mcp.go:193`. A project, local, cloud or `--settings` file can never trust itself.
   - The key is the folder's resolved path: `filepath.Abs` plus `filepath.EvalSymlinks` of cwd.
   - `Trusted(cwd) bool`, `Trust(cwd) error` and `Untrust(cwd) error`. The writers reuse `config.Append` / `config.Set` from `config/edit.go`.
2. **`config/settings.go`**
   - In `loadFiles`, when `f.Source == "project"` and the folder isn't trusted, delete `untrustedKeys` from that file's map before `merge`. Record which keys were present.
   - Add `Settings.Untrusted []string \`json:"-"\``: the dropped keys, sorted and de-duplicated.
   - `local` and `user` files and `--settings` are never touched. The same applies to `.claude/settings.json` (source `project`) and `.claude/settings.local.json` (source `local`).
   - Edge case: when cwd is `$HOME`, `dedupe` in `paths.go` keeps the last entry, which is tagged `project`. So `~/.bit/settings.json` would be stripped. Make sure a path equal to the user's settings file is never stripped, and add a test for it.
3. **CLI (`cli/`)**
   - `bit trust [dir]` (default: cwd) trusts the folder. `bit trust --revoke [dir]` removes it. Both print the resolved path.
   - `--trust` flag on a run: trusts cwd (same as `bit trust`) before loading the settings.
   - Warning: when `st.Untrusted` isn't empty, print one line to the same `warn` writer `useMCP` uses (`cli/build.go:188`), so `-p`, the TUI and the server all show it. Text: `warning: this folder's settings aren't trusted, so its <keys> are ignored: run \`bit trust\` to trust it`. Without `--trust`, `-p` stays untrusted.
4. **No other reader bypasses this.** grep for direct reads of `Paths.Settings` / project `settings.json`. `settingsServers` in `cli/mcp.go` is fine, since it is already gated. Any other reader that pulls hooks, mods or permissions straight from the file must use `Load`'s result.

### Tests
- **`config/trust_test.go`**, run in a temp HOME:
  - Untrusted: every key in `untrustedKeys` is dropped, `model`/`effort` still apply, and `Untrusted` lists the dropped keys.
  - After `Trust(dir)` everything applies.
  - `settings.local.json` and user settings keep `hooks`, `permissions` and the rest.
  - A project file that lists its own root in `trustedFolders` is still untrusted.
  - A symlinked cwd is trusted through its resolved path.
  - cwd == HOME is not stripped.
- **`cli/cli_test.go` `TestSettingsAutoLoad`** (it relies on a project hook today):
  - Untrusted: the hook doesn't run, and stderr has the warning.
  - Then `bit trust <dir>` (or `--trust`): the hook runs.
  - Keep the `--setting-sources` and `--settings` checks.
  - Fix any other test that relied on project hooks, mods or permissions by trusting its dir.
- Run `go test ./config/... ./cli/... ./plugins/worker/...` and `go vet ./...`.

### Out of scope (later slices, after this PR)
- The TUI dialog and desktop sheet "Trust this folder's settings?". This PR only warns.
- Worker opt-in so a pool or workspace can trust a repo. The worker is untrusted by default through `Load`.
- Honoring Claude Code's own trust (`~/.claude.json` `hasTrustDialogAccepted`).

### PR
- Branch `feature/MAR-192-trust-project-settings`.
- Title `feat(MAR-192): trust a folder before its .bit/settings.json runs`, with `Closes MAR-192` in the body.
- Add a release-note line to the body: repos that share hooks in `.bit/settings.json` need one `bit trust`.

[@Implementer](mention://agent/implementer)
