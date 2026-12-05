The board, as multica's — this time measured against multica's own screens, not eyeballed.

Closes MAR-95

## Why the last one looked wrong

The reverted restyle (58f8d6c) re-based the root font to 16px. That did fix the spacing, but it dragged every rem-sized *type* up 14% with it, which is not what multica looks like: multica's type comes from px tokens and does **not** move with spacing.

The actual divergence: multica's rem is the browser default (16px), so a spacing step there is 4px. Here the UI font size setting *is* the root font size (`appearance.css`: `:root { font-size: var(--ui-font-size, 14px) }`), so every rem-based utility on the board rendered at 87.5% of multica's value — `p-2` as 7px, `gap-4` as 14px, an icon button as 24.5px, a card as 8.75px/10.5px inside, a **294px column pitch where multica's screenshot measures 296**.

So the board and the task page now carry `.multica-metrics`, which sets `--spacing: 4px` and `--radius: 8px` for that subtree (Tailwind v4 resolves both on the element that reads them). Geometry is multica's at any UI font size; type stays on the px scale and never moves.

## What else changed on the board

- **Columns**: 280px, 8px padding, 12px radius, and one `bg-board-column` wash — the per-status amber/blue tints are gone (multica never tints a column by its status).
- **Column headers**: status glyph, name at `text-caption` semibold, count beside it, 28px ghost icon buttons (were 24px pills).
- **Cards**: `bg-board-card` / `border-board-card-border` / `--surface-shadow`, 8px radius, 10px/12px padding, 8px apart, hover `--surface-hover`; the custom-status chip leads the chip row, as multica orders it.
- **Drag overlay**: multica's lifted card at the card's own 256px.
- **List layout**: 36px rows, no rules, hover `--surface-hover`, under 40px rounded group headers on `--muted`, 4px apart, add button on hover.
- **Labels**: a solid pill in the label's colour with dark/light ink by BT.601 luminance (multica's `LabelChip`), instead of a bordered dot chip.
- **Tokens**: multica's radius ladder and 8px base radius, `--surface-hover` / `--surface-selected`, and the board/row tokens declared the way multica declares them — a public name a theme can set, multica's default in the `var()` fallback (`--board-column-background`, `--board-card-radius`, `--board-card-padding-x/y`, `--board-card-gap`, `--issue-row-hover-background`, …).

## Verification

| | multica (source + screenshot) | this branch (measured in Chromium) |
| --- | --- | --- |
| Column pitch | 296px | 296px |
| Column | 280px, 8px pad, 12px radius | 280px, 8px, 12px |
| Column wash | one wash, every column | identical on all 6 |
| Heading / count | 12px semibold / 12px | 12px semibold / 12px |
| Icon buttons | 28px, 6px radius | 28px, 6px |
| Card | 256px, 12px/10px pad, 8px radius | 256px, 12px/10px, 8px |
| Card title / key | 14px medium, 19.25px leading / 12px | same |
| Toolbar / chips | — | 48px / 28px, 13px |

- `pnpm typecheck`, `pnpm lint`, `pnpm test` (67 files, 320 tests) pass; a new test pins the column geometry, the single wash and the card's padding tokens.
- `node scripts/design-shots.mjs` (restored) shoots board, task and chat at 375/768/1440 in light and dark against a mocked API and fails on sideways overflow — clean.
- `pnpm check:responsive` fails on `main` too: it still waits for "Sign in to Brain" while the page says "Sign in to Bit". Left alone here.

`design/REFERENCE.md` now records the measured numbers, where each comes from in multica, and the rule that the root font must never be re-based to get them.
