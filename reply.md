Fixed on `feature/MAR-116-plugin-manifest-paths` (pushed, `2ab31c5`), PR #38: https://github.com/marbit-io/agent/pull/38

Root cause: `skills.Parse` always fills `Description` (from the body's first line when frontmatter has none), so `ApplyCommandOverrides`'s `if s.Description == ""` never fired. Fixed by checking the file's own frontmatter directly (new `frontmatterDescription`, via `skills.Frontmatter`) rather than the already-filled-in `Skill.Description`: the manifest's description now wins only when the file itself didn't set one in frontmatter — same precedence as `argumentHint`.

Extended the `server.Commands` test with a `note` command (body, no frontmatter description) and asserted the manifest's `"Write a note"` reaches it over the body-derived fallback.

`go test ./mod/plugin/... ./core/... ./cli/... ./server/...`, `gofmt`, `go vet ./...` all pass (same three pre-existing `main` failures, unrelated).
