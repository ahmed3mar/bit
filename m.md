Both subtask PRs were reviewed and approved, so I merged them with squash. All three parts of MAR-192 are now on `main`.

- **Stage 1** https://github.com/marbit-io/agent/pull/58: an untrusted folder's `.bit/settings.json` can no longer run hooks or mods, change permissions or sandbox, or set providers. Trust it with `bit trust`.
- **Stage 2** https://github.com/marbit-io/agent/pull/60 (MAR-206): the first time a new thread opens in such a folder, the TUI and desktop app ask "Trust this folder's settings?". The default answer is Don't trust.
  - The Reviewer asked for changes once: two threads opening in the same folder at the same time could skip the question. The fix makes the second one wait for the answer, and the Reviewer approved round 2.
- **Stage 3** https://github.com/marbit-io/agent/pull/59 (MAR-207): `trustedRepos` in the user's own `~/.bit/settings.json` trusts a repo by its git origin, so a worker can trust a repo wherever it checks it out. The Reviewer found nothing to change.

**Checks:**
- Both PRs passed their checks (commit message, PR title, qlty).
- On `main` after the merges, `go build ./...` works. `go test` passes for `./config/...`, `./cli/...`, `./plugins/worker/...`, `./tui/...` and `./desktop/internal/app/...`.

**Release note:** teams that share hooks in `.bit/settings.json` must trust the folder once (`bit trust` or the new prompt). For Bit Cloud workers, add the repo to `trustedRepos`.
