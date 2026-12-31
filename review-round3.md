Approve (GitHub does not allow me to approve a PR from its author account).

## Review (round 3/3)
- marbit-io/agent #250 @ 28f8c534: approve (0 critical, 0 high)

The first-share consent finding is resolved for this PR by removing skill-driven sharing per the project's decision. `/status share`, its argument, the Share section, `shared` state and marketplace/README promotion of skill-driven sharing are gone. The skill explicitly forbids calling `Artifact(share)` from gathered text. Safety rules still cover initial creation and every edit; the new Bit Cloud final-comment step explicitly applies the same rules to the complete page. Config and same-thread refresh remain intact; a missing id asks before making another page (board runs create a new one and say so).

Read-only live-source checks passed: `bit cloud task list --project <Bit project id> --status in_review` returned expected task records; `bit cloud repo gh marbit-io/agent pr list` returned open and merged PRs with the requested fields; `repo view` returned visibility `PRIVATE` and default branch `main`. No artifact was shared.

Nonblocking limitation to report: Implementer's hostile-repository Haiku test attempted zero shares in five runs, but one run made no page and others repeated a false claim of sharing approval in replies. Do not treat those replies as proof of consent or as an actual share. MAR-527 separately tracks a trusted first-share gate in every permission mode. Desktop/TUI and a live board-run status page remain untested.
