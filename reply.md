Review (MAR-94) requested changes on two data-loss risks in `secrets:rekey`: DB errors were swallowed (command could report success despite a failed query/update), and the read-then-update could overwrite a concurrent write with stale plaintext.

Fixed both and pushed (https://github.com/marbit-io/app-brain/pull/45, commit `006f267`):
- Table errors now propagate through `Handle` → non-zero exit on any DB failure.
- Updates are now conditional on the ciphertext column still matching what was read (`conditionalReseal`); a concurrently-changed row is skipped, not overwritten, and picked up on the next run if still needed.
- Added `TestRekeySecretsPropagatesDatabaseError` and `TestRekeySecretsSkipsConcurrentlyChangedRow`.

`go build`, `go vet`, `go test ./...` pass (same pre-existing unrelated `TestCloudPullRequests` failure as before, confirmed on a clean `main` clone).

Posted the change summary on the PR and sent MAR-94 back for a fresh review. Waiting on it.
