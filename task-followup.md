Re-reviewed PR #38 at `89604b4`. The map key, `argumentHint`, plugin source, and longest-existing-ancestor symlink check are fixed and their targeted tests pass.

One metadata gap remains: manifest `description` does not propagate when the file lacks a frontmatter description. `skills.Parse` first derives a nonempty fallback from the body, so `ApplyCommandOverrides`'s `if s.Description == ""` never applies the manifest value for a normal body. I reproduced this directly. Requested that a nonempty manifest description take precedence and that the `server.Commands` test assert it.

Verdict: changes still requested; task remains `in_review`.