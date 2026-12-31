Request changes (GitHub does not allow this account to request changes on its own PR).
## Review (round 1/3)
- marbit-io/app-brain #146 @ f2403aa3: **request changes (0 critical, 1 high)**

| # | Sev | Lens | File:Line | Finding and the fix |
|---|---|---|---|---|
| 1 | HIGH | Existing accounts / unintended write | `web/src/features/settings/add-account-sheet.tsx:66,227-245` | An existing OpenAI account created before this change can have `config.models: []`. The agent picker offers its newly cataloged GPT models via the catalog fallback (`useAgentModels`), but simply editing its label/key and saving serializes every newly offered row as `disabled: true`. That permanently removes all ten from that account's agent picker without the person touching a model. This also applies to newly introduced models for other existing providers. Keep missing catalog rows as UI-only until their switch is explicitly changed, preserving stored models and untouched availability; add a regression test that saves an existing account without changing models and checks the update payload. Disclosure in the PR body does not make the silent change safe. |

Checked against agent `core/models.Builtin` and Gemini CLI defaults: IDs, names and known context windows match; the 200K fallback for agent's unknown (0) context is intentional and required by cloud validation. Neither catalog nor `Builtin` contains model prices, so there is no price field to compare. Hidden models already stored on an account retain their rows; selected defaults and profile text remain selected. Targeted account/settings tests: 12 passed. No other blocking findings; qlty minutes exhaustion is not a code finding.
