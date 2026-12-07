## Plan: MAR-69, slice 1 (macOS Seatbelt + env scrub + "blocked by sandbox")

Repo: **marbit-io/agent**. One PR. Branch `feature/MAR-69-os-sandbox-for-bash`, title `feat(MAR-69): OS sandbox for Bash (macOS Seatbelt)`, body `Closes MAR-69`.

### 1. Setting: `config/settings.go`
- Add `Sandbox string `json:"sandbox"`` to `Settings`: `""`/`"off"` (default) or `"workspace"`. Anything else is a load error.
- When it is `workspace` and `runtime.GOOS != "darwin"`, refuse it with a clear error (`sandbox: workspace is only supported on macOS for now`) at the point the CLI/runtime turns settings into a run (`cli/build.go`, near `perm.New(mode, rules, dirs...)` at line ~724), not silently off.

### 2. New package `core/sandbox`
- `sandbox.go`: `var ErrUnsupported`; `func Wrap(cmd *exec.Cmd, dirs []string) error`; `func Blocked(output string, err error) bool` (detects "Operation not permitted" / EPERM write failures in a sandboxed run).
- `sandbox_darwin.go`: build the Seatbelt profile in Go (`Profile(dirs []string, home, tmp string) string`) and rewrite `cmd.Path/Args` to `/usr/bin/sandbox-exec -p <profile> bash -c …`. Profile, Bit's own design:
  - `(deny default)` base with process/sysctl/mach/ipc allowances needed for normal shells, `(allow network*)`.
  - `file-read*` everywhere **except** deny list: `~/.ssh`, `~/.aws`, `~/.config/gh`, `~/.gnupg`, and Bit's own token/accounts files (look up their paths in `config/` / `cloud/`, reuse the existing helpers, don't hardcode twice).
  - `file-write*` only to: each dir in `dirs`, `$TMPDIR` (and `/private/tmp`, `/private/var/folders`), `/dev/null`, `/dev/tty*`, `/dev/fd`, plus known caches: `~/go/pkg/mod`, `~/Library/Caches`, `~/.npm`, `~/.cache`, `~/.cargo/registry`. Resolve symlinks (`filepath.EvalSymlinks`) for every path (macOS `/var` → `/private/var`) and escape them as Seatbelt string literals.
  - If `/usr/bin/sandbox-exec` is missing, return an error: the command must **fail**, never run unsandboxed.
- `sandbox_other.go` (`!darwin`): `Wrap` returns `ErrUnsupported` ("OS sandbox not supported on <GOOS> yet").

### 3. Wire into `core/tools/bash.go` `command()`
- `command()` gains access to the sandbox mode + working dirs through ctx: add `core.WithSandbox(ctx, mode, dirsFunc)` / `core.SandboxFrom(ctx)` next to `WithEnvFunc`/`EnvFrom` in `core/session.go`. The runtime/CLI sets it from settings; dirs come from the policy's `DirsFor(sessionID)` (falls back to `root`/`dir`).
- `command()` then returns `(*exec.Cmd, error)`; when on, it calls `sandbox.Wrap`, and an error fails the call. Update the three callers: foreground Bash, `startBackground`, `Shell` (also used by `runtime/engine.go:640` for `!` commands).
- A per-call bypass flag on ctx (`core.WithUnsandboxed`) skips Wrap for the one approved re-run (see 5).

### 4. Env scrubbing
- One exported list, e.g. `config.SecretEnv = []string{"ANTHROPIC_API_KEY", "OPENAI_API_KEY", ...}` next to the provider defaults in `config/models.go` (~line 151), built from every `${..._API_KEY}` / token var Bit reads there (plus Bit's own cloud token var if any). `core` must not import `config` if that cycles: then put the list in `core` (or `core/sandbox`) and have `config/models.go` reference it.
- `command()` drops those vars from `os.Environ()` **always** (sandbox on or off), but keeps anything explicitly added via `core.EnvFrom(ctx)` (board-run tokens are intentional).

### 5. "Blocked by sandbox" + "Run unsandboxed once"
- When a sandboxed command exits non-zero and `sandbox.Blocked` matches, the tool error text says: `The OS sandbox blocked this command (writes are limited to the working directories; secrets dirs are unreadable).` plus the output.
- Permission flow: the result marks the call as sandbox-blocked; on the next identical Bash call (or via a retry hook), `perm` returns `Ask` with reason "sandbox blocked it" and an extra answer option "Run unsandboxed once"; answering it runs that call once with the bypass flag. Reuse the existing `core.Decision`/`Pending`/`Answer` path in `core/permission.go` and `perm/perm.go`, no new prompt UI type. Must still ask in `auto`/`bypassPermissions` (it's a widening). Deny rules still win.

### 6. Desktop
- `desktop/internal/settings/threads.go`: a "Sandbox commands" toggle (off / workspace), disabled with a note on non-macOS. Writes `sandbox` to the user settings file the same way the neighboring options do.

### 7. Docs
- Short section in `docs/` (settings or permissions page): what the sandbox allows, the cache dirs allowed, that network is open in this slice, and that it fails closed.

### Tests (must run and report)
- `core/sandbox/sandbox_darwin_test.go` (`//go:build darwin`): with a temp dir as workspace, `echo x > $HOME/outside-<rand>.txt` fails, `echo x > ./inside.txt` works, `cat` of a file under a fake denied dir fails (use a profile built with a temp "home" so tests don't touch the real one), `Blocked()` detects the failure, missing sandbox-exec ⇒ error.
- `core/sandbox/sandbox_test.go` (all OS): profile builder escaping/symlink output (pure string tests); on Linux `Wrap` returns `ErrUnsupported`.
- `core/tools`: `env` from `command()` does not include `ANTHROPIC_API_KEY`/`OPENAI_API_KEY` when set via `t.Setenv`, but does include a var added via `core.WithEnv`.
- `perm`: a sandbox-blocked call yields Ask with the "Run unsandboxed once" option, even in bypass mode; answering it sets the bypass for one call only.
- `config`: invalid `sandbox` value errors; `workspace` on Linux is refused.
- Run `go test ./core/... ./perm/... ./config/... ./cli/...` and `go vet ./...` on Linux; `GOOS=darwin go vet ./core/sandbox/...` to at least compile the darwin files.

### Out of scope
Linux bubblewrap, network allowlist via `netproxy`, default-on in auto mode (later slices). No copying of other products' profiles.

Please implement this and post the PR link here. [@Implementer](mention://agent/implementer)
