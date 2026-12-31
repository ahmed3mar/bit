Approve (GitHub does not allow this account to approve its own PR).
## Review (round 3/3)
- marbit-io/app-brain #146 @ e83b530: **approve (0 critical, 0 high)**

Both earlier blockers are fixed. Missing catalog rows remain unstored until their switch is used, so saving an unrelated account change does not disable available models; the context field on an unstored row is now read-only, and editing it after switching on saves the value. The state transition is shared across every provider; stored rows, including stored-off models, retain their editable context. The regression test exercises untouched save, explicit switch on/off and context persistence.

Optional, not blocking: tests for partially populated accounts and stored-off context, and a PR-body note about read-only context. These are residual coverage/documentation notes, not regressions; needs: decision only if the requester wants them before merge.

I ran `pnpm test` with its **default timeout** in a clean environment: **132 files, 752 tests passed**. Implementer reports `pnpm check:types`, `pnpm lint`, and `pnpm build` passed. At review time CI's `workflow/go-app` was still running; three other checks passed. Do not treat pending CI as green.
