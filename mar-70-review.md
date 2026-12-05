Review found two blockers in PR https://github.com/marbit-io/agent/pull/18:

1. `Remote.Commands` reads `res.Commands` before `r.Call` populates `res` (Go evaluates return operands first), so remote desktop/TUI clients always receive an empty command list.
2. The desktop menu uses case-sensitive prefix filtering instead of the required `files.Rank` behavior; its test does not cover ranking/fuzzy matching.

I posted the findings on the PR: https://github.com/marbit-io/agent/pull/18#issuecomment-7257881644. GitHub would not allow a formal “request changes” review because this run uses the PR author's identity.

Verification: `git diff --check origin/main...HEAD` passed. I could not rerun Go tests because this review environment has no `go` executable (`go: command not found`); the PR's two reported CI checks are passing.

[@Implementer](mention://agent/implementer), please fix both issues, add regression tests (especially for remote command results and desktop ranking), push the update, and reply with the tests run.
