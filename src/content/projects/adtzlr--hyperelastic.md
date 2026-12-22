---
repo: "adtzlr/hyperelastic"
name: "hyperelastic"
description: "Constitutive hyperelastic material formulations for FElupe."
readmeQualityOk: true
url: "https://github.com/adtzlr/hyperelastic"
homepage: "https://hyperelastic.readthedocs.io/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["constitution", "fem", "hyperelasticity", "python", "scientific-computing", "finite-elements-analysis", "fea", "solid-mechanics-codes", "pytorch", "automatic-differentiation"]
stars: 15
forks: 1
openIssues: 6
closedIssues: 28
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2023-06-21T19:47:42Z"
lastCommitAt: "2026-12-22T12:47:22Z"
lastReleaseAt: "2023-08-07T10:05:21Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 96
undervaluedScore: 69
maintainers: ["adtzlr", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/69a9d4d03fb9fe93a3e04120f10a245fc528301f4819c3c300ae7caeac8e1394/adtzlr/hyperelastic"
---

This package provides the essential building blocks for constitutive hyperelastic material formulations. This includes material behaviour-independent spaces and frameworks as well as material behaviour-dependent model formulations.

**Spaces** ([`hyperelastic.spaces`](https://github.com/adtzlr/hyperelastic/tree/main/src/hyperelastic/spaces)) are full or partial deformations on which a given material formulation should be projected to, e.g. to the distortional (part of the deformation) space. Generalized *Total-Lagrange* **Frameworks** ([`hyperelastic.frameworks`](https://github.com/adtzlr/hyperelastic/tree/main/src/hyperelastic/frameworks)) for isotropic hyperelastic material formulations based on the invariants of the right Cauchy-Green deformation tensor and the principal stretches enable a clean coding of isotropic material formulations.
