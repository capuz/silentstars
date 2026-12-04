---
repo: "JuliaQUBO/QUBO.jl"
name: "QUBO.jl"
description: "A Julia Ecosystem for Quadratic Unconstrained Binary Optimization"
readmeQualityOk: true
url: "https://github.com/JuliaQUBO/QUBO.jl"
homepage: "https://juliaqubo.github.io/QUBO.jl/"
language: "Julia"
languages: ["Julia"]
languagePcts: [93]
topics: ["julia", "jump", "optimization", "qubo", "quantum-computing"]
stars: 47
forks: 3
openIssues: 1
closedIssues: 36
watchers: 2
contributors: 5
recentReleases: 0
createdAt: "2023-03-14T19:17:10Z"
lastCommitAt: "2026-12-04T19:52:51Z"
lastReleaseAt: "2026-06-08T09:14:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 57
maintainers: ["bernalde", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/036c2266d22612ed1f2146d920069cebe354cad167f2730a3d19331ef86be0cb/JuliaQUBO/QUBO.jl"
---

# QUBO.jl

*A Julia ecosystem for Quadratic Unconstrained Binary Optimization*

[QUBO.jl](https://github.com/JuliaQUBO/QUBO.jl) is an all-in-one package for working with QUBO models in [JuMP](https://github.com/jump-dev/JuMP.jl) and interfacing with their solvers.
This project aggregates and extends functionality from its complementary packages [ToQUBO.jl](https://github.com/JuliaQUBO/ToQUBO.jl), [QUBODrivers.jl](https://github.com/JuliaQUBO/QUBODrivers.jl) and [QUBOTools.jl](https://github.com/JuliaQUBO/QUBOTools.jl).

The ecosystem also includes standalone
[QUBODecomposition.jl](https://github.com/JuliaQUBO/QUBODecomposition.jl) for
capacity-limited composite solving and
[QUBOPreprocessing.jl](https://github.com/JuliaQUBO/QUBOPreprocessing.jl) for certified
strict-dominance reductions and reusable assumption/rollback workspaces. Install
them separately; `using QUBO` does not re-export these packages. See the
[preprocessing manual](https://juliaqubo.github.io/QUBOPreprocessing.jl/stable/) for
installation, original-state reconstruction, scope guarantees and measured costs.
