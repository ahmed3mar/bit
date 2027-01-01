#!/usr/bin/env bash
# quiet.sh STEP COMMAND...
# Runs a command that reads the private source. These logs are public, so it
# prints only STEP and how it ended, and exits as the command did.
set -euo pipefail

step="$1"
shift
log="$(mktemp)"
trap 'rm -f "$log"' EXIT

status=0
"$@" >"$log" 2>&1 || status=$?
if ((status != 0)); then
  echo "::error::$step failed (exit $status): run it on this commit of the source to see why" >&2
  exit "$status"
fi
echo "$step: ok"
