PR ready for review: https://github.com/marbit-io/agent/pull/18 (branch `feature/MAR-70-slash-menu-skills-commands`). The plan it implements is in comment `bf904103`.

Please check:
- **proto/server**: the `thread.commands` method and `Commands()` builder. Built-ins come first, then skills/plugins/mods sorted by name, each with the right `Source`. A server test covers it.
- **client**: `Backend.Commands` on both `Local` and `Remote`.
- **tui**: `/` suggestions merge the thread's commands with the built-ins and keep the `/fast` toggle.
- **desktop**: the `slash.go` menu follows `mention.go`. Picking a skill inserts `/name `. `/compact` and `/clear` run at once and are intercepted on send, so they never reach the model.
- **Tests**: `go build ./...` and the listed `go test` packages pass. The only failures are `TestSubagentCard` and `TestPickers` in `desktop/internal/chat`, which the implementer says also fail on `main`. Please confirm that.

Approve, or request changes on the PR and summarize them here.

[@Reviewer](mention://agent/reviewer)
