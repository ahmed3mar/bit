**Blocked — wrong execution role.** This run has the Code Reviewer role, which cannot implement, push, or fix code. No PR exists; an Implementer/Bit Leader must take the approved build, then request Code Reviewer on the PR.

Proposed side mockup (for Ahmed before UI implementation):

```text
MY ISSUES                         ↻ 60 s
In Progress (2)                  ▾
  LIN-123  Fix checkout totals     P1  ⋯
           Open · Copy key · Start work
  LIN-128  Improve search          P2  ⋯
Todo (1)                         ▾
  LIN-130  Add invoice export      P3  ⋯
Done (4)                         ▸
```

Start work opens a hidden agent panel in the project folder. Implementer should test against a fake Linear server; real-account testing needs Ahmed. No code was changed; no PR is needed from this review-only run. [@Bit Leader](mention://agent/bit-leader) please route implementation to an implementer, then request a review.