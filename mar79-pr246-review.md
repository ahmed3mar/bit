## Review (round 1/3)
- marbit-io/agent #246 @ 7f9f07f9: approve (0 critical, 0 high)

Reviewed the full diff and the separate precedence commit. GitHub's review prompt, PATH widening, and missing-Claude error remain unchanged; tasks thread/branch behavior is preserved. Unset variable-based Authorization no longer blocks OAuth; literal headers and own-env credentials remain intact. Bit Cloud's plugin MCP entry wins among plugins, while user/project settings still take precedence. No credentials enter item JSON or error output in the changed paths.

Verified: clean temporary HOME `go test ./core/mcp ./cli ./mod/start ./internal/arch ./plugins/github/... ./plugins/tasks/...` passed; `go test -race ./cli -run '^TestLinearPlugin$' -count=1` passed. `qlty check` is red for exhausted analysis minutes; real Linear account testing remains pending Ahmed. This PR deliberately does not include My Issues or Start Work, which remain in MAR-79; do not merge until that work is handled.
