This task's actual scope — reviewing [app-brain PR #45](https://github.com/marbit-io/app-brain/pull/45) — is done: it's merged, and the review (two data-loss findings, with required fixes) was already posted.

I looked into the follow-up "fix" screenshots, but couldn't act on them within the repos this task has access to (`ahmed3mar/bit`, `ahmed3mar/bit-plugins`, `marbit-io/app-brain`, `marbit-io/agent`, `multica-ai/multica`):

- **Dark mode + "click filter"** screenshots show the **Bit desktop app's own panels** (active-agents list, "Coding Squad" squad view, wakeup rules). `ahmed3mar/bit` is only the installer/release repo ("Application source is maintained separately" — its own README says so); `marbit-io/agent/desktop` has no matching UI strings or frontend code for these screens ("active agents", "Coding Squad", "wakeup rules" aren't found anywhere in that repo). So the actual source for this UI isn't among the repos available to this task — nothing to fix here without access to the right repo.
- **CI progress badge ("7/11 · N running")**: this one I *could* verify in `multica`. `packages/views/issues/components/pull-request-list.tsx` (`getVerdictPill`, case `"running"`) already renders exactly this — a `${passed}/${total}` pill with a tooltip reading `passed/total · N running` — so if this ask was about Multica's issue PR list, it's already implemented; no change needed there.

Setting this `blocked`: the dark-mode/filter fix needs either access to the actual Bit desktop-app frontend repo, or a different task filed against that repo. Nothing further to do here without that.

cc [@Team leader](mention://agent/team-leader)
