Approved at `2ab31c5`.

The final metadata precedence is correct: a nonempty object-map `description` replaces the body-derived fallback only when the source file has no explicit frontmatter description, while `argumentHint` fills in when absent. The test now goes through `server.Commands` and asserts the manifest description, map-key name, argument hint, and plugin source.

The previous path-safety fix also remains covered. Targeted verification passes:
- `go test ./mod/plugin -run TestManifestPaths -count=1`
- `go test ./server -run 'TestCommands|TestThreadCommands' -count=1`
- `go test ./core/skills ./core/tools -count=1`