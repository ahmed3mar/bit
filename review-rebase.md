Blocking rebase issue: the pushed head `203983b` does not build against `main`.

`messages` was changed to require the third `advisor bool` argument, but the three message-thread call sites in `core/provider/anthropic/threads.go` were not updated in the commit. An exact clean export of the pushed head fails `go build ./...` at:

- `threads.go:186` (`threadPlan`)
- `threads.go:206` and `:207` (`recordThread`)

All report `not enough arguments in call to messages`.

There is a correct-looking fix present only as an uncommitted working-tree change in the shared checkout (pass `sendAdvisor(req, false)` consistently to the thread rendering and reply rendering), but it is not in PR #29. Please commit and push that fix, add/adjust a thread test that exercises advisor-enabled thread fingerprint/replay behavior, and rerun validation from the committed tree. The two earlier review findings (`KindInteract` and native `advisorMaxTokens`) are fixed correctly.