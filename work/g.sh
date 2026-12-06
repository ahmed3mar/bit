#!/bin/sh
# git in this run: the repo-local helper config is broken by the harness env, so
# drop GIT_ASKPASS (it carries another repo's token) and pass the helper inline.
exec env -u GIT_ASKPASS git -c 'credential.helper=!/home/runner/.local/bin/bit cloud repo credential' -c credential.useHttpPath=true "$@"
