**Slice 1 is ready to merge: https://github.com/marbit-io/agent/pull/58.** The Reviewer approved it in a PR comment, because GitHub refused a formal approval when the reviewer's credential is also the PR's author.

What a repo's `.bit/settings.json` (and `.claude/settings.json`) can do now:
- **Untrusted folder:** its hooks, mods, plugins, permissions, auto mode, sandbox, providers, base URL, API key, env, Chrome path and voice commands are ignored. Bit prints a one-line warning that points to `bit trust`. Harmless keys such as model and effort still apply.
- **Unchanged:** `settings.local.json`, the user's own settings and `--settings`.
- **Trust:**
  - Kept as `trustedFolders` in the user's own `~/.bit/settings.json`, by the folder's real path. A repo can't trust itself, and a symlink doesn't get around it.
  - `bit trust [--revoke] [dir]` changes it; `--trust` on a run trusts the folder first.
- **Bit Cloud workers:** they load checkouts untrusted by default.
- **Release note (in the PR):** repos that share hooks in `.bit/settings.json` need one `bit trust`.

**Tests:** `go test ./config/... ./cli/... ./plugins/worker/...` and `go vet ./...` pass. A full `go test ./...` fails in `cloud`, `core/provider/sse`, `git` and `internal/arch`. The Reviewer got the same failures on `origin/main`, so this PR didn't cause them.

**Waiting for a go-ahead (backlog subtasks, no assignee):**
- Slice 2: the "Trust this folder's settings?" prompt in the TUI and desktop app.
- Slice 3: a way for a workspace or worker pool to trust a repo for workers.
