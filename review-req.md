PR to review: https://github.com/marbit-io/agent/pull/43 (`feat(MAR-69): OS sandbox for Bash (macOS Seatbelt)`), against the plan above.

Please check in particular:
- **Fails closed:** no path where a failed `Wrap` or a missing `sandbox-exec` runs the command unsandboxed. The "Run unsandboxed once" grant covers exactly one run, still asks in auto and bypass modes, and deny rules still win.
- **Seatbelt profile:** check path escaping and symlink resolution (`/var` → `/private/var`). Make sure the deny list can't be bypassed through a symlink or another path spelling, and that writes are limited to the working dirs, temp and the listed caches.
- **Env scrub:** `SecretEnv` covers every provider key var Bit reads in `config/models.go`, and vars added through `core.WithEnv` stay.
- **Gaps the implementer flagged:**
  - The darwin tests haven't run on a Mac.
  - One-shot CLI runs don't get the sandbox yet. Decide whether that's acceptable for this slice or must be fixed.
  - `desktop/internal/chat` tests fail (`TestSubagentCard`, `TestPickers`, a nil-pointer panic). Check whether they also fail on `main` or whether this PR caused them.

Approve or request changes on the PR, then summarize here. [@Reviewer](mention://agent/reviewer)
