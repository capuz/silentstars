---
repo: "hyoseokp/SPECTRA-RCWA"
name: "SPECTRA-RCWA"
description: "Differentiable GPU RCWA Solver for PyTorch. Eigendecomposition-free, GPU-batched Fourier modal method with adjoint gradients: 144 solves with gradients in 66 ms on one GH200, at least 30 times faster than the other GPU RCWA codes we tested. For inverse design of gratings and metasurfaces; MCP server for agents."
readmeQualityOk: true
url: "https://github.com/hyoseokp/SPECTRA-RCWA"
homepage: "https://hyoseokp.github.io/SPECTRA-RCWA/"
language: "Python"
languages: ["Python"]
languagePcts: [97]
topics: ["adjoint-method", "differentiable-simulation", "diffraction-grating", "fourier-modal-method", "gpu", "inverse-design", "mcp-server", "metasurface", "nanophotonics", "photonics"]
stars: 20
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-04T09:18:55Z"
lastCommitAt: "2026-12-28T07:58:36Z"
lastReleaseAt: "2026-12-12T19:20:25Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 44
maintainers: ["hyoseokp"]
openGraphImageUrl: "https://opengraph.githubassets.com/ad90505f9b6ab5515b0c5f4850697648614ad0bcaa6d33dfbcc33979d096b4b3/hyoseokp/SPECTRA-RCWA"
---

# SPECTRA-RCWA: Differentiable GPU RCWA Solver for PyTorch

**Eigendecomposition-free, GPU-batched RCWA with adjoint gradients: 144 solves with gradients in 56 ms on one GH200, at least 35 times faster than the other GPU RCWA codes we tested.**

**Figure 1: SPECTRA-RCWA advances all solves of an objective as one batch of matrix products.** (a) One step across a layer of thickness d carries the tangential fields e (green) and h (red) from z = d to z = 0 by exp(−iωdM). SPECTRA-RCWA builds this step from matrix products alone: the layer matrix A = PQ, its powers, and the power series C, S and G, where the even part cos(ωdM) fills the diagonal blocks and the odd part −i sin(ωdM) the off-diagonal ones. Working on A (2N x 2N) instead of M (4N x 4N) makes each product 8 times cheaper and storage 4 times smaller. Bottom: at a cutoff, where an eigenvalue ν of A is zero, the square root used by modal RCWA has no derivative (dashed line: imaginary part), whereas cos(ωdν^(1/2)) remains smooth. (b) Modal RCWA diagonalises the layer matrices of one solve at a time, which keeps few GPU cores busy, and repeats this for the B solves of an objective (wavelengths and angles).
