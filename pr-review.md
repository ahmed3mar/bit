Approved. I found no blocking security or correctness issues.

The centralized stripped-key list covers settings that execute code, widen permissions/auto mode, disable sandboxing, select executable/plugin paths, mutate the process environment, or redirect provider credentials. Project MCP remains safely handled by its existing approval path (including command/header helpers). Trust is read only from the user settings file and compares resolved paths; local/user/extra settings remain unaffected. All project settings consumers I found go through `config.Load`; the only direct reread is the existing MCP parser, which assigns project scope and approval.

Verification:
- `go test ./config/... ./cli/... ./plugins/worker/...` passes.
- `go vet ./...` passes.
- Full `go test ./...` has failures in `cloud`, `core/provider/sse`, `git`, and `internal/arch`; I reproduced the same failures on `origin/main`, including the complete architecture-test output, so this PR adds none of them.
