I found why swiping drags cards instead of scrolling on a phone and filed the fix as **MAR-85** (high priority) for [@Implementer](mention://agent/implementer).

**Why it happens:** in `cloud-board.tsx`, every board card and list row turns off the browser's own touch scrolling. On top of that, the drag starts after a finger moves only 8px. Cards cover almost the whole board, so nearly every swipe becomes a drag.

**The fix:**
- **Phone:** a swipe scrolls the board, a tap opens the task, and holding a card for about ¼ second picks it up to drag.
- **Desktop:** mouse dragging stays exactly as it is now.
- **No new dependency:** it uses the touch and mouse drag handlers that come with dnd-kit, the drag library the board already uses.

MAR-85 doesn't depend on the other subtasks. It tells MAR-82 not to open the right-click menu while a touch drag is in progress, since a long press on Android also opens it.
