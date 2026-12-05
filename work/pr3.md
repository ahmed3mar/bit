Working sub-tasks, and a collapse that keeps the signal — multica's two answers about a parent's children, neither of which Bit gave.

Closes MAR-95

## What multica does

| Question | multica's answer | where |
| --- | --- | --- |
| Which sub-task is being worked on? | the agent badge on the row, right after the identifier | `list-row.tsx` |
| How many agents are on the children? | one "N agents working" chip in the sub-tasks header — and it rides **outside** the disclosure, so a collapse keeps it | `sub-issues-agent-working-chip.tsx` |
| How far along are they? | a progress pill: an 11px ring + `done/total` | `issue-detail.tsx` |
| What does a collapsed section show? | the count only while collapsed (an open section lists what it counts), chips beside the title, a sliding panel | `issue-sidebar-section.tsx`, `collapsible.tsx` |

## What changed here

- **Per-row badge**: every sub-task row (column and rail) carries the agents on that child, dimmed while they are only queued.
- **"N agents working" chip**: in the sub-tasks header, faces + a shimmering count, `rounded-full bg-muted/60 px-2 py-0.5 text-micro`. It reads the one shared active-runs query narrowed to the children — so a frame that does not touch them does not re-render the section — and falls back to the children's `agent_status` when the endpoint is missing.
- **Progress ring** in the header pill, at multica's 11px.
- **Collapsed items**: a rail section's count shows only while collapsed, with `countWhenOpen` for counts the open list does not state itself (sub-task progress, a list cut at ten); a `status` slot outside the disclosure keeps chips readable with the body shut; `aria-expanded` on the toggle.
- **Motion**: `CollapsibleContent` now animates height and opacity over 180ms on multica's easing (`cubic-bezier(0.23, 1, 0.32, 1)`), `flow-root`, clipping only while it moves — every disclosure in the app, as multica's.
- `ProgressRing` and the agent badge move out of `cloud-board.tsx` into `features/cloud/agent-activity.tsx`, shared by the board and the task page; the new chip lives there too.

## Verification

`scripts/design-checks.mjs` gained four assertions, rendered against a parent with three children, one of them running:

| | merged `main` | this branch |
| --- | --- | --- |
| Header progress ring | absent | present |
| "N agents working" chip | absent | `1 agent working` |
| Chip with the list collapsed | absent | still there |
| Badge on the row being worked on | absent | the agent's face |

`main` fails all four; this branch passes. Also `pnpm typecheck`, `pnpm lint`, `pnpm test` (67 files, 321 tests), and `design-shots.mjs` at 375/768/1440 in light and dark with no sideways overflow. `design/REFERENCE.md` records the rules and the multica file behind each.
