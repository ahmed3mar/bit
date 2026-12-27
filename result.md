**Requested changes** on [PR #111](https://github.com/marbit-io/agent/pull/111) at `aa22e6c`. A real mention between two four-backtick spans disappears. A shorter run inside a four-backtick span can also expose a code mention, and double-backtick spans leak mentions across line breaks. I posted reproductions on the PR.

`go test ./cloud/cmd -run '^TestBareMentions$' -count=1` passed. The table covers all four requested categories, with regexes only. Probes preserved prose after a tilde fence and between double-backtick spans; multiline triple-backtick spans worked. The indented list paragraph miss is acceptable for a non-fatal hint because it looks like indented code without list context.

**Qlty is unrelated:** GitHub reports “Qlty did not run because you are out of minutes.”
