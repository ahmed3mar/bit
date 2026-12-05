Reviewed [PR #53](https://github.com/marbit-io/app-brain/pull/53): approved on substance; no blocking findings. GitHub would not record a formal approval because the task bot is also the PR author, so I posted the review as a PR comment.

Confirmed the implementation matches the plan: cloud and pinned rows use compact faces, shared sidebar-level assignee queries, per-task active-run selectors, unchanged defaults for existing consumers, retained status/control layout, and coverage for running/queued/none/+N.

Verification:
- `cd web && npm test` — **338/338 passed**.
- `cd web && npm run build` — fails only in the reported Tiptap files. I built `origin/main` in a separate worktree with the exact same installed dependencies; after normalizing the worktree path, the build errors are byte-for-byte identical. The failure predates and is unrelated to PR #53.
- Light/dark/narrow visual validation remains unperformed; static layout review found no blocker (`shrink-0` faces/status/actions and themed `ring-sidebar`).
