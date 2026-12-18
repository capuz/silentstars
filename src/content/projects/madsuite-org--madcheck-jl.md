---
repo: "madsuite-org/MadCheck.jl"
name: "MadCheck.jl"
description: "Automatic diagnosis tool for nonlinear programming"
readmeQualityOk: true
url: "https://github.com/madsuite-org/MadCheck.jl"
language: "Julia"
languages: ["Julia"]
languagePcts: [100]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 7
recentReleases: 0
createdAt: "2026-08-21T13:12:54Z"
lastCommitAt: "2026-12-18T09:56:50Z"
status: "thriving"
tags: []
healthScore: 72
undervaluedScore: 10
maintainers: ["GhislainDv", "frapac"]
openGraphImageUrl: "https://opengraph.githubassets.com/06c58694f71f203f5ea4b78ef26d64f7c99e92d5df611ea0d327d99f9c58dd9d/madsuite-org/MadCheck.jl"
---

# MadCheck.jl

Diagnostic tool for nonlinear programming, built on [MadCore](https://github.com/MadNLP/MadNLP.jl).

Given a nonlinear program, implemented as an
[`AbstractNLPModel`](https://github.com/JuliaSmoothOptimizers/NLPModels.jl), and an (approximate) primal-dual
solution `(x, y, zl, zu)`, MadCheck checks whether the point is a strict local minimizer, and explains why when it is not.
