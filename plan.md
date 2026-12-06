## Plan: slice 1 of Anthropic message threads (opt-in, API keys only)

**Repo:** `marbit-io/agent`. Branch `feature/MAR-99-anthropic-message-threads`, PR title `feat(MAR-99): Anthropic message threads for long agent loops`, with `Closes MAR-99` in the body.

Before you write the wire shape, read the beta doc: https://platform.claude.com/docs/en/build-with-claude/message-threads (beta header `message-threads-2026-08-12`). If the doc differs from the task description (field names, error types, where the message id comes from), follow the doc and say what differed in the PR.

### Changes

1. **`core/provider.go`**: add `Session string` to `core.Request`, documented as "the session the request belongs to; "" = not part of a conversation (side tasks)". The description says the request "already carries" a session id. It doesn't, so this field is new.
2. **`core/agent.go`**: set `req.Session` only on live turns, i.e. the three `a.complete(ctx, s.Messages, true, …)` calls in `respond` (around lines 193–205). Pass `s.ID` through `complete`. Compaction (`compact.go`), suggestions (`suggest.go`) and titles (`title.go`) keep `Session == ""`, so they are never threaded. Subagents have their own Session, so each gets its own thread.
3. **`core/provider/anthropic/threads.go`** (new; the only file with beta-specific code):
   - `Provider.Threads bool`, plus a mutex-guarded `map[session]threadState{lastID string; sent int; prefix hash; reply hash; fingerprint hash}`.
   - fingerprint = hash of model, thinking/effort, tool_choice, system and tools, as rendered by `body()`. Also include the speed and beta set, so anything that changes the cached prefix starts a new thread.
   - Use threads only when `p.Threads && p.OAuth == nil && req.Session != ""`. Otherwise the code path must be exactly today's: no extra header and no `thread` key.
   - **continue**: the fingerprint matches, `len(msgs) > sent`, hash(`msgs[:sent]`) == the stored prefix hash, `msgs[sent]` is the assistant reply and its hash matches the reply the provider streamed (built from the decoded blocks), and there is at least one new message. Then send `thread: {type: continue, previous_message_id: lastID}`, `messages: msgs[sent+1:]`, and no `system`/`tools`. Keep the rest of the body (model, max_tokens, stream, thinking, speed and so on) as the doc requires.
   - **otherwise create**: the full body as today plus `thread: {type: create}`.
   - Add the beta header on threaded requests.
   - Record state only on a successful `message_stop`, reading the id from `message_start` (`ev.Message.ID`; add it to the `event` struct). On an error or a cut-off stream, drop the session's state, so the next request is a create.
   - **Fallback**: a 404 (or the doc's status) with type `thread_not_found`, `thread_already_continued`, `thread_fingerprint_mismatch` or `thread_unsupported_request`, before any chunk was yielded, means: reset the state and resend exactly once as a full-body `create`. Make sure `sse.Stream`'s retry policy doesn't retry these on its own first (check `NoRetryStatus` and how 404 is handled).
   - Cache breakpoints: count them on a continue request and keep at most 4. Top-level `cache_control` stays the same within a thread.
4. **`core/provider/anthropic/anthropic.go`**: keep the changes small. `Stream` builds the body via `body()` as now, then calls into threads.go when it applies. `body()` itself does not change.
5. **Setting**: in `config/settings.go`, add `MessageThreads bool \`json:"messageThreads,omitempty"\``, off by default. Its doc comment is the help text and must say: *beta; Anthropic keeps the conversation in memory for up to 1 hour; not ZDR or HIPAA eligible; API-key accounts only.* Plumb it through `cli/build.go` (as `speed` is at about line 373) into `endpoint()`, so it is set only on the API-key `anthropic.Provider` (line ~491), never on the OAuth one. Mention the key in `docs/` wherever settings are listed, if there is such a place.
6. **TTFT logging for measuring**: on every Anthropic request (threaded or not), log (debug level, whatever logging the provider/sse already uses) the time from request start to the first chunk, with a `threaded=create|continue|off` field. No UI.

### Tests (`core/provider/anthropic/threads_test.go`, `httptest` fake server)

- Setting on, unchanged conversation: request 1 is a `create` with the full body. Requests 2 and 3 are `continue` with the right `previous_message_id`, only the new messages, and no `system`/`tools`.
- History edited (compaction-shortened messages, rewind = fewer messages, an earlier tool_result trimmed), tools changed, or system changed: the next request is a `create` with the full body.
- The fake server returns 404 `thread_not_found` on a continue: exactly one full `create` retry follows (count the server hits) and the turn succeeds.
- Setting off, and OAuth with the setting on: the request body and headers are byte-identical to today's. Compare against the current `body()` marshal plus headers, or a golden copy.
- `Session == ""` is never threaded.

Run `go test ./core/... ./cli/... ./config/...` and `go vet` on the packages you touched, and put the results in the PR.

### Out of scope

- Turning it on by default (slice 2, after measuring).
- Bedrock/Vertex, OAuth/subscription accounts.
- A desktop Settings UI toggle (settings.json only for now).
- Other providers.

[@Implementer](mention://agent/implementer)
