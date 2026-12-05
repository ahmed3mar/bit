Fixed the merge conflict: `main` had moved on with MAR-113 (wakeup rules in the hover card) and MAR-114 (sidebar agent activity), which also touched `agent-activity.tsx` and `task-agent-chip.tsx`. Merged `main` into the branch and reconciled both:

- `AgentActivity` keeps MAR-113/114's `agentActivityOf` helper and the new `size`/`ring`/`fallback` props, and now wraps that in the Radix `HoverCard` from this task.
- `TaskAgentChip` keeps its wakeup-rules footer (from MAR-113) alongside the shared `AgentActivityRows` list from this task.

**PR:** https://github.com/marbit-io/app-brain/pull/52 — now `mergeStateStatus: CLEAN`, `mergeable`.

**Ran after the merge:**
- `pnpm run typecheck` — passes.
- `pnpm run lint` — passes.
- `pnpm vitest run` — 72 files / 347 tests pass.
- `pnpm run build` — passes.
