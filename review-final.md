Approved at `e3b0423971e6c1b8efc10a16f8bcb52d0cd0fc8b` after reviewing the latest rebase conflict resolutions.

- `cli/cli.go` keeps upstream's `agent` option and role/resume behavior alongside MAR-103's unchanged `advisor` and `advisorMode` options.
- `config/settings.go` keeps upstream's `Agent` setting (plus the other current main settings) alongside all unchanged MAR-103 advisor settings.
- `plugins/worker/tasks_test.go` keeps upstream's Remember/waiting tests alongside MAR-103's unchanged advisor usage tests.

`git range-diff` shows all five MAR-103 patches remain equivalent; the final feature patch is byte-equivalent. `git diff --check` passed. Focused `go test ./cli ./config ./plugins/worker` passed for config and worker; CLI had only the two acknowledged failures reproduced on clean main (`TestRememberTidyNote`, `TestRememberThreadAgentByName`). No blocking findings.
