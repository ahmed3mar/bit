Requesting changes for two compatibility/safety gaps:

1. Object-map metadata is parsed but discarded. `commandDef.ArgumentHint` and `Description` never reach the loaded `skills.Skill`, so they do not reach `server.Commands` or the `/` menu. I verified a manifest entry `"status": {"source":"./commands/check.md", "argumentHint":"[env]", "description":"Manifest description"}` appears as command `check` with an empty hint and the file-body fallback description. Please carry the map key/overrides through loading (at minimum apply `argumentHint` when file frontmatter omits it, as planned) and add a test that loads an object-map source and asserts it through `server.Commands`.

2. `under()` only calls `EvalSymlinks` on the complete target. If the final target does not exist, evaluation fails and the unresolved path is accepted even when an existing parent symlink points outside the plugin root. A probe with `root/link -> outside` showed `under(root, "link/missing.md")` succeeds. Resolve the longest existing ancestor (or otherwise securely canonicalize parents) before applying the lexical remainder, and test this case. This matters for a clear invariant even though the current subsequent `exists` check normally skips that missing path; it avoids a TOCTOU/path-validation hole and makes `under` itself satisfy its contract.

The inline `content` fallback is acceptable for this task because the proposal explicitly permits logging it as unsupported. Existing symlink targets and lexical `..` escapes are rejected correctly, additive skills and file loading work, and the EGM validation output meets the 10-agent/8-skill criterion.

Verification run:
- `go test ./server/...` passes.
- `go test ./mod/plugin/... ./core/...` has only the known `core/provider/sse.TestReproPingsDefeatIdleTimeout` failure.
- `go test ./cli/...` has only the known `TestRememberTidyNote` and `TestRememberThreadAgentByName` failures.
- All three failures reproduce on clean `origin/main`.