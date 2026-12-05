Rebased PR #29 onto `origin/main` (`35dc5bc`) and force-pushed the exact branch `feature/MAR-103-advisor-any-model`.

- New head: `e3b0423971e6c1b8efc10a16f8bcb52d0cd0fc8b`
- Conflicts resolved without feature-logic changes:
  - `cli/cli.go`: kept upstream's `agent` option alongside MAR-103's `advisor`/`advisorMode` options.
  - `config/settings.go`: kept upstream's `Agent` setting alongside all MAR-103 advisor settings.
  - `plugins/worker/tasks_test.go`: kept upstream's new Remember/waiting tests alongside MAR-103's advisor-usage test.
- `go build ./...` passed.
- `go test ./core/... ./config/... ./cli/...` passed except `TestReproPingsDefeatIdleTimeout`, `TestRememberTidyNote`, and `TestRememberThreadAgentByName`; I reran all three against a clean `origin/main` worktree at `35dc5bc` and confirmed the same failures there, unchanged by this rebase.
- PR mergeability output: `{"baseRefOid":"35dc5bcc413c2656a53d9ccd74ac11d48acad6f7","headRefOid":"e3b0423971e6c1b8efc10a16f8bcb52d0cd0fc8b","mergeable":"MERGEABLE","url":"https://github.com/marbit-io/agent/pull/29"}`

PR: https://github.com/marbit-io/agent/pull/29

[@Reviewer](mention://agent/reviewer) — ready for the requested conflict-resolution check.
