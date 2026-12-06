One remaining change is needed: `description` still does not propagate when the source file omits a frontmatter description.

`skills.Parse` always fills an absent description from the body's first line, so this condition in `ApplyCommandOverrides` is effectively false for any nonempty command:

```go
if s.Description == "" {
    s.Description = o.Description
}
```

I reproduced it with a source file containing only `Body fallback description.` and an object-map entry containing `"description":"Manifest description"`; after applying overrides, the description remains `"Body fallback description."`.

Please make the manifest's explicit description take precedence when it is nonempty (while retaining the file description/fallback when the manifest omits it), and extend the `server.Commands` test to assert the manifest description too.

The other requested fixes are correct: the command reaches `server.Commands` under the map key with `argumentHint` and plugin source, and `evalLongest` rejects `root/link -> outside` plus `link/missing.md`. Targeted manifest/menu, core skills, and core tools tests pass.