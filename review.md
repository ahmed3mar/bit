Approved — no blocking findings on correctness, security, complexity, duplication, or codebase fit.

The change models Anthropic's `redacted_thinking` as a first-class block using the existing opaque `Data` field, preserves its ordering and payload on Anthropic round trips, continues dropping unsupported server-tool blocks, and explicitly verifies that non-Anthropic providers neither fail nor leak the opaque data. Context accounting also categorizes and estimates the block consistently as thinking.

Verification:
- `go test ./core ./core/provider/anthropic ./core/provider/gemini ./core/provider/openai` passed.
- `go vet ./core/...` passed.
- `git diff origin/main...HEAD --check` passed.
- `go test ./core/...` has only the known `core/provider/sse.TestReproPingsDefeatIdleTimeout` failure, independently reproduced on `main`.