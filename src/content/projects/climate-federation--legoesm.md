---
repo: "climate-federation/legoESM"
name: "legoESM"
description: "A differentiable Earth System Model in JAX — atmosphere, ocean, land, sea ice, lakes, coupler, end-to-end gradients."
readmeQualityOk: true
url: "https://github.com/climate-federation/legoESM"
homepage: "https://github.com/climate-federation/legoESM/blob/main/docs/user-guide/getting_started.md"
language: "Python"
languages: ["Python"]
languagePcts: [93]
stars: 179
forks: 37
openIssues: 44
closedIssues: 458
watchers: 1
contributors: 45
recentReleases: 0
createdAt: "2026-02-28T17:57:45Z"
lastCommitAt: "2026-12-18T22:26:29Z"
lastReleaseAt: "2026-08-15T22:13:34Z"
status: "thriving"
tags: []
healthScore: 98
undervaluedScore: 39
maintainers: ["gentine"]
openGraphImageUrl: "https://opengraph.githubassets.com/752884371fddd3839b31660adc1eb3cf8c8bfee5cf0b44e903ea83ae937f68ff/climate-federation/legoESM"
discussionCount: 1
---

# legoESM 1.0

**A Differentiable Earth System Model in JAX**

legoESM is a fully differentiable Earth System Model spanning weather to
climate timescales. Built from scratch in JAX, it couples atmosphere, ocean,
land, sea ice, lakes and a tile-based surface coupler through one interface.
You can take `jax.grad` end to end through the coupled model, for variational
data assimilation, parameter estimation, sensitivity analysis and hybrid
AI–physics modelling. Dynamical cores, physics schemes, grids, vertical
coordinates and time integrators are swappable bricks, hence the "lego".

**Install** (Python ≥ 3.11): legoESM is not published on PyPI. Install it
from a clone of this repository with `uv`, as
[Getting started](#getting-started-about-one-hour) does, or with the pip-only
helper described under [Installing](#installing).

**New here? Follow [Getting started](#getting-started-about-one-hour) below.**
It takes you from `git clone` to your own 3-D atmosphere experiment, with the
results plotted, in well under an hour. The feature inventory and reference
material come after it.
