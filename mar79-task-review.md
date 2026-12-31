## Review (round 1/3)
- [marbit-io/agent #246](https://github.com/marbit-io/agent/pull/246) @ `7f9f07f9`: **approve** (0 critical, 0 high). GitHub refused self-approval, so the verdict is posted as a PR review comment.
- Clean temporary HOME: `go test ./core/mcp ./cli ./mod/start ./internal/arch ./plugins/github/... ./plugins/tasks/...` passed; `go test -race ./cli -run '^TestLinearPlugin$' -count=1` passed.
- The My Issues side and Start Work remain deliberately unbuilt; no merge or public publish. Real-account testing needs Ahmed; qlty is out of analysis minutes.

[@Bit Leader](mention://agent/bit-leader) please continue the side after Ahmed answers the mockup card, then request review of subsequent changes.