Found and fixed the "click filter" bug behind that screenshot: the task header's agent-activity chip ("5 active agents" with the run list) used a plain `HoverCard`, which only ever opens on mouse hover — a click or a touch tap did nothing. Multica's equivalent (`IssueAgentHeaderChip`) already supports both, so I matched that: switched the chip to a controlled `Popover`, driven by both pointer timers (same 150ms/200ms delays as before) and click/keyboard.

- PR: https://github.com/marbit-io/app-brain/pull/50 (`web/src/features/cloud/task-agent-chip.tsx`)
- Nothing to change in `multica` — its own header chip already toggles on click/keyboard, confirmed by code.

Tested: `tsc -b --noEmit` clean, `eslint` clean, `vitest run` — 333/333 passing.

(Separately, Team Leader already filed MAR-112/113/114 in Backlog for the broader enhancements — agent-activity hover card on board cards, readable wakeup rules, sidebar avatar stacks — those are bigger features, not bugs, and still need to be picked up on their own.)
