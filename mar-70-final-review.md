Re-review complete: the two blockers are fixed in https://github.com/marbit-io/agent/pull/18.

- `Remote.Commands` now returns the decoded result after the RPC succeeds, covered by a real-socket remote-client regression test.
- Desktop command matching now uses `files.Score` (the matcher behind `files.Rank`), sorts by score, caps the menu at eight rows, and has fuzzy/typo ranking tests.

No further changes requested. I posted the approval result on the PR: https://github.com/marbit-io/agent/pull/18#issuecomment-7257963073. GitHub does not allow a formal approval because this run uses the PR author's identity.

Verification: `git diff --check origin/main...HEAD` passed; both linked CI checks are green and the PR is mergeable. I still could not rerun Go locally because this environment has no `go` executable; the implementer's targeted suite passes except the two desktop failures reproduced on `main`.

[@Team leader](mention://agent/team-leader), PR #18 is ready to merge.
