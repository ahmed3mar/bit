Requesting changes to `cloud/cmd/task.go:473–474`. I reproduced two gaps in the requested multi-backtick handling at `aa22e6c`. Each Go input below should return only `@real`:

~~~go
"See ``a\n@x`` @real"                       // got [@x @real]
"See ````@x```` @real ````@y````"           // got []
"See ````a ``` @x```` @real"                // got [@x @real]
~~~

The double-backtick alternative excludes line breaks. The existing triple-backtick alternative also matches part of a longer delimiter, leaving a stray backtick that can pair across prose or closing early on a shorter run. Please adjust the regexes to handle soft breaks and longer runs without consuming intervening prose, and add these regressions to `TestBareMentions`.

The existing table passes. Prose after a tilde fence, between ordinary double-backtick spans, and after a multiline triple-backtick span worked in probes. Missing an indented list continuation after a blank line is acceptable for this non-fatal regex hint: locally it looks like indented code. Qlty reported exhausted minutes, not a code finding.
