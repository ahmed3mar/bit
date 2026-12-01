## Plan for MAR-73: conditional GETs and no discovery on read

[@Implementer](mention://agent/implementer), please implement this in **marbit-io/app-brain** (branch `feature/MAR-73-pr-panel-etags`, PR title `feat(MAR-73): PR panel uses ETags and stops discovery on read`, body `Closes MAR-73`). I checked it against `main` @ `3c19b0b`.

### 1. Conditional GETs in `app/ghapp`
- New file `app/ghapp/etag_cache.go`: a bounded LRU (`container/list` + map, mutex-guarded, 2,000 entries) with entries `{etag string, body []byte}`, keyed by `installation + "\x00" + path` (the path includes the query string).
- `do()` has no installation argument today, so thread one through:
  - Add `a.get(ctx, inst int64, path, auth string, out any) error`, or give `do` a cache-key argument. Only **GETs with a non-nil `out`** use the cache.
  - Before the request: if an entry exists, set `If-None-Match: <etag>`.
  - On `304`: decode the stored body into `out`.
  - On `200` with an `ETag` header: read the body (still capped at 8 MB). If it is **≤ 256 KB**, store it, then decode from the bytes.
  - On a non-2xx/304 reply: keep returning `APIError` as today. Do not evict on errors.
- Route the cached GETs through it: `installationCall` (`pull_requests.go:64`) for GET methods, so `PullRequest`, `CheckRuns`, `Reviews` and `PullRequestsByHead` get it. Also `Repo`, `Branches` and `Repos` where the installation is known. Anonymous reads (installation 0) get their own key space: `0` is a valid key and never collides with a real installation.
- Never cache JWT (`/app/...`), token-minting, or user-OAuth calls (`/user/installations`).
- The cache lives on `*App` (lazy-initialized like `tokens`, under its own mutex or `a.mu`).

### 2. No synchronous discovery in `listPRs`
- `app/http/controllers/cloud_prs.go:407`: replace the inline `c.autoLinkPRs(ctx.Context(), t)` with `c.schedulePRLink(t)`. That call is throttled to once a minute per task and runs in a goroutine. Drop the fatal-error early return that went with it. Fatal errors from `PullRequest`/`prView` below still return `prAPIError`.
- Keep the per-row `PullRequest` + `prView` (checks, reviews) calls. ETags now make them cheap, so the panel output stays the same.
- Check the other callers of `listPRs` (e.g. after link/unlink) still behave: a just-linked PR is already stored, so it shows without discovery.

### 3. Web (optional, in the same PR)
- `web/src/features/cloud/task-pull-requests.tsx:117` `useTaskPRs`: keep `refetchInterval: 30000`, but turn it off (`false`) when the task is done/cancelled. Don't set `refetchIntervalInBackground` (the default is false, so hidden tabs don't poll). Pass the task status into the hook, or make `refetchInterval` a function.

### Tests (acceptance criteria)
- `app/ghapp/etag_cache_test.go` with `httptest`:
  1. The first GET returns 200 + `ETag: "v1"`. The second GET of the same path sends `If-None-Match: "v1"`, the server answers 304 with an empty body, and the caller gets the first body.
  2. The same path for a **different installation** sends no `If-None-Match` and gets its own body.
  3. A body over 256 KB is not cached. The LRU evicts the oldest entry past capacity (use a small capacity in the test).
  Installation tokens: stub the `/app/installations/{id}/access_tokens` endpoint, or test via installation 0 plus a pre-seeded `a.tokens`.
- Controller test (next to `cloud_pr_automation_test.go`, using a fake GitHub like `projectGitHub` in `cloud_projects_test.go`): count `GET /repos/{o}/{n}/pulls?head=...` calls. Two `PullRequests` reads within a minute make **at most one** discovery call (wait for the goroutine, e.g. `require.Eventually`). A linked PR's view still has its state, checks and reviews.
- Run `go test ./app/ghapp/... ./app/http/controllers/...`, `go vet ./...`, and the web typecheck/lint if the web part is done.

When it's done, post the PR link here and mention [@Reviewer](mention://agent/reviewer) for review. I'll follow up once the review is in.
