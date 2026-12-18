---
repo: "sintefore/SparseVariables.jl"
name: "SparseVariables.jl"
description: "Efficient sparse modelling with JuMP"
readmeQualityOk: true
url: "https://github.com/sintefore/SparseVariables.jl"
language: "Julia"
languages: ["Julia"]
languagePcts: [100]
stars: 16
forks: 1
openIssues: 6
closedIssues: 13
watchers: 2
contributors: 5
recentReleases: 0
createdAt: "2022-03-21T19:22:58Z"
lastCommitAt: "2026-12-18T15:04:58Z"
lastReleaseAt: "2025-05-16T11:42:40Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 67
undervaluedScore: 32
maintainers: ["hellemo", "trulsf"]
openGraphImageUrl: "https://opengraph.githubassets.com/5aeaf6ae4216b31a880e9078dc75f890d650722d930633bfc0c023cf1d609670/sintefore/SparseVariables.jl"
---

# SparseVariables.jl

Add container type(s) for improved performance and easier handling of sparse data 
and sparse arrays of optimizaton variables in [JuMP](https://jump.dev/JuMP.jl/stable/). 

Watch the JuliaCon/JuMP-dev 2022 lightning talk and check out the [notebook with examples and benchmarks](https://github.com/sintefore/SparseVariables.jl/blob/HEAD/docs/notebook_juliacon2022.jl) (Note that the syntax
has been updated since the presentation): 

2022-09: Updated benchmarks of time spent on model construction with different number of variables (see [benchmark notebook for details](https://github.com/sintefore/SparseVariables.jl/blob/HEAD/benchmark/benchmarks.jl)) with additional types `IndexedVarArray` (model_sparse) and `SparseAxisArray` (model_sparse_aa) on current julia master:

Benchmarks with time spent on model construction with different level of sparsity:
