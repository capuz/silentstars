---
repo: "tiobe/JuliaCheck.jl"
name: "JuliaCheck.jl"
description: "Code checker for Julia language"
readmeQualityOk: true
url: "https://github.com/tiobe/JuliaCheck.jl"
language: "Julia"
languages: ["Julia"]
languagePcts: [100]
topics: ["julialang", "static-analysis"]
stars: 16
forks: 1
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2025-04-22T14:49:28Z"
lastCommitAt: "2026-12-18T09:56:44Z"
lastReleaseAt: "2025-07-09T13:42:05Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 86
undervaluedScore: 60
maintainers: ["simoes-tiobe", "reniers-tiobe", "brouwers-tiobe"]
openGraphImageUrl: "https://opengraph.githubassets.com/400a84bf6ee43a517f49f5b2602e6dfdbe33921ea89e9ca32fc64daa3ad979aa/tiobe/JuliaCheck.jl"
---

# JuliaCheck

JuliaCheck is a code checker for the Julia language. It checks input files against a dynamic set of rules (loaded from folder `checks`), parsing those files with [JuliaSyntax](https://github.com/JuliaLang/JuliaSyntax.jl).

## Installation
```
using Pkg
Pkg.add("JuliaCheck")
```

Alternatively, install directly from the source repository:
```
using Pkg
Pkg.add(url="https://github.com/tiobe/JuliaCheck.jl")
```

## Usage

JuliaCheck supports the following arguments:
