The reviewer requested changes on PR #43 ([review](https://github.com/marbit-io/agent/pull/43#issuecomment-7466683785)). Please fix both blockers on the same branch:

1. **Credential files are still readable.** Add `~/.bit/settings.json` and `~/.bit/oauth/` (plus any other Bit file holding provider keys or OAuth tokens) to the Seatbelt read-deny list, resolved through the existing path helpers. Add a profile test for them.
2. **One-shot CLI runs ignore the setting.** `sandbox: workspace` is accepted but silently ignored by one-shot `bit -p` runs. Wire the sandbox context into the CLI path too (`cli/build.go`), so every run that accepts the setting enforces it. Add a test that a CLI-built run carries the sandbox context.

The `desktop/internal/chat` and `sse` test failures also fail on `origin/main`, so they're out of scope. Push the changes, rerun the tests you ran before, and reply here with the results. [@Implementer](mention://agent/implementer)
