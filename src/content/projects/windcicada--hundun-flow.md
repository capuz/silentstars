---
repo: "windcicada/Hundun-Flow"
name: "Hundun-Flow"
description: "Opensource Turbulent Combustion Simulation Software (C++17/MPI-3)"
readmeQualityOk: true
url: "https://github.com/windcicada/Hundun-Flow"
language: "C++"
languages: ["C++"]
languagePcts: [92]
stars: 163
forks: 6
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 1
recentReleases: 0
createdAt: "2026-07-17T03:12:55Z"
lastCommitAt: "2026-12-28T22:29:02Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 25
maintainers: ["windcicada"]
openGraphImageUrl: "https://opengraph.githubassets.com/284b09244c258f89d0bb46c496684980f3459d4ef57f35797f9e0857ffb1b371/windcicada/Hundun-Flow"
discussionCount: 1
---

# Hundun-Flow

[中文说明](https://github.com/windcicada/Hundun-Flow/blob/HEAD/README.zh-CN.md) · [Run a flame](https://github.com/windcicada/Hundun-Flow/blob/HEAD/examples/README.md) · [Source map](https://github.com/windcicada/Hundun-Flow/blob/HEAD/docs/files.md) · [License](https://github.com/windcicada/Hundun-Flow/blob/HEAD/LICENSE)

Hundun-Flow is an MPI finite-volume solver for turbulent reacting flows. It supports structured partitions, immersed boundaries, transported stochastic fields, mixing, chemistry and an optional pressure-based subsonic formulation. The bundled LES cases start at time zero. Choose a [jet, bluff-body or gas turbine flame](https://github.com/windcicada/Hundun-Flow/blob/HEAD/examples/README.md) and create its inputs locally.

The [all-speed gas equations](https://github.com/windcicada/Hundun-Flow/blob/HEAD/docs/schemes.md#gas-run) advance a single conservative state through subsonic and supersonic regions. Set `"solver":"all_speed"` in `supersonic.json` for this path. A time-dependent back pressure can drive a nozzle through choking and back in a single run. The pressure-based LES inputs retain their original solver and restart formats.
