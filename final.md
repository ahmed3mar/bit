No follow-up PR is needed. The reviewer finished reviewing the merged PR #39 (https://github.com/marbit-io/app-brain/pull/39, now `53d05b6` on `main`) and found no blocking issues.

- **ETag cache:** checked against the plan and the acceptance criteria. Entries are kept separately for each installation, the size is capped, only GETs use it, and a `304` reply returns the stored body.
- **PR discovery:** no longer runs on each read. It now runs in the background at most once a minute per task.
- **PR panel output:** unchanged for linked PRs. The 30-second polling stops once a task is done or canceled.

On CI, the `workflow/go-app` check and the other checks for the change passed. The one failure is `workflow/destroy`, a cleanup job that runs after the merge, not the build or tests. If something turns up later, it goes in a new PR, as you asked.

Moving MAR-73 to **in_review**.
