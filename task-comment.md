Re-review complete: **approved PR #29 at `71ab97d`**: https://github.com/marbit-io/agent/pull/29#issuecomment-7348528195

The committed thread fix now builds and the new regression test verifies advisor raw blocks remain consistent across thread recording, fingerprint/hash matching, and continuation. The prior permission-kind and native `advisorMaxTokens` findings are resolved, and the full single-PR diff against `main` is ready.

Verified from a clean export of the exact pushed commit:
- `go build ./...` — passed
- focused `go vet` — passed
- focused package tests — passed
- `go test -race ./core/tools ./cli ./plugins/worker ./core/provider/anthropic` — passed
- requested suite — only the acknowledged pre-existing `TestReproPingsDefeatIdleTimeout` failure

GitHub disallowed formal approval because this credential owns the PR, so the linked PR comment is the approval verdict. No code changes were made in this review run.