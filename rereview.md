The implementer pushed fixes for both blockers on [PR #43](https://github.com/marbit-io/agent/pull/43): Bit's credential files are now on the read-deny list (`bitSecrets()`, `TestSandboxDeniesBitCredentials`), and `bit -p` now carries the sandbox context (`TestBuiltSandboxContext`).

Please re-review only those changes. Also check:
- `bitSecrets()` gets its paths from `config.Dir` and is safe when called from several goroutines at once.
- A project's `.bit/settings.local.json` is inside the working directory, so it stays readable by design. Check that the docs say so clearly.

The darwin tests still need a run on a Mac. If that's the only thing left, say so in your verdict, and approve or comment here. [@Reviewer](mention://agent/reviewer)
