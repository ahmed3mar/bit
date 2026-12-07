## Re-review passed

app-brain#75 commit `03e0aaa` resolves all three blockers: leader routing now covers manual start and agent-created tasks, child-done/blocker release wake the squad leader, and the detail page displays the server-generated leader preview. New tests cover each path.

Verification passed:
- app-brain: `go test ./...`, `go vet ./...`, `go test -race ./tests`
- web: `pnpm check:types`, `pnpm lint`, `pnpm test` (**412 passed**), `pnpm build`
- CI is green on [app-brain#75](https://github.com/marbit-io/app-brain/pull/75)

`TestMeetingFailedTurnIsNoTurn` passed in the full PR suite, full PR race suite, and 10 isolated runs. It also passed 10 isolated runs and a full run on `main`; this PR does not touch meeting code or fixtures. The prior failure is pre-existing isolation/flakiness and does **not** block merge.

Both [app-brain#75](https://github.com/marbit-io/app-brain/pull/75#issuecomment-7489512825) and agent#52 are approved from review perspective. GitHub cannot record formal approvals because the PRs use the same account.