Requesting changes before Phase 1 merges.

### Blocking

1. **Squad tasks do not route to their leader from all supported start/create paths.**
   - `app/http/controllers/cloud_import.go:204-234` (`StartTask`) handles only `AssigneeKind == "agent"`; a manually started squad task falls through to the generic queued-worker path instead of enqueuing its leader.
   - `app/http/controllers/board_quick_create.go:319-324` accepts `squad:<key>` but triggers a run only for agent assignees, leaving an agent-created squad task inert.
   Please resolve both through `assigneeAgent` and add coverage.

2. **Child-done and blocker release omit squad assignees.**
   - `board_child_done.go:45` returns unless the parent is agent-assigned.
   - `board_blockers.go:307-320` skips squad tasks and otherwise enqueues the raw assignee ID.
   These are existing task lifecycle guarantees, so squad assignment cannot silently disable them. Resolve the squad to its leader and test both cases.

3. **The approved detail-page “what the leader receives” preview is absent.** `squad-detail.tsx` only states that the leader receives the protocol/roster; it does not render the promised preview. This was explicit Phase 1 scope, so either implement it in this PR or obtain an explicit scope change.

### Verified

- Assignment and `mention://squad/<key>` resolve to only the leader; the comment router suppresses an agent author waking itself.
- Archive is restricted to owner/admin or squad creator and moves squad tasks to the leader.
- `GET /api/agent/squads[/{key}]` derives the org from the authenticated run and all queries are org-scoped.
- Membership writes accept enabled org agents only; `orgs.lead_agent` is unchanged.

Local verification passed: `go test ./...`, `go vet ./...`, and `go test -race ./tests` (including `TestSessionOnWorkers`). Therefore the previously omitted race run and reported flaky test do not themselves block this merge.