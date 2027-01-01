Request changes (GitHub disallows a formal request-changes review of this run's own PR).

## Review (round 2/3)
- marbit-io/agent #257 @ 460f58bb: changes (0 critical, 1 high)
| # | Sev | Lens | File:Line | Finding and the fix |
|---|---|---|---|---|
| 1 | HIGH | Data safety | `git/action.go:469-481` | In the conflict path, `diff-index` verifies the index, then invokes `git cherry-pick/revert --abort` in a **separate process**. Git does not hold a lock across these commands. If another agent/user stages a file after `notAs`/`others` and before `--abort`, Git's abort resets it and loses that newly staged work. This is the data-loss race acknowledged in the handoff, so finding #1 is not fully fixed. Do not invoke broad `--abort` on a snapshot that can change; implement an atomic ownership-safe undo or leave conflicts untouched with an explicit manual-recovery notice when safe rollback cannot be proved. Add a deterministic test simulating a stage between verification and abort. |

Fixed from round 1: the no-marker path no longer runs `reset --merge`, tests cover staged files that differ from the expected action result, and the child now reads the agent list after taking the checkout lock. Singular wording is fixed. No other changes outside the reviewed diff require findings. Marketplace binary release remains a separate publication gate.

Verification: clean temporary HOME, root `go test ./...` passed including `TestBackgroundForeground`; `plugins/gitgraph` `go test ./...` passed. No code changes made.
