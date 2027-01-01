---
repo: "CathedralOS/Omega"
name: "Omega"
description: "High-performance systems & proofs language with effects, GADTs, invariants, domains (refinement types with operator overloads), etc."
readmeQualityOk: true
url: "https://github.com/CathedralOS/Omega"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
stars: 18
forks: 0
openIssues: 9
closedIssues: 106
watchers: 0
contributors: 14
recentReleases: 6
createdAt: "2026-06-20T21:36:52Z"
lastCommitAt: "2027-01-01T11:40:10Z"
lastReleaseAt: "2026-12-25T00:46:27Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 52
maintainers: ["Smotto", "zcanann", "NH21B"]
openGraphImageUrl: "https://opengraph.githubassets.com/60b2b0b67d5b1fd8b7c1ac31bf5f6c34ecb3577cb1a6566aaeabd6468c038912/CathedralOS/Omega"
---

Omega is a systems language built around explicit state machines, mathematical proofs, and ownership of memory and resources. Its design aims to rule out classes of bugs while delivering C-level performance.

A proof covers the property a program declares and depends on its assumptions, including contracts with the operating system. In Omega, there is no general language-approved `unsafe` escape hatch. Even high performance low-level code works without this, using checked assembly instead.

Because Omega programs are state machines, your codebase becomes a queryable graph that answers hard questions quickly:
- Does a library API access the filesystem, including through its dependencies?
- Does a library API call crash? Does it provably terminate? Under what conditions?
- Can a library do anything fundamentally unsafe, like loading a dynamic library? In most cases, `reaches Unsafe` is considered malicious.
- Does a program perform well under load?

Omega is built for software where performance matters, security is crucial, and failure is costly. This ranges from user-facing apps, to aircraft systems, to OS kernels.
