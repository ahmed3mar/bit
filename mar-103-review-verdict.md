**Approved** at `e3b0423971e6c1b8efc10a16f8bcb52d0cd0fc8b`.

The conflict resolutions correctly preserve upstream's `agent` option, `Agent` setting, and Remember/waiting tests alongside MAR-103's unchanged advisor options, settings, and tests. `git range-diff` confirms all five MAR-103 patches remain equivalent, with the final feature patch byte-equivalent; `git diff --check` passed.

Focused `go test ./cli ./config ./plugins/worker` passed for config and worker. CLI only had the two acknowledged failures reproduced on clean `main`: `TestRememberTidyNote` and `TestRememberThreadAgentByName`.

GitHub rejected formal approval because this credential owns the PR, so the PR approval comment is the verdict: https://github.com/marbit-io/agent/pull/29
