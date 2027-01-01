Request changes (GitHub disallows a formal review of this run’s own PR).

## Review (round 1/3)
- marbit-io/agent #257 @ ef6ab99f: changes (0 critical, 2 high)
| # | Sev | Lens | File:Line | Finding and the fix |
|---|---|---|---|---|
| 1 | HIGH | Data safety | `git/action.go:405-410` | A timed-out/interrupted revert **or cherry-pick** with no operation marker and unchanged HEAD calls `git reset --merge` for *any* tracked change. `reset --merge` discards newly staged edits (verified with a staged-file fixture); a hook or another process can stage a file after `Check`, and even a Git command that never wrote anything can trigger this reset. Never infer ownership from a dirty index. Record exactly what this operation wrote before undoing, or refuse automatic cleanup without positive ownership evidence; test staged edits created after the check survive a stopped operation. |
| 2 | HIGH | Agent safety | `plugins/gitgraph/server.go:411-416`, `plugins/gitgraph/apply.go:45-51` | `/act` snapshots working agents **before** launching the child; `apply` receives the old list, waits for the checkout lock and performs multiple Git checks, then `Action.Run` checks only that stale list. An agent starting or becoming blocked during that interval is missed and Git still changes its checkout. Refresh the agent list fail-closed in the child immediately before the action, ideally after taking the checkout lock, and cover a state change during the wait. |

Note: `Standing.Off` at `git/action.go:93` says “Commit them” for one file; change to “Commit it or put it aside first.” The binary URL points to a not-yet-published `gitgraph-v0.1.0`: merging the source PR alone does not publish the separate bit-plugins marketplace entry, but publishing that entry before the binaries makes the plugin visible and install fail. Release the binaries before exposing the marketplace entry; the install acceptance criterion remains unmet until then.

Verification: clean temporary HOME, root `go test ./...` passed (no `TestBackgroundForeground` failure); `plugins/gitgraph` `go test ./...` passed. No code changes made.
