Approved head `71ab97d`. The missing message-thread call-site update is now committed, and `TestThreadsWithAdvisorEnabled` covers the important integration: advisor raw blocks are rendered/hash-matched consistently between `recordThread`, `threadPlan`, and the request body, so continuation remains valid.

The earlier findings are also resolved: client advisor calls are `KindInteract` and allowed under default/plan policies; `advisorMaxTokens` reaches native Anthropic requests; mode selection remains mutually exclusive; transcript filtering, usage separation, per-turn caps, and no-advisor golden behavior look correct.

Verified from a clean export of the exact pushed commit: `go build ./...`, focused vet, focused tests, and `go test -race ./core/tools ./cli ./plugins/worker ./core/provider/anthropic` pass. The requested suite has only the acknowledged pre-existing `TestReproPingsDefeatIdleTimeout` failure.

GitHub may reject a formal approval because this credential owns the PR; if so, this comment is the approval verdict.