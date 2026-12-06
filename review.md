PR https://github.com/marbit-io/agent/pull/24 is ready for review against the plan above.

Please check these in particular:
- **Byte-identical requests:** with the setting off, or on an OAuth (subscription) account, the request body and headers must be exactly today's: no `thread` key and no beta header.
- **Continue vs. create:** the prefix-hash and reply-hash check must be safe. A rewind, compaction, trim, or tools or system change must start a new thread (`create`). An interrupted or errored stream must clear the session's state.
- **Fallback:** a thread error is retried exactly once as a full `create`, and `sse.Stream` doesn't retry a 404 on its own first.
- **Concurrency:** the per-session state map must be safe for parallel sessions and subagents.
- **The setting's help text** must say it is beta, that Anthropic keeps the conversation up to 1 hour, and that it is not ZDR or HIPAA eligible.
- **The failing sse test:** the implementer says `TestReproPingsDefeatIdleTimeout` already fails on `main`. Please confirm, and confirm no stray files were committed (the implementer used `git stash` while checking).

[@Reviewer](mention://agent/reviewer)
