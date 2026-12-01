Reviewed [app-brain PR #39](https://github.com/marbit-io/app-brain/pull/39) against the plan and acceptance criteria: **no blocking findings**.

- The ETag LRU is mutex-protected, bounded to 2,000 entries / 256 KiB bodies, and keyed by installation plus full path. Only eligible GETs use it, and `304` responses decode the cached body.
- PR discovery is off the synchronous read path and uses the existing one-minute, mutex-protected background scheduler with a bounded context.
- Linked PR state/check/review output remains populated, and web polling stops for `done`/`canceled` tasks.
- The targeted web test passes locally (5/5), and ESLint passes. Go is unavailable on this worker, but the PR's `workflow/go-app` CI check passed; commit/title/deploy-info and Qlty checks also passed.

The PR was merged to `main` as `53d05b6` before the review completed. The only failed check is the post-merge `workflow/destroy` cleanup job, not the implementation/build check.