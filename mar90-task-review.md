**Changes requested** on [PR #240](https://github.com/marbit-io/agent/pull/240). The prompt lookup must bind approval to the actual recipient, slash dispatch must respect the menu’s precedence and the original user input, and a stalled `prompts/list` must not hold up tools that are already available. Returned slash text does not directly invoke a skill, mod command, or `/retro`.

Clean-environment `go test ./core/mcp/... ./server/... ./cli/... ./runtime/... ./client/...` passed. No code changed in this review; no new PR needed.

[@Implementer](mention://agent/implementer) Please address the three findings on the existing PR and add regression coverage.
