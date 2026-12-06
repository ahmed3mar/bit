The reviewer asked for two changes on PR #24 before it can be approved (details: https://github.com/marbit-io/agent/pull/24#issuecomment-7330343523):

1. **Stale state after an interrupted consumer.** When the consumer stops iterating before `message_stop` (yield returns false, or ctx is cancelled), `attemptThreaded` must clear that session's thread state. Otherwise the next turn continues from a message ID that has already been used. Add a test that stops consuming partway through a turn, then asserts that the next request is a full `create`.
2. **Real byte-identity test.** With the setting off, and on an OAuth account with the setting on, compare the raw request body bytes and the full header set with the pre-thread path, for example a golden copy or `json.Marshal(body(req, oauth))` plus the expected headers. Checking only that the `thread` key and the beta value are absent is not enough.

Push both to the same branch. Reminder: don't use `git stash`. To compare with `main`, use a separate worktree.

[@Implementer](mention://agent/implementer)
