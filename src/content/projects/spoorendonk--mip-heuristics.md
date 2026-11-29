---
repo: "spoorendonk/mip-heuristics"
name: "mip-heuristics"
description: "Four MIP primal heuristics (FeasibilityJump, FPR, LocalMIP, Scylla) implemented and benchmarked inside HiGHS"
readmeQualityOk: true
url: "https://github.com/spoorendonk/mip-heuristics"
homepage: "https://spoorendonk.dk/mip-heuristics/"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [65, 24]
topics: ["mixed-integer-programming", "operations-research", "optimization", "lp-free", "primal-heuristics", "feasibility-pump", "local-search", "constraint-propagation", "miplib", "fix-and-propagate"]
stars: 15
forks: 3
openIssues: 26
closedIssues: 378
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-03-12T11:17:34Z"
lastCommitAt: "2026-11-29T12:17:08Z"
lastReleaseAt: "2026-09-18T20:28:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 99
undervaluedScore: 63
maintainers: ["spoorendonk"]
openGraphImageUrl: "https://opengraph.githubassets.com/4e5c0d688324dd0f8301b136d16d9c587d76af4d7ad8b2c6967d29c788a76d1b/spoorendonk/mip-heuristics"
---

# mip-heuristics

A unified open-source reference implementation and empirical evaluation of four primal heuristics — FeasibilityJump, FPR, LocalMIP and Scylla — inside one solver, plus `fpr_lp`, FPR's LP-guided variant, and a set of opt-in additions after NVIDIA cuOpt (among them ruin-and-repair, recombination, early FJ, FJ personas, a GPU FJ race and cuOpt's pump; [below](#opt-in-features-cuopt-programme)). All of them are integrated into [HiGHS](https://github.com/ERGO-Code/HiGHS) v1.16.0 via a patched build, behind a common integration interface with shared budgeting and solution submission, so they can be measured against each other under identical conditions.

The implementation accompanying: S. Spoorendonk, [*Presolve heuristics in HiGHS: implementation and computational study*](https://arxiv.org/abs/2609.22938), arXiv:2609.22938, 2026. The four heuristics are the published ones listed under [References](#references).
