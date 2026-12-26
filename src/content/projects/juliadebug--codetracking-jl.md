---
repo: "JuliaDebug/CodeTracking.jl"
name: "CodeTracking.jl"
description: "It's editing-time, do you know where your methods are?"
readmeQualityOk: true
url: "https://github.com/JuliaDebug/CodeTracking.jl"
language: "Julia"
languages: ["Julia"]
languagePcts: [100]
stars: 150
forks: 12
openIssues: 3
closedIssues: 44
watchers: 3
contributors: 20
recentReleases: 0
createdAt: "2019-01-24T14:02:27Z"
lastCommitAt: "2026-12-26T12:03:54Z"
lastReleaseAt: "2019-03-24T09:58:10Z"
status: "thriving"
tags: ["needs_contributors", "legacy_hero"]
healthScore: 74
undervaluedScore: 26
maintainers: ["timholy", "jishnub", "pfitzseb"]
openGraphImageUrl: "https://opengraph.githubassets.com/6720528ee0c0348a1f5d90f746e6dc4942317af11e3081f8dca9510d48547f48/JuliaDebug/CodeTracking.jl"
---

# CodeTracking

CodeTracking can be thought of as an extension of Julia's
[InteractiveUtils library](https://docs.julialang.org/en/v1/stdlib/InteractiveUtils/).
It provides an interface for obtaining:

- the strings and expressions of method definitions
- the method signatures (and their corresponding method table) at a specific file & line number
- location information for "dynamic" code that might have moved since it was first loaded
- a list of files that comprise a particular package.

CodeTracking is a minimal package designed to work with
[Revise.jl](https://github.com/timholy/Revise.jl) (for versions v1.1.0 and higher).
CodeTracking is a very lightweight dependency.
