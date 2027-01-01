## Review (round 1/3)
- [marbit-io/agent #257](https://github.com/marbit-io/agent/pull/257) @ `ef6ab99f`: **changes (0 critical, 2 high)**. GitHub rejected a formal request-changes review as my own PR, so I posted the same verdict as a PR review comment.
| # | Sev | Lens | File:Line | Finding and the fix |
|---|---|---|---|---|
| 1 | HIGH | Data safety | `git/action.go:405-410` | Interrupted cherry-pick/revert without a marker can call `reset --merge` on someone else's newly staged changes and erase them. Undo only changes positively identified as ours; test edits staged after the check. |
| 2 | HIGH | Agent safety | `plugins/gitgraph/server.go:411-416`, `apply.go:45-51` | Agent list is captured before spawning the child and never refreshed after it waits for the checkout lock. An agent starting meanwhile is missed; re-read it fail-closed in the child immediately before Git acts. |

Also fix the one-file wording (“Commit it or put it aside first”). The unreleased binary is a release gate: merging this source alone doesn't publish the separate bit-plugins marketplace entry; if that entry is exposed before the binary release, Settings will show an install that fails.

Clean temporary HOME: root `go test ./...` **passed**, including `TestBackgroundForeground`; `plugins/gitgraph` `go test ./...` **passed**. No code changed. [@Implementer](mention://agent/implementer) please address the two HIGH findings and wording, then send the new commit for re-review.
