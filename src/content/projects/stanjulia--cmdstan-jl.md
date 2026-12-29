---
repo: "StanJulia/CmdStan.jl"
name: "CmdStan.jl"
description: "A new Julia package handling all of Stan's `cmdstan` methods (3rd generation, registered)"
readmeQualityOk: true
url: "https://github.com/StanJulia/CmdStan.jl"
language: "Julia"
languages: ["Julia"]
languagePcts: [100]
topics: ["julia", "stan", "mcmc"]
stars: 31
forks: 12
openIssues: 0
closedIssues: 76
watchers: 2
contributors: 10
recentReleases: 0
createdAt: "2018-05-08T18:10:54Z"
lastCommitAt: "2026-12-29T14:35:14Z"
lastReleaseAt: "2019-02-26T16:43:20Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 99
undervaluedScore: 63
maintainers: ["goedman", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/e4fdc87cb32ff79850c55ccbb5964a6ecdfdba8a0e412332652e210353650383/StanJulia/CmdStan.jl"
---

# CmdStan.jl

| **Project Status** | **Documentation** | **Build Status** |
|:---:|:---:|:---:|
|  | [][docs-stable-url] [][docs-dev-url] | [][CI-url] [][codecov-url] |

[project-status-img]: https://img.shields.io/badge/lifecycle-active-green.svg

[docs-stable-img]: https://img.shields.io/badge/docs-stable-blue.svg
[docs-stable-url]: https://stanjulia.github.io/CmdStan.jl/stable

[docs-dev-img]: https://img.shields.io/badge/docs-dev-blue.svg
[docs-dev-url]: https://stanjulia.github.io/CmdStan.jl/dev

[CI-build]: https://github.com/StanJulia/CmdStan.jl/actions/workflows/CI.yml/badge.svg?branch=main
[CI-url]: https://github.com/StanJulia/CmdStan.jl/actions/workflows/CI.yml

[codecov-img]: https://codecov.io/gh/StanJulia/CmdStan.jl/branch/main/graph/badge.svg
[codecov-url]: https://codecov.io/gh/StanJulia/CmdStan.jl

One package that runs every CmdStan method (`sample`, `optimize`,
`variational`, `pathfinder`, `laplace`, `generate_quantities`, `log_prob`,
`diagnose`) on one compiled model. It succeeds Stan.jl v10 and its packages
(StanSample, StanOptimize, StanVariational, StanPathfinder, StanDiagnose,
StanQuap), which stay available for existing code.
