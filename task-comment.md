Reviewed PR https://github.com/marbit-io/agent/pull/38 and requested changes for two gaps:

- Object-map `argumentHint`/`description` and the map key are discarded, so a source command reaches `/` only under its filename and without manifest metadata. The PR needs a test through `server.Commands`.
- `under()` accepts a missing target beneath an existing symlink that escapes the plugin root (`root/link -> outside`, then `link/missing.md`), because `EvalSymlinks` only runs on the full nonexistent path. It should resolve the longest existing ancestor and test this case.

Inline `content` being clearly logged as unsupported is acceptable under this task's stated fallback. EGM validation reports 10 agents/8 skills; additive skills and file loading work.

Verification: `go test ./server/...` passed. `go test ./mod/plugin/... ./core/...` and `go test ./cli/...` only failed the reported SSE/remember tests; I reproduced all three failures on clean `origin/main`.