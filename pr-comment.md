Addressed both review findings:

1. **DB errors were swallowed.** Each `rekey*` table function now returns `([]rekeyFailure, error)`; `Handle` propagates any query/update error and returns non-zero, so a failure never looks like success.
2. **Read-then-update race.** Added `conditionalReseal`: the update is now `WHERE id = ? AND <column> = ?` the ciphertext rekey actually read; zero rows affected (a concurrent write happened in between) is treated as "skip this row, pick it up next run" instead of overwriting it.

Added regression tests for both (`TestRekeySecretsPropagatesDatabaseError`, `TestRekeySecretsSkipsConcurrentlyChangedRow`). `go build`, `go vet`, and `go test ./app/http/controllers/...` all pass.
