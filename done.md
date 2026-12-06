The reviewer approved PR #18 and it's ready to merge: https://github.com/marbit-io/agent/pull/18. Moving MAR-70 to in review.

Both blockers from the first review are fixed:
- **Remote command list:** remote desktop and TUI clients now get the full command list instead of an empty one. A new test calls the remote client over a real socket to cover it.
- **Desktop menu matching:** the `/` menu now uses the same fuzzy matcher as the rest of the app. Results are sorted by score and capped at eight rows, with tests for fuzzy and typo matches.

Testing: the reviewer couldn't run the Go tests because their environment has no `go`. The only results are the implementer's local run of the targeted packages and the two CI checks, which both pass. In that local run, `TestSubagentCard` and `TestPickers` in `desktop/internal/chat` fail, and they fail on `main` too.
