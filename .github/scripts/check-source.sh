#!/usr/bin/env bash
# check-source.sh SOURCE_DIR
# Checks the source a release is built from, before it is tagged: the template
# guard (cmd/bit/deps_test.go) and the size budget (internal/size). A commit
# without one of them skips it with a warning, so older tags still release.
# These logs are public and the source private: print each binary's size and
# nothing else of what go says.
set -euo pipefail

quiet="$(cd "$(dirname "$0")" && pwd)/quiet.sh"
cd "$1"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

fail() {
  echo "::error::$1" >&2
  exit 1
}

if [[ -f cmd/bit/deps_test.go ]]; then
  # -v and the PASS line: a renamed test must not pass by running nothing.
  if ! go test -count=1 -v -run '^TestNoTemplatePackages$' ./cmd/bit >"$tmp/log" 2>&1 ||
    ! grep -q '^--- PASS: TestNoTemplatePackages ' "$tmp/log"; then
    fail "the template guard failed: run 'go test ./cmd/bit' on this commit of the source"
  fi
  echo "template guard: passed"
else
  echo "::warning::no template guard at this commit: not checked"
fi

if [[ ! -d internal/size ]]; then
  echo "::warning::no size budget at this commit: not checked"
  exit 0
fi

# as `just size` builds them
build() {
  "$quiet" "$2 linux-x64" env CGO_ENABLED=0 GOOS=linux GOARCH=amd64 \
    go -C "$1" build -trimpath -ldflags="-s -w" -o "$tmp/$2" "$3"
  binaries+=("$2=$tmp/$2")
}
binaries=()
build . bit ./cmd/bit
# a worker that is part of bit has no program of its own
[[ ! -f plugins/worker/main.go ]] || build plugins/worker bit-worker .
build desktop bit-desktop .

status=0
go run ./internal/size "${binaries[@]}" >"$tmp/log" 2>&1 || status=$?
# the sizes only: the packages that grew are named after them
grep -E '^(bit(-worker|-desktop)?: [0-9]+ bytes|size: over budget)' "$tmp/log" || true
((status == 0)) || fail "the size check failed: run 'just size' on this commit of the source"
echo "size budget: passed"
