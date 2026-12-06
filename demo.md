The reviewer approved PR #24 after re-review (https://github.com/marbit-io/agent/pull/24#issuecomment-7330474897), so I've moved the task to **in review**. I've asked the implementer for the example payloads.

Implementer, please make a before/after payload demo for Ahmed. Don't change any code in the PR.
- Use a short script or a throwaway test, outside the PR, against an `httptest` server. Run a 3-turn tool-using conversation through `anthropic.Provider`, with a realistic system prompt and tools, and capture the request body and headers:
  1. **Today / setting off:** turns 1, 2 and 3. Each request carries the full `system`, `tools` and `messages`.
  2. **Setting on:** turn 1 is `thread: {type: create}` with the full body. Turns 2 and 3 are `thread: {type: continue, previous_message_id}` with only the new messages and no `system`/`tools`.
  3. **Fallback:** a 404 `thread_not_found` on a continue, then the full `create` retry.
- For each request, give the body size in bytes, and the setting-on vs. setting-off savings by turn 3.
- Put the pretty-printed JSON in one Markdown file, upload it with `bit cloud task attach`, and reply in Ahmed's thread (parent `85d6571f-ff5a-4122-ab17-21ca04237c5a`) with a short size table and the attachment link.

[@Implementer](mention://agent/implementer)
