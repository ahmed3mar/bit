The macOS sandbox for Bash is approved and ready for you to review: [PR #43](https://github.com/marbit-io/agent/pull/43). It hasn't been tested on a Mac yet, so please run the macOS tests before merging: `go test ./core/sandbox/` on a Mac.

**What it does**
- A new setting, `sandbox: off|workspace`, off by default. Turning it on anywhere but macOS is refused with an error, and the desktop's Threads settings has a "Sandbox Commands" toggle.
- With it on, Bash commands, background commands and your `!` commands all run inside the macOS sandbox, in the desktop, server threads and one-shot `bit -p` runs.
- **Reads:** the sandbox blocks reads of `~/.ssh`, `~/.aws`, `~/.config/gh`, `~/.gnupg` and Bit's own credential files (`~/.bit/settings.json`, `~/.bit/oauth/`, the token file, `worker.json`, `device-id`).
- **Writes:** commands can only write to the working directories, the temp folder and the common build caches.
- **Network** stays open in this slice.
- **Fails closed:** if the sandbox can't start, the command fails instead of running unsandboxed.
- **API keys:** provider keys like `ANTHROPIC_API_KEY` and `OPENAI_API_KEY` are now always removed from the environment Bash commands see, whether the sandbox is on or off.
- **Blocked commands:** when the sandbox blocks a command, the result says so. Running the same command again asks you, in every mode, with a "Run unsandboxed once" choice that covers a single run, and deny rules still win.
- **Docs:** the new section is in `docs/permissions.md`.

**Tests**
- The reviewer's run passed: `go test -race ./cli ./core/sandbox ./core/tools ./perm ./config` plus `GOOS=darwin go vet ./core/sandbox ./cli`.
- One test in `core/provider/sse` fails, and some `desktop/internal/chat` tests fail. Those `desktop/internal/chat` failures happen on `main` too, and the `sse` test has nothing to do with this change.
- The macOS-only tests compile but haven't run, since nobody has a Mac here.

**Worth knowing:** a project's own `.bit/settings.local.json` sits inside the working directory, so sandboxed commands can still read it. The docs say so.

Linux support, a network allowlist and turning the sandbox on by default in auto mode are later slices. No tasks are filed for them yet.
