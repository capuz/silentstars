---
repo: "uwplasma/VMEX"
name: "VMEX"
description: "Differentiable 3D MHD equilibrium solver and optimizer for fusion plasmas"
readmeQualityOk: true
url: "https://github.com/uwplasma/VMEX"
homepage: "https://vmex.readthedocs.io"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 18
forks: 5
openIssues: 9
closedIssues: 7
watchers: 0
contributors: 12
recentReleases: 0
createdAt: "2026-01-31T23:33:01Z"
lastCommitAt: "2026-12-08T12:46:50Z"
lastReleaseAt: "2026-05-19T16:00:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 57
maintainers: ["rogeriojorge", "krystophny", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a64de86c26ffedf603d8d79337783b80bdd85d71a6861c1e95a5a9323ce1a368/uwplasma/VMEX"
---

# VMEX

VMEX is a differentiable solver and optimizer for three-dimensional ideal-MHD equilibria of fusion plasmas. It solves fixed- and free-boundary equilibria of stellarators, tokamaks and mirrors (NESTOR vacuum field driven by an MGRID table or coils) and differentiates the converged equilibrium through the implicit function theorem, so boundary, profile and coil parameters can be optimized with derivatives of the discrete equilibrium equations. The core iteration follows the VMEC2000 algorithm: VMEX reads VMEC input decks, reproduces VMEC2000's iteration and writes standard `wout_*.nc` files.

The goal is fast, differentiable and VMEC2000-compatible equilibria for stellarator optimization, including single-stage design, in which the plasma boundary and the coils are optimized together. VMEX also computes Boozer transforms, fields and their derivatives, quasisymmetry, quasi-isodynamicity and stability diagnostics, and has a separate lane for open mirrors.
