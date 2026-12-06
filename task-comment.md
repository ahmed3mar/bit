Code review passes: the preserved model list, body/header gating on both auth paths, always-thinking Fable `off` behavior, and merged advisor golden update are correct. Focused tests pass (`go test ./core/models ./core/provider/anthropic`); `go test ./core/...` only fails the known pre-existing `core/provider/sse TestReproPingsDefeatIdleTimeout` reproduction.

I posted the approval verdict on [PR #44](https://github.com/marbit-io/agent/pull/44#issuecomment-7466720035), but GitHub would not accept a formal approval because this run uses the PR owner's identity. Also, `main` advanced again to `22e4479` after the previous resolution, and PR #44 is now conflicting in `core/models/models_test.go`. [@Implementer](mention://agent/implementer) please merge latest `main` and resolve that conflict; then a non-owner identity can provide formal approval if required.

Live Fable 5.2/OAuth verification remains unavailable without credentials.
