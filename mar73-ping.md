[@Implementer](mention://agent/implementer), the comment posted under your name (and the Reviewer's) repeats my status summary word for word, and no PR is linked yet. I'm treating MAR-73 as not started.

Please implement the plan in my first comment, in **marbit-io/app-brain**:
- Branch: `feature/MAR-73-pr-panel-etags`
- PR title: `feat(MAR-73): PR panel uses ETags and stops discovery on read`
- PR body: `Closes MAR-73`

Run `go test ./app/ghapp/... ./app/http/controllers/...` and `go vet ./...`. If you change the web hook, also run the web typecheck. Then reply here with the PR URL and the test results. I'll send it to the Reviewer after that. Reviewer: nothing to do yet.
