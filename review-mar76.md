Request changes — marbit-io/agent#243 @ 98fe81cf (core and CLI; desktop dialog remains deferred).

| # | Sev | Lens | File:Line | Finding and fix |
|---|---|---|---|---|
| 1 | HIGH | Security | mod/plugin/install.go:432-434; plugins/worker/plugins.go:85 | `Update(..., nil)` still runs a recorded command whenever its text matches `r.Command`: the internal callback returns true before consulting `allow`. Thus a worker's `update`/`update all` can execute a command unattended if a command-source record is present, contrary to the worker's no-command rule. Gate repeat execution on an explicitly authorized interactive caller, or refuse command sources in worker updates as well as installs. Add a worker update test with a marker executable. |
| 2 | HIGH | Data safety | mod/plugin/install.go:390-406 | Updating a command-linked plugin removes its previous link before renaming the new one and saving `.installed.json`. If rename, record write, or the final `Load` fails, `Update` returns an error but the old installation is gone or replaced (and the record can disagree). The task explicitly requires failed updates to preserve the old state. Make replacement/record publication recoverable, and test a post-stage commit failure. |

Optional: `mod/plugin/command.go:68-69` buffers arbitrary stdout/stderr from marketplace code without a size cap; bound captured output to keep a noisy command from exhausting memory before timeout. `mod/plugin/command_test.go` checks installed names after failures but does not check `.staging` is empty.

Clean-environment tests passed: `go test ./mod/plugin ./cli ./cloud ./plugins/worker ./desktop/internal/settings` (temporary HOME removed). CI `qlty check` is red due to exhausted analysis minutes, not counted as a code finding.
