The CLI portion matches the approved Phase 1 interface: squad assignment sends `squad_key`, `squads [get <key>]` uses the new agent endpoints, task creation already passes `squad:<key>` through, and tests cover the new request methods/paths/bodies.

Local verification passed from `cloud/`: `go test ./...` and `go vet ./...`.

Approved independently of the app-brain changes; the CLI feature should merge only with its server counterpart.