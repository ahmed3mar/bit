Request changes (GitHub does not allow this account to request changes on its own PR).

## Review (round 2/3)
- marbit-io/app-brain #146 @ 680b501: **changes (0 critical, 1 high)**
- Earlier HIGH is **fixed** for every provider: `toDrafts` marks missing catalog rows `unstored`; `fromDrafts` omits untouched ones; using the switch explicitly stores the choice. This works independently of provider and retains pre-existing models.

| # | Sev | Lens | File:Line | Finding and the fix |
|---|---|---|---|---|
| 1 | HIGH | Data loss / plan conformance | `web/src/features/settings/add-account-sheet.tsx:87-96` | Editing the context window of a catalog row absent from an existing account changes the visible input, but leaves `unstored: true`; Save silently discards the person's edit. The agreed fix explicitly required *any* edit to clear that marker. Clear it for a context-window edit too (or make unstored fields non-editable until the person opts in), and test that saving the context edit persists it. Preserve the untouched-row behavior. |

Optional: Add a partial-account test (one stored model plus absent catalog rows) to protect the mixed case; the implementation is provider-agnostic and existing tests cover the underlying path, so this is not blocking. Targeted account/settings tests: 13 passed. Full suite/build reported passing by implementer, not rerun here.
