---
repo: "andreasmang/claire"
name: "claire"
description: "Constrained Large Deformation Diffeomorphic Image Registration (CLAIRE)"
readmeQualityOk: true
url: "https://github.com/andreasmang/claire"
language: "C++"
languages: ["C++"]
languagePcts: [85]
topics: ["image-registration", "parallel-computing", "medical-image-computing"]
stars: 53
forks: 11
openIssues: 1
closedIssues: 13
watchers: 9
contributors: 11
recentReleases: 0
createdAt: "2017-05-12T02:38:44Z"
lastCommitAt: "2026-12-15T15:06:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 86
undervaluedScore: 33
maintainers: ["andreasmang"]
openGraphImageUrl: "https://opengraph.githubassets.com/564d4c1b2bdfc5ec65cc4fc4e7738569ecf1c87b39a8fa9a18f6e543d499645f/andreasmang/claire"
discussionCount: 2
---

# CLAIRE

**CLAIRE** (*Constrained Large Deformation Diffeomorphic Image Registration*) registers 3D images. It computes a smooth, invertible deformation that maps a template image onto a reference image. The deformation is defined by a velocity field, which CLAIRE finds by solving a PDE-constrained optimization problem with a Gauss-Newton-Krylov method. CLAIRE runs on one or several GPUs (CUDA and MPI) and scales to large images on many GPUs.

## Features

* Diffeomorphic registration; the transport equations are solved with a semi-Lagrangian method.
* Gauss-Newton-Krylov solver with preconditioning, continuation in the regularization parameter, and scale continuation; the regularization parameter can be chosen automatically from a bound on the determinant of the deformation gradient (`--beta-search`).
* Regularization by H1, H2 or H3 (semi)norms of the velocity; by default H1 with a penalty on div(v).
* Distance measures: squared L2 distance, normalized cross correlation (NCC).
* Vector-valued (multi-component) images, masks, probability maps.
* Images in NIfTI format (`*.nii`, `*.nii.gz`, `*.hdr`); NetCDF (`*.nc`, read and written in parallel) with PnetCDF.
