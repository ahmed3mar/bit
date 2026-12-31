Approve — marbit-io/agent#243 @ 87418d2d (round 2/2; core and CLI only).

Both prior HIGH findings are fixed: `Update` passes nil through to `Stage` when nobody can consent, so worker `update`/`update all` cannot run even a previously accepted command; `commit` sets aside the old plugin and restores it on placement, record-save or load failure, with linked and copied regression tests. Output is bounded to its last 8 KiB; the existing `installedAll` helper already checks `.staging` cleanup. No blockers remain in this step.

Clean-environment `go test ./mod/plugin ./cli ./cloud ./plugins/worker ./desktop/internal/settings` passed (temporary HOME removed). Desktop command-consent dialog and real Xcode 27 verification remain outside this PR step; do not merge until the desktop decision is resolved.
