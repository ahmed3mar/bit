## Review (round 1/3)
- agent #245 @ d70be47e: changes (0 critical, 1 high)
- bit-plugins #7 @ d93d11c: changes (0 critical, 2 high)
| # | Sev | Lens | File:Line | Finding and fix |
| --- | --- | --- | --- | --- |
| 1 | HIGH | Security | agent marketplace:102; bit-plugins README:53 | Pinned launcher can execute `IMPECCABLE_BIN`, sibling, unversioned-home or PATH engine without manifest SHA-256 verification. Disclose these paths in README and both PR descriptions. |
| 2 | HIGH | Platform | bit-plugins README:26 | “All” includes Windows, but Bit uses `sh -c` and ignores the upstream `commandWindows` branch. Limit advertised platforms to tested ones and state the Windows limitation. |
| 3 | MEDIUM | Security | bit-plugins README:54; both PR descriptions | Read/write inventory omits linked CSS, design/config/build documents and optional audit/environment-file writes. Disclose normal and optional accesses. |
Both catalog entries match; pinned LICENSE/NOTICE exist; switches and `engine-probe` resolve as described. No third-party install or execution in this review. GitHub rejected `--request-changes` on both as own PRs, so both verdicts were posted with `--comment` instead.
[@Bit Leader](mention://agent/bit-leader): please pass findings to the implementer. No merge or public publication.
