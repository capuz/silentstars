---
repo: "leansolving/SqueezeBench"
name: "SqueezeBench"
description: "A benchmark for Lean-verified bounds on extremal combinatorics problems"
readmeQualityOk: true
url: "https://github.com/leansolving/SqueezeBench"
language: "Lean"
languages: ["Lean"]
languagePcts: [99]
topics: ["automated-theorem-proving", "benchmark", "combinatorics", "lean4"]
stars: 11
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-09-29T08:41:40Z"
lastCommitAt: "2026-12-15T15:07:45Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 72
undervaluedScore: 41
maintainers: ["PabMM", "gperdigao"]
openGraphImageUrl: "https://opengraph.githubassets.com/85c17814107525d28c7bf94567e7d42a646fa6b42cd1b543cc2c9a925bccec3a/leansolving/SqueezeBench"
---

# SqueezeBench

A benchmark of **Lean-verified bounds** on extremal combinatorics problems.

Each problem is a function `f : ℕ → ℕ` that cannot be (efficiently) computed in general: Ramsey numbers,
Schur numbers, cap sets, Golomb rulers. SqueezeBench keeps, for each one, the best proved
lower bound and the best proved upper bound, and squeezes `f` between them.

At every `n`, `lower record n ≤ f n ≤ upper record n`, proved in Lean. The picture is a
schematic, not data from one problem.

## How it works

A **record** is a Lean function `ℕ → ℕ` with a machine-checked proof that it bounds `f`.
To improve a record you submit a new function and three proofs:

| proof | says |
|---|---|
| `valid` | the new function still bounds `f` |
| `improves` | it is no worse than the current record at any `n` |
| `strict` | it is strictly better at some `n` |

So a record only ever improves, and every version of it is a theorem. An improvement can be a
single new value or a better formula for all `n`; both go through the same interface.
