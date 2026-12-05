---
repo: "Engineer1080/Dedekind"
name: "Dedekind"
description: "Dedekind is a high-performance, differentiable programming language for scientific computing and machine learning. It features compile-time physical units, automatic differentiation, built-in solvers, and GPU/TPU acceleration."
readmeQualityOk: true
url: "https://github.com/Engineer1080/Dedekind"
language: "Python"
languages: ["Python"]
languagePcts: [88]
topics: ["bayesian-inference", "compiler", "differentiable-programming", "mcmc", "ode-solver", "pde-solver", "physical-units", "probabilistic-programming", "scientific-computing", "pinn"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-01-29T06:19:22Z"
lastCommitAt: "2026-12-05T12:27:24Z"
lastReleaseAt: "2026-12-05T08:45:51Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 90
undervaluedScore: 29
maintainers: ["Engineer1080"]
openGraphImageUrl: "https://opengraph.githubassets.com/f6b1b3530c7e0dfeba0ee6fe8275786c80f8b6eff460d1134403056c2aff4982/Engineer1080/Dedekind"
fundingLinks: ["GITHUB:https://github.com/Engineer1080"]
discussionCount: 0
---

# Dedekind

[PyPI package](https://pypi.org/project/dedekind/) ·   

**A programming language for scientific computing.** Write your simulator
once in readable code with units — and get inverse problems, topology
optimization, parameter estimation, and Bayesian inference on it for
free, without hand-rolled adjoint code.

```dedekind
use atomic

m = 1.0[kg]                                        // compile-time units
k = 4.0[N/m]

fn L(q, v) { return 0.5*m*v[0]*v[0] - 0.5*k*q[0]*q[0] }

traj = ode_solve(lagrange_ode_rhs(L), [1.0, 0.0], linspace(0, 2*pi, 51))
```

The same AST that runs this simulation generates the LaTeX for your paper
(`dedekind file.ddk --latex`) and a reproducibility report bundling the
git commit, package versions, RNG seeds and methods section
(`dedekind file.ddk --reproducibility-report appendix.md`).

---

## Install

```bash
pip install dedekind                  # core: torch + numpy + sympy
pip install "dedekind[jupyter,plot]"  # + Jupyter kernel + matplotlib
pip install "dedekind[all]"           # + sci, geo, bio, md, ml, plot, jupyter
```

Extras: `jupyter`, `plot`, `sci` (scipy), `geo` (xarray), `bio` (rdkit),
`md` (openmm), `ml` (torch_geometric).
