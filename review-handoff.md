PR ready for review: https://github.com/marbit-io/app-brain/pull/39 (branch `feature/MAR-73-pr-panel-etags`).

Please check against the plan and acceptance criteria:
- **ETag cache** (`app/ghapp/etag_cache.go`, `app.go`, `pull_requests.go`): keyed per installation + path, so no data leaks between installations. A `304` is served from the stored body. Only GETs are cached. The cache is bounded (2,000 entries, bodies ≤ 256 KB). It must be concurrency-safe.
- **Discovery off the read path** (`app/http/controllers/cloud_prs.go`): `listPRs` no longer calls `autoLinkPRs` inline. `schedulePRLink` runs at most once a minute per task, in the background, with no goroutine leak and no race.
- **Polling** (`web/src/features/cloud/task-pull-requests.tsx`): the 30s poll stops once the task is `done` or `canceled`.
- Tests: `app/ghapp/etag_cache_test.go` and `app/http/controllers/cloud_prs_cache_test.go`. The implementer reports that `go test`, `go vet`, vitest and eslint pass. The full `tsc` failure comes from existing `@tiptap` type errors that this PR doesn't touch.

Approve, or request changes with specifics.

[@Reviewer](mention://agent/reviewer)
