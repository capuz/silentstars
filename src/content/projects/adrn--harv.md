---
repo: "adrn/harv"
name: "harv"
description: "Keplerian orbit modeling for binary stars, exoplanets, and compact objects with radial velocity and Gaia astrometry data. Built on JAX and Numpyro."
readmeQualityOk: true
url: "https://github.com/adrn/harv"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["astronomy", "data-analysis", "gaia", "posterior-sampling", "radial-velocities", "rejection-sampling"]
stars: 6
forks: 1
openIssues: 7
closedIssues: 2
watchers: 1
contributors: 4
recentReleases: 2
createdAt: "2025-11-14T14:43:37Z"
lastCommitAt: "2026-12-05T18:39:48Z"
lastReleaseAt: "2026-11-30T12:44:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 82
undervaluedScore: 72
maintainers: ["adrn", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/65b406b9d5468169136f9d394ff356cd8ece64afbca19edc666064662b0433b1/adrn/harv"
---

# harv

<img
    src="https://raw.githubusercontent.com/adrn/harv/refs/heads/main/docs/_static/logo-text-only.png"
    alt="harv logo"
    width="300"
>

**harv** is a Python package for inferring Keplerian orbital parameters of binary-star
and star–exoplanet systems from time series data. Built on
[JAX](https://github.com/google/jax), [NumPyro](https://github.com/pyro-ppl/numpyro),
and [unxt](https://github.com/GalacticDynamics/unxt) for units-aware computation.

It's pronounced _harvey_.

The methods are described in the harv paper
([arXiv:2611.35085](https://arxiv.org/abs/2611.35085)); please cite it if you use harv.

## Installation

Requires Python 3.12+. Install from GitHub:

```bash
pip install git+https://github.com/adrn/harv
```

Or, if using [uv](https://docs.astral.sh/uv/):

```bash
uv add git+https://github.com/adrn/harv
```

## Quickstart

Here are a few entry points to the documentation:

- [Documentation](https://harvey.readthedocs.io/en/latest)
- [Getting started with harv](https://harvey.readthedocs.io/en/latest/tutorials/getting-started.html)
- [Tutorials](https://harvey.readthedocs.io/en/latest/tutorials/index.html)
