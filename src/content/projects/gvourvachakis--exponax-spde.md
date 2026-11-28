---
repo: "GVourvachakis/exponax-spde"
name: "exponax-spde"
description: "Stochastic PDE solvers (SPDE) built on top of exponax: Exponential Euler-Maruyama stepper for the stochastic Allen-Cahn equation with additive/multiplicative Q-Wiener noise, tamed nonlinearities, ensemble utilities, Richardson extrapolation, and a Strang-split hybrid SSA scaffold."
readmeQualityOk: true
url: "https://github.com/GVourvachakis/exponax-spde"
language: "Python"
languages: ["Python"]
languagePcts: [90]
topics: ["chemical-engineering", "differentiable-physics", "equinox", "etdrk", "fft", "jax", "milstein", "mollifiers", "pde", "richardson-extrapolation"]
stars: 9
forks: 0
openIssues: 7
closedIssues: 12
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-02-23T21:48:01Z"
lastCommitAt: "2026-11-28T12:13:00Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 92
undervaluedScore: 54
maintainers: ["GVourvachakis"]
openGraphImageUrl: "https://opengraph.githubassets.com/ef90732bf8b75bc0617a251b861c826972d673ff8ae255bc1648067fda45f976/GVourvachakis/exponax-spde"
---

`exponax-spde` extends the [Exponax](https://github.com/Ceyron/exponax) library
with first-class support for stochastic partial differential equations (SPDEs).
It follows `exponax`'s design philosophy. Every stochastic stepper is a
differentiable [Equinox](https://github.com/patrick-kidger/equinox) Module,
JIT-compilable, vmappable, and GPU/TPU-ready, while adding the noise
infrastructure, ensemble utilities, and hybrid coupling tools that deterministic `exponax` does not need.

> **Note**: this package requires `exponax >= 0.2.0` as a dependency.
> It was developed following Felix Köhler's suggestion to build custom SPDE
> solvers *on top of* exponax rather than inside it.
> See the related [exponax PR #101](https://github.com/Ceyron/exponax/pull/101)
> for context.

---

## Installation

```bash
pip install "exponax-spde @ git+https://github.com/GVourvachakis/exponax-spde"
```

For development, use Poetry 2.4.2 with the committed dependency lock:

```bash
git clone https://github.com/GVourvachakis/exponax-spde.git
cd exponax-spde
poetry install -E dev -E test -E docs
```

Requires Python 3.10+, JAX 0.6.2+, and exponax >=0.2.0,<0.3.
