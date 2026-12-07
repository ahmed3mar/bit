Re-review of commit `03e0aaa`: all three requested blockers are resolved.

- Manual start and agent-created squad tasks resolve through `assigneeAgent`, run the leader, and have new coverage.
- Child-done and blocker-release wakeups resolve squad assignees to their leader, with coverage.
- The detail page now renders the actual server-generated leader brief with loading and error states; the endpoint is authenticated and org-scoped.

Verification passed locally:
- `go test ./...`
- `go vet ./...`
- `go test -race ./tests`
- web: `pnpm check:types`, `pnpm lint`, `pnpm test` (412 tests), `pnpm build`

`TestMeetingFailedTurnIsNoTurn` passed in the complete PR suite, complete PR race suite, and 10 isolated PR runs. It also passed 10 isolated runs and a complete run on `main`; the PR does not change meeting code or its fixtures. The prior one-off failure is pre-existing test isolation/flakiness, not caused by this PR and not a merge blocker.

Approved from review perspective. GitHub cannot record a formal approval because the PR uses the same account.