---
repo: "brenhinkeller/StaticRuntime.jl"
name: "StaticRuntime.jl"
description: "Attempting to compile the most Julia code possible into a single binary, without requiring libjulia, via StaticCompiler.jl"
readmeQualityOk: true
url: "https://github.com/brenhinkeller/StaticRuntime.jl"
language: "Julia"
languages: ["Julia"]
languagePcts: [97]
stars: 7
forks: 1
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-07T03:01:11Z"
lastCommitAt: "2026-12-05T19:40:02Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 55
maintainers: ["brenhinkeller", "GunnarFarneback"]
openGraphImageUrl: "https://opengraph.githubassets.com/89533ccb45f531cee4796506d72e9fef8f2b05c76a49751e39bbfab5df80bc94/brenhinkeller/StaticRuntime.jl"
---

# StaticRuntime

This experimental package attempts to allow the compilation of as much generic Julia code as possible into a single binary, without requiring `libjulia`, using [StaticCompiler.jl](https://github.com/tshort/StaticCompiler.jl) (and in turn [GPUCompiler.jl](https://github.com/JuliaGPU/GPUCompiler.jl)), and to a lesser extent [StaticTools.jl](https://github.com/brenhinkeller/StaticTools.jl). 

The approach involves (1) liberal use of `@device_override` to avoid un-StaticCompiler-able code (as in StaticCompiler.jl, but defined again here so as to not pollute the default StaticCompiler method table), (2) custom compiler passes, GPUCompiler params and LLVM IR transformations, to improve inference and avoid some edge cases that cannot be overridden, and (3) a minimal runtime, including a small optional garbage collector (written in pure Julia), linkers, IO handling, and anything else we need to compile into the binary.

The code and documentation in this package is (unlike StaticCompiler and StaticTools) almost entirely LLM-generated, 
specifically via Claude code, primarily running Sonnet 5.5. I'm not yet sure how far we'll be able to get, but it's worth a try.
