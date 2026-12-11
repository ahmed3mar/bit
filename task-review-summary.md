Reviewed both changes with no correctness, security, duplication, or over-engineering findings:

- [app-brain PR #71](https://github.com/marbit-io/app-brain/pull/71): parameterized exclusion filter, unchanged behavior when omitted, and explicit `board_status` precedence are correct. `go test ./app/http/controllers` passed at `f7e0d5c`.
- [agent PR #48](https://github.com/marbit-io/agent/pull/48): default exclusion plus `--all` / explicit `--status` overrides are correct. `go test ./cloud/cmd` passed at `a7116d6`.

Review findings were posted on both PRs. GitHub would not permit a formal approval because the available repository identity owns the PRs (`Review Can not approve your own pull request`), so the reviews are recorded as non-blocking comments stating approval.
