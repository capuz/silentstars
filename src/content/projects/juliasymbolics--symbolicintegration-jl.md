---
repo: "JuliaSymbolics/SymbolicIntegration.jl"
name: "SymbolicIntegration.jl"
description: "Julia implementations of symbolic integration algorithms: Risch method, rule based method"
readmeQualityOk: true
url: "https://github.com/JuliaSymbolics/SymbolicIntegration.jl"
homepage: "https://docs.sciml.ai/SymbolicIntegration/dev/"
language: "Julia"
languages: ["Julia"]
languagePcts: [100]
topics: ["analytical-solution", "integrals", "risch-algorithm", "rule-based", "symbolic", "symbolic-integration"]
stars: 53
forks: 9
openIssues: 38
closedIssues: 67
watchers: 1
contributors: 23
recentReleases: 0
createdAt: "2025-08-17T11:17:39Z"
lastCommitAt: "2026-12-22T20:14:34Z"
lastReleaseAt: "2026-03-01T15:16:12Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 87
undervaluedScore: 53
maintainers: ["ChrisRackauckas-Claude", "ChrisRackauckas", "s-celles"]
openGraphImageUrl: "https://opengraph.githubassets.com/46f1f66ae8695ecef4877bbd1e9c94ac6a7815bae0cfb92f8b1e0c4168ce0d85/JuliaSymbolics/SymbolicIntegration.jl"
discussionCount: 1
---

# SymbolicIntegration.jl

SymbolicIntegration.jl solves indefinite integrals (find primitives of functions) using one of the implemented algorithms: Risch method and Rule based method.

# Usage

```julia
julia> using SymbolicIntegration, Symbolics

julia> @variables x

julia> integrate(exp(2x) + 2x^2 + sin(x))
(1//2)*exp(2x) + (2//3)*(x^3) - cos(x)
```
The first argument is the expression to integrate, second argument is the integration variable. If that's not specified, it will be guessed from the expression. The +c is omitted :)

### Method Selection

You can explicitly choose a integration method like this:
```julia
risch = RischMethod(catch_errors=false)
integrate(f, x, risch)
```
or like this:
```julia
rbm = RuleBasedMethod(verbose=true, use_gamma=false)
integrate(f, x, rbm)
```

If no method is specified, first RuleBasedMethod will be tried, then RischMethod:
