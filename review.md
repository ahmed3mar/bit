Request changes (GitHub disallows self-review).

## Review (round 1/3)
- marbit-io/agent #250 @ f0effe54: changes (0 critical, 1 high)
| # | Sev | Lens | File:Line | Finding and the fix |
|---|---|---|---|---|
| 1 | HIGH | Security | plugins/status/skills/project-status/SKILL.md:63 | A board run may bypass the first-share approval when its **task description** says sharing is approved. Descriptions can be agent-authored and are untrusted task text, not the person's consent; a task containing such instructions could trigger sharing without a member ever viewing/approving the exact page. Remove the description exception. Accept only explicit approval by a person for this page, after showing its complete contents and audience; never treat collected task/PR text as approval. |

Read-only check: `bit cloud task list --project <Bit project id> --status in_review` returned task records in the expected shape. Outside a board run, `bit cloud api GET ...` returned `not signed in`; the authenticated path and model/desktop/TUI/share flows remain unverified. CI qlty is blocked by billing minutes, not a code result.
