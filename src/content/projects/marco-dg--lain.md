---
repo: "Marco-DG/lain"
name: "lain"
description: "Systems Programming Language"
readmeQualityOk: true
url: "https://github.com/Marco-DG/lain"
homepage: "https://lain-blush.vercel.app"
language: "C"
languages: ["C"]
languagePcts: [75]
stars: 13
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2025-12-13T16:39:29Z"
lastCommitAt: "2026-12-22T12:48:24Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 89
undervaluedScore: 63
maintainers: ["Marco-DG"]
openGraphImageUrl: "https://opengraph.githubassets.com/20386c555f1bd76626bdb7e959ade58537cdac5f4c4300f019e7de14889a55f4/Marco-DG/lain"
---

Lain is a systems language in which memory safety, resource safety, integer safety and
termination are **proven at compile time** and therefore **not checked at runtime**. A program
that could read out of bounds, overflow, divide by zero, use a moved value or leak a resource
does not compile.

Rejecting programs is only half of it. Every proof is also a fact the backend can use: exclusive
access becomes `restrict`, an empty effect set becomes `const`, a declared length becomes
`access`. And a check shown to be unnecessary is simply never emitted, including checks no
optimiser could have removed on its own.

```
 your.ln ──▶ front end ──▶ Lain-IR ──▶ analyses ──▶ backend ──▶ executable
                          typed SSA    ownership     C
                           and CFG     borrows
                                       bounds
                                       overflow
                                       termination
                                       effects
```

Every analysis runs on the IR. None of them looks at the source text or at the output target,
so the same proofs hold whichever backend emits the code.
