---
repo: "NOAA-GFDL/NDSL"
name: "NDSL"
description: "NOAA NASA Domain Specific Language middleware layer"
readmeQualityOk: true
url: "https://github.com/NOAA-GFDL/NDSL"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 11
forks: 15
openIssues: 50
closedIssues: 30
watchers: 6
contributors: 23
recentReleases: 0
createdAt: "2024-01-25T18:32:33Z"
lastCommitAt: "2026-12-17T09:41:32Z"
lastReleaseAt: "2026-01-20T16:51:00Z"
status: "thriving"
tags: ["needs_contributors", "fork_magnet"]
healthScore: 85
undervaluedScore: 72
maintainers: ["romanc", "FlorianDeconinck", "twicki"]
openGraphImageUrl: "https://opengraph.githubassets.com/2a730e8dc6c75f53a9b076ca33403a64fde4439076eff2150977344b3d802d97/NOAA-GFDL/NDSL"
discussionCount: 3
---

# NOAA/NASA Domain Specific Language

NDSL is a modern domain-specific language (DSL) for portable, high-performance atmospheric modeling. It let's you build portable atmospheric modeling workflows across CPUs, GPUs, and emerging computing architectures from a single codebase. NDSL is developed jointly by NOAA and NASA.

## Quickstart

As a user, with `uv` as project and dependency manager, it's quick to get up and running.

```shell
# Setup a project
uv init --python=3.12 example/
cd example/
uv add git+https://github.com/noaa-gfdl/ndsl.git --tag 2026.12.00 --extra openmpi
# Note: drop `--extra openmpi` if you want to use your system's MPI

# Generate & run NDSL code
uv run ndsl-gencode --exec --output ndsl_example.py
uv run ndsl_example.py
```

Check [our documentation](https://noaa-gfdl.github.io/NDSL/) for a more detailed setup guide.

## Batteries-included for FV-based models

Historically, NDSL was developed to port the FV3 dynamical core on the cubed-sphere. Therefore, the middleware ships with ready-to-execute specialization for models based on cubed-sphere grids and FV-based models in particular.
