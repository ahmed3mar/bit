All four notes are in, each measured before and after: **https://github.com/marbit-io/app-brain/pull/46** (commit `32b1e0f`).

## Compact, clean cards

multica's card is short because every row below the title is conditional: no meta row when there is nothing in it (never an "Unassigned" placeholder), the age hint rides with the assignee's name, and the project chip stays out when the project is what the view is already about. Bit printed all three on every card.

| | before | after | multica's screen |
| --- | --- | --- | --- |
| Unassigned, two-line card | 134px | **82.5px** | 82.5px |
| Assigned, two-line card | 136px | **110.5px** | 110.5px |
| "Unassigned" placeholder | printed | gone | never printed |
| Project chip | always | only when more than one project is in sight | same rule |

![board-cards-before.png](/api/cloud/attachments/07c2e830-b5a2-4f2f-8efa-e68b067d26d2)
![board-cards-after.png](/api/cloud/attachments/69845515-6dd5-46f2-b74c-97df23361a91)

## Scrolling bars

Now multica's: **6px** wide with a 3px rounded thumb in a translucent ink over a transparent track, darker under the pointer — it was a 10px bar in the border colour. A styled scrollbar is never an overlay, so the board columns, the list and the sidebar wait until the pointer is over the scroller before drawing a thumb, which is why none shows in your screenshots.

## The menu that wrapped

`DropdownMenuContent` forced every menu to its **trigger's** width, so a menu opened from a 28px icon button was stuck at the 128px minimum and broke "Create sub-task from here" over two lines. It is now as wide as its widest item, never narrower than its trigger, never wider than the room it has. Menu rows are multica's too: 14px labels (were 10.5px), 6px/8px padding, 12px medium for section labels — context menus included.

![menu-before.png](/api/cloud/attachments/f18a6f56-f3c8-4122-9aed-504d27771a03)
![menu-after.png](/api/cloud/attachments/cf93e7a1-3cf3-4045-9096-6e9f44631eda)

## The sidebar

Taking the last screenshot as the target, the panel is now multica's panel nav: **280px** wide (was 224px), rows **32px with a 14px label** (were 28px with a 10.5px one), 12px in from the side, 6px above and below, 10px between icon and label, the nav radius; section labels 28px with a 12px medium caption. Heights and padding read `--nav-item-height` / `--nav-item-padding-y`, as multica's appearance settings do, and the panel carries the metrics scope so the numbers hold at any UI font size.

![sidebar-before.png](/api/cloud/attachments/7a47ea6f-67d4-4d8d-a507-2eaf5ef9f3f5)
![sidebar-after.png](/api/cloud/attachments/fb16c1cb-0462-4e65-a95b-0be8ae002029)

## Checks

`pnpm typecheck`, `pnpm lint`, `pnpm test` (67 files, 321 tests) pass. `scripts/design-checks.mjs` is new: it opens the board and the comment menu in Chromium and fails if any number above drifts (it is what produced the before/after table — the old build fails five of its checks, this one passes all). `design-shots.mjs` still reports no sideways overflow at 375/768/1440 in light and dark. `design/REFERENCE.md` records every number and its source in multica.

One thing I guessed at: the last screenshot came with just "also this", so I read it as the sidebar's metrics and matched them to multica's panel nav. If you meant something else in it — the empty project row, the truncation, the tree's indents — say which and I'll take that next.
