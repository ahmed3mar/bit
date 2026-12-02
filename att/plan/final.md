I compared Bit Cloud's board (`app-brain/web/src/features/cloud/cloud-board.tsx`) with multica's board and its right-click menu, using your two screenshots. I've split the work into 3 subtasks for [@Implementer](mention://agent/implementer). This run changed no code, so no PR is needed here.

**Where Bit stands:** the layout, columns, column "+" buttons, card fields and "Working" badge already follow multica. The header's "…" menu already has multica's items (Status, Priority, Assignee, Due date, Open in new tab, Pin, Copy link, Relations, Delete). The gaps:

| Task | What it adds |
|---|---|
| **MAR-82** Board: right-click a card or row for the task menu | Right-clicking a card or list row opens the existing "…" menu at the cursor. The menu items are reused, not copied. There is one menu per board rather than one per card, so large boards stay fast. Delete from the board stays on the board. |
| **MAR-83** Task menu: Rename task and Create sub-task at the top | multica's first two items. Rename opens a small dialog that saves the new name. Create sub-task moves out of Relations ›. Waits on MAR-82, since both edit the same menu file. |
| **MAR-84** Board cards: custom status chip, waiting and blocked markers | What multica's cards show and Bit's don't: a chip for custom statuses (like "Ready to Merge"), a "Waiting until a PR is merged…" marker from agent wakeups, and a "Blocked by MAR-…" marker. The task list already returns the data for all three, so only the web changes. |

**Left out on purpose:**
- **Start date** and **Copy local workdir path:** tasks have no start date, and the web doesn't know the worker's folder.
- **Right-click acting on a whole multi-selection:** possible later, through the bulk bar.

**Earlier failures:** the earlier Implementer runs on MAR-81 failed on HTTP 401s and a worker that never picked up the run, not on the work itself.
