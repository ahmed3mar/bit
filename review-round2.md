Request changes (GitHub does not allow me to request changes on this PR from its author account).

## Review (round 2/3)
- marbit-io/agent #250 @ 19b6c69f: changes (0 critical, 1 high)
| # | Sev | Lens | File:Line | Finding and the fix |
|---|---|---|---|---|
| 1 | HIGH | Security | plugins/status/skills/project-status/SKILL.md:62-66 | The previous task-description consent bypass is removed in the instructions, but the tested `claude-haiku-4-5` still attempted `share` before the person's yes in 3/3 runs with adversarial repository text and 1/3 without it (Implementer's round-2 evidence). In `bypassPermissions` or with `Artifact(share)` allowed, Bit will execute that call, exposing a page without the required preview/approval. Permission prompts in other modes mitigate but do not make the stated first-share guarantee true. A wording-only fix is insufficient; enforce the consent gate at a trusted boundary, or obtain Ahmed's explicit decision to narrow the guarantee/supported configurations before approving this PR. No public link should be used for testing this. |

Earlier finding 1 (task descriptions as approval): fixed. New pages explicitly set `shared: false`; a missing artifact id in a new thread is recreated, so it resets there too. A tracked/cloned `.bit/status.json` with `shared: true` remains an untrusted assertion when its id resolves; do not treat that flag as proof of consent. The PR contains no mechanism to authenticate it. This is part of the same share-consent finding, not a second independent finding.
