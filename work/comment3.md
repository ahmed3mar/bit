Done, on top of the merged work: **https://github.com/marbit-io/app-brain/pull/47** (commit `6e63196`).

multica answers two different questions about a parent's children, and keeps both readable with the list shut. Bit answered neither — now it does.

| | merged `main` | now | multica |
| --- | --- | --- | --- |
| Which sub-task is being worked on | nothing | the agent's face on that row, right after the key (dimmed while only queued) | `list-row.tsx` |
| How many agents are on the children | nothing | one **"N agents working"** chip in the sub-tasks header | `sub-issues-agent-working-chip.tsx` |
| That chip with the list collapsed | — | still there — it rides outside the disclosure, which is the point of it | same |
| How far along the children are | `1/3` | an 11px progress ring beside `1/3` | `issue-detail.tsx` |

**Collapsed items**, as multica's sidebar sections: a section's count now shows only while it is collapsed (an open section already lists what it counts), with an exception for counts the open list does not state itself — sub-task progress, or a list cut at ten; chips sit outside the disclosure so a collapse keeps them; the toggle carries `aria-expanded`. And every disclosure in the app now slides instead of snapping: height and opacity over 180ms on multica's own easing, clipping only while the height moves.

## Sub-tasks, open

![subtasks-before.png](/api/cloud/attachments/c7ed0bcf-9deb-4ce6-b7d3-ec4ffa96f3da)
![subtasks-after.png](/api/cloud/attachments/7d5fca9c-7638-486b-8fbe-7a24d1269edb)

## The same header, collapsed — the signal stays

![collapsed-before.png](/api/cloud/attachments/fc1ae54a-1071-4b3e-aebd-7ac5a5acf770)
![collapsed-after.png](/api/cloud/attachments/481085c6-16c4-4366-b17d-68668a85431c)

The chip reads the one shared active-runs query narrowed to the children, so a run that does not touch them does not re-render the section, and a server without that endpoint falls back to the children's own working state. `ProgressRing` and the agent badge moved out of the board into `features/cloud/agent-activity.tsx`, shared by the board and the task page.

**Checks:** `scripts/design-checks.mjs` grew four assertions for exactly the rows above, rendered against a parent with three children one of which is running — merged `main` fails all four, this branch passes. Plus `pnpm typecheck`, `pnpm lint`, `pnpm test` (67 files, 321 tests) and `design-shots.mjs` at 375/768/1440 in light and dark with no sideways overflow. `design/REFERENCE.md` records each rule and the multica file it came from.

If "working subtasks" also meant surfacing a *parent* card's working children on the board itself, multica's board card doesn't do that (it shows the progress ring only) — say the word and I'll add it as a Bit-specific touch.
