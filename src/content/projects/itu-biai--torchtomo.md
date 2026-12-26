---
repo: "itu-biai/torchtomo"
name: "torchtomo"
description: "Differentiable 2D CT in PyTorch with parallel/fan-beam projectors, exact adjoints, filtered backprojection, learnable scan geometry, and optional CUDA acceleration."
readmeQualityOk: true
url: "https://github.com/itu-biai/torchtomo"
language: "Python"
languages: ["Python"]
languagePcts: [82]
topics: ["autograd", "computed-tomography", "ct-reconstruction", "cuda", "differentiable-programming", "geometry-calibration", "image-reconstruction", "inverse-problems", "medical-imaging", "python"]
stars: 19
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 4
createdAt: "2026-02-10T12:19:13Z"
lastCommitAt: "2026-12-26T20:38:24Z"
lastReleaseAt: "2026-11-26T13:33:19Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 84
undervaluedScore: 55
maintainers: ["mozanunal", "chenyangsu"]
openGraphImageUrl: "https://opengraph.githubassets.com/7738d4cfc500b126e81899417dd23068cf4b85b9203e422f227c053bb5364fed/itu-biai/torchtomo"
---

# TorchTomo

**Differentiable 2D computed tomography in PyTorch — from projection to learned reconstruction and geometry calibration.**

> **Paper:** [TorchTomo: Differentiable Scan Geometry for CT Self-Calibration and Motion Recovery](https://arxiv.org/abs/2612.22915),
> arXiv:2612.22915, 2026. If you use TorchTomo in your research, please [cite the paper](#citation).

TorchTomo provides parallel-beam and flat-detector fan-beam projectors, exact
discrete adjoints, and filtered backprojection (FBP). Use the same API on **CPU,
NVIDIA CUDA, and Apple Silicon (MPS)**, with gradients through images, sinograms,
and scan geometry. The default backend uses PyTorch operations; optional CUDA
kernels compile at first use with no separate build step.

[Quick start](#quick-start) · [Experimental 3D](#experimental-3d-cone-beam) · [Operators](#operators-and-tensor-shapes) ·
[Geometry gradients](#learn-the-scan-geometry) · [Backends](#choose-a-backend) ·
[Benchmarks](#benchmarks-and-examples) · [Implementation notes](https://github.com/itu-biai/torchtomo/blob/HEAD/docs/advanced.md) · [Citation](#citation)
