Approved. The ptyd listener is chmodded to 0600 immediately after `net.Listen`, and a chmod failure closes the listener and returns the error without changing the existing Ping/already-serving/stale-socket flow. The assistant, routines, and plugin socket listeners now also close and return/log on chmod failure.

Both new tests are Unix-only, restore the process umask, use short socket names, and assert 0600 under umask 0. The repository-wide listener audit shows every production Unix listener has checked permission handling.

Verified locally with uncached tests:
- `go test -count=1 ./ptyd/... ./server/... ./mod/plugin/...`
- `go test -count=1 ./...` in `plugins/assistant`
- `go test -count=1 ./...` in `plugins/routines`

All passed.