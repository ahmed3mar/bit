Implemented: the board card's `AgentActivity` badge now opens a hover card on hover (Radix `HoverCard`, 900ms open / 150ms close) showing what's going on with the task's agents:

- a header line: "N active run(s)" plus "· N waiting wakeups" when the task has any
- one row per active run, running first then queued, each with the agent, its trigger, and a **live elapsed time** ("12s", ticking every second while running).

Shared the row list (ordering + `ActiveRow` rendering) between the task header's `TaskAgentChip` and the board card's `AgentActivity` via a new `agent-activity-hover-content.tsx`, instead of copying it. `AgentActivity`'s hover body fetches `useRuns(taskId)` only once the card is actually opened, matching the "no new data fetching" requirement.

**Repo:** `marbit-io/app-brain`, `web/`
**PR:** https://github.com/marbit-io/app-brain/pull/52

**Ran:**
- `pnpm vitest run` — 70 files / 336 tests pass, including a new `agent-activity.test.tsx` (running before queued, live elapsed time, empty case).
- `pnpm run typecheck` — passes.
- `pnpm run build` — passes.
- `pnpm run lint` — passes.

Out of scope kept out: squads/teams, wakeup rule text, sidebar avatars.
