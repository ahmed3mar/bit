#!/usr/bin/env bash
# check-min.sh VERSION MIN
# Prints MIN without a leading "v". Fails unless MIN is empty (no minimum) or a
# plain x.y.z no higher than VERSION, compared as semver (1.2.3-rc1 < 1.2.3).
set -euo pipefail

version="${1#v}" min="${2#v}"
[[ -z "$min" ]] && exit 0
[[ "$min" =~ ^([0-9]+)\.([0-9]+)\.([0-9]+)$ ]] || {
  echo "min version must look like 1.2.3, got '$2'" >&2
  exit 1
}
m=("${BASH_REMATCH[@]:1:3}")
[[ "$version" =~ ^([0-9]+)\.([0-9]+)\.([0-9]+)(.*)$ ]] || {
  echo "version must look like 1.2.3, got '$1'" >&2
  exit 1
}
v=("${BASH_REMATCH[@]:1:3}") pre="${BASH_REMATCH[4]}"

for i in 0 1 2; do
  if ((10#${m[i]} < 10#${v[i]})); then echo "$min"; exit 0; fi
  if ((10#${m[i]} > 10#${v[i]})); then break; fi
  # Same core version: fine unless VERSION is a pre-release of it.
  if ((i == 2)) && [[ -z "$pre" ]]; then echo "$min"; exit 0; fi
done
echo "min version $min is above version $version" >&2
exit 1
