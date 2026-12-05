The Bit Cloud board is multica's board now — this time measured against the screen you shared, not eyeballed.

**PR:** https://github.com/marbit-io/app-brain/pull/46

## Why the earlier attempt looked wrong

It re-based the root font to 16px. That fixed the spacing but dragged every rem-sized *type* up 14% with it — which is exactly "larger and looser", and not what multica looks like, because multica's type comes from px tokens and does not move with spacing.

The real divergence: multica's rem is the browser default (16px), so a spacing step there is 4px. In Bit's web the UI font size setting **is** the root font size (`:root { font-size: var(--ui-font-size, 14px) }`), so every rem-based utility on the board rendered at 87.5% of multica's — `p-2` as 7px, `gap-4` as 14px, icon buttons as 24.5px, a card as 8.75/10.5px inside: a **294px column pitch where your screenshot measures 296**.

The board (and the task page) now carry one small scope, `.multica-metrics`, that sets `--spacing: 4px` and `--radius: 8px` for that subtree. Geometry becomes multica's at any UI font size; type stays on the px scale (`text-caption`, `text-body`, …) and does not move at all.

## What that makes identical

| | multica (code + your screenshot) | Bit now (measured in Chromium) |
| --- | --- | --- |
| Column pitch | 296px (280 + 16 gap) | 296px |
| Column | 280px, 8px padding, 12px radius | 280px, 8px, 12px |
| Column wash | one muted wash on every column | identical on all columns |
| Heading / count | 12px semibold / 12px | 12px semibold / 12px |
| Icon buttons | 28px, 6px radius | 28px, 6px |
| Card | 256px, 12px/10px padding, 8px radius | 256px, 12px/10px, 8px |
| Card title / key | 14px medium (19.25px leading) / 12px | same |
| Cards apart | 8px | 8px |

Beyond the metrics: the per-status amber/blue column tints are gone (multica paints every column with the same wash), cards sit on the board/surface tokens with multica's shadow and hover, the custom-status chip leads the chip row, the drag overlay is multica's lifted card, the list layout is 36px rows with no rules under 40px rounded group headers, and labels are solid colour pills with contrast-picked ink, as multica's `LabelChip`.

## Before → after (dark, 1440)

![board-before-dark.png](/api/cloud/attachments/505fa6d0-6b82-4768-a303-a52ba2cb02fd)
![board-after-dark.png](/api/cloud/attachments/16c16ac5-d3a4-4617-920c-6163da8784cb)

## Before → after (light, 1440)

![board-before-light.png](/api/cloud/attachments/df97f650-4471-4905-b173-085208f208ee)
![board-after-light.png](/api/cloud/attachments/f8c0fafa-543e-43ae-b4ef-9a17dda437ee)

The task page got the same metrics scope (its type was already on multica's scale), so its spacing and radii are multica's too:

![task-after-dark.png](/api/cloud/attachments/8c3012d5-4823-4794-8035-f9d3d88d5a47)

## Checks

`pnpm typecheck`, `pnpm lint`, `pnpm test` (67 files, 320 tests) all pass; a new test pins the column geometry, the single wash and the card's padding tokens. `scripts/design-shots.mjs` is back and shoots board, task and chat at 375/768/1440 in light and dark against a mocked API, failing on sideways overflow — clean. (`pnpm check:responsive` fails on `main` as well: it still waits for "Sign in to Brain" while the page says "Sign in to Bit"; untouched here.)

`design/REFERENCE.md` records every number, where it comes from in multica, and the rule that the root font must never be re-based to get it — so the next pass starts from the measurements rather than a guess.

One thing I deliberately left alone: the board's **toolbar** (scope tabs, search, "agents working", Filter/Display) has no multica counterpart, so it keeps Bit's own composition — now at multica's 48px/28px metrics. If you want the toolbar turned into multica's view header too, say so and I'll do that next; same for a full pass over the task page's structure against the screen in the description.
