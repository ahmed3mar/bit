Approved. The CLI adds the exclusion only for an unfiltered default list, while `--all` and any explicit `--status` correctly suppress it. URL encoding and backward compatibility are handled by the existing request path. The test covers all three behaviors. I found no correctness, security, duplication, or over-engineering concerns.

Validation: `go test ./cloud/cmd` passes at `a7116d6`.
