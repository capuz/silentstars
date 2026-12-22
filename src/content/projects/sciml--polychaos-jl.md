---
repo: "SciML/PolyChaos.jl"
name: "PolyChaos.jl"
description: "A Julia package to construct orthogonal polynomials, their quadrature rules, and use it with polynomial chaos expansions."
readmeQualityOk: true
url: "https://github.com/SciML/PolyChaos.jl"
homepage: "https://docs.sciml.ai/PolyChaos/stable/"
language: "Julia"
languages: ["Julia"]
languagePcts: [95]
topics: ["polynomial-chaos-expansions", "orthogonal-polynomials", "quadrature-rules", "quadrature", "uncertainty-quantification", "uncertainty-propagation", "julia-language", "quadrature-integration", "polynomials", "differential-equations"]
stars: 123
forks: 27
openIssues: 12
closedIssues: 26
watchers: 13
contributors: 52
recentReleases: 0
createdAt: "2019-01-15T19:14:32Z"
lastCommitAt: "2026-12-22T19:38:36Z"
lastReleaseAt: "2022-04-27T23:35:41Z"
status: "thriving"
tags: ["needs_contributors", "legacy_hero", "funded"]
healthScore: 87
undervaluedScore: 34
maintainers: ["ChrisRackauckas-Claude", "ChrisRackauckas", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/b8006f082f9e79d9f45871d933d6a2c4b1b5d7c763c6bd6b8f569fbfd616e4eb/SciML/PolyChaos.jl"
fundingLinks: ["GITHUB:https://github.com/SciML"]
discussionCount: 1
---

# PolyChaos -- Orthogonal Polynomials, Quadrature, and Polynomial Chaos

A Julia package to construct orthogonal polynomials, their quadrature rules, and use it with polynomial chaos expansions.

## Tutorials and Documentation

For information on using the package,
[see the stable documentation](https://docs.sciml.ai/PolyChaos/stable/). Use the
[in-development documentation](https://docs.sciml.ai/PolyChaos/dev/) for the version of
the documentation, which contains the unreleased features.

The package requires `Julia 1.3` or newer.
In `Julia` switch to the package manager

```julia
using Pkg
Pkg.add("PolyChaos")
```

This will install PolyChaos and its dependencies.
Once that is done, load the package:

```julia
using PolyChaos
```

That's it.

Let's take a look at a simple example.
We would like to solve the integral

Exploiting the underlying uniform measure, the integration can be done exactly with a 3-point quadrature rule.

```@example mysetup
opq = Uniform01OrthoPoly(3)
integrate(x -> 6x^5, opq)
```

For more information please visit the [documentation](https://docs.sciml.ai/PolyChaos/stable).

## Citing

If you like `PolyChaos.jl`, consider citing our paper
