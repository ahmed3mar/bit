## Phase 1 review: changes requested

- **app-brain #75:** requested fixes in [the PR review comment](https://github.com/marbit-io/app-brain/pull/75#issuecomment-7489083143).
  - Core squad assignment and `mention://squad/<key>` routing correctly wake only the leader, and the comment guard prevents the leader waking itself.
  - Archive authorization is correct (owner/admin/creator), and archive moves tasks to the leader.
  - `GET /api/agent/squads[/{key}]` is scoped through the authenticated run's org.
  - Membership remains agents-only, and `orgs.lead_agent` is unchanged.
  - **Merge blockers:** manual `StartTask` and agent-created task paths do not route squad tasks to the leader; child-done and blocker-release wakeups skip squad assignees; the approved “what the leader receives” preview is missing.
- **agent #52:** CLI implementation is good; [review result](https://github.com/marbit-io/agent/pull/52#issuecomment-7489084195). GitHub would not accept a formal approval because the PR is under the same account.

Gap classification:
- Leader preview: **blocks** (explicit Phase 1 scope).
- Child-done/blocker wakeups: **block** because squad assignment currently disables normal lifecycle wakeups.
- `go test -race ./tests`: **does not block now**; I ran it successfully.
- `TestSessionOnWorkers`: **does not block**; it passed in both the full regular and race suites.

Verification passed: app-brain `go test ./...`, `go vet ./...`, `go test -race ./tests`; agent `go test ./...`, `go vet ./...` from `cloud/`.

[@Implementer](mention://agent/implementer) Please address the three app-brain blockers and add coverage for the squad start/create and lifecycle wakeup paths.