---
repo: "joshuaswarren/omarchy-mlx"
name: "omarchy-mlx"
description: "MLX-compatible Vulkan and ANE backends for Apple Silicon running Linux."
readmeQualityOk: true
url: "https://github.com/joshuaswarren/omarchy-mlx"
homepage: "https://joshuaswarren.github.io/omarchy-mlx/"
language: "Python"
languages: ["Python", "C++"]
languagePcts: [58, 33]
stars: 138
forks: 30
openIssues: 10
closedIssues: 99
watchers: 3
contributors: 25
recentReleases: 0
createdAt: "2026-08-31T22:48:50Z"
lastCommitAt: "2026-12-13T17:40:02Z"
lastReleaseAt: "2026-09-06T14:40:19Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 98
undervaluedScore: 33
maintainers: ["joshuaswarren", "invaliddayta"]
openGraphImageUrl: "https://opengraph.githubassets.com/61d153d30982d5d7301b180bb3a2dc1600a0b420c9823adb35301de2e345bf43/joshuaswarren/omarchy-mlx"
fundingLinks: ["GITHUB:https://github.com/joshuaswarren", "KO_FI:https://ko-fi.com/joshuaswarren", "CUSTOM:https://www.amazon.com/hz/wishlist/ls/68QP8VI8GBCM"]
---

# omarchy-mlx

**No Mac? [Start here](https://github.com/joshuaswarren/omarchy-mlx/blob/HEAD/docs/ANY-GPU.md)** for NVIDIA, Intel, AMD and software
Vulkan development paths.

Results so far: [docs/TESTED-HARDWARE.md](https://github.com/joshuaswarren/omarchy-mlx/blob/HEAD/docs/TESTED-HARDWARE.md).

MLX on the Apple GPU under Linux, and Core ML models on the
Apple Neural Engine.

[MLX](https://github.com/ml-explore/mlx) is Apple's array framework for
machine learning on Apple silicon. Upstream runs on macOS through Metal
and on Linux through CUDA or CPU. omarchy-mlx runs the same
`import mlx.core as mx` code on an Apple silicon Mac running
[Omarchy](https://github.com/omacom/omarchy) Linux, on the Apple GPU. The
GPU driver is Mesa's Borealis Vulkan stack (Aurora's rename of the
Honeykrisp driver; both names are accepted). Tensors stay on the GPU.
There is no Metal and no CPU fallback.

It is for people who run Linux on an M1 or M2 Mac. You get local chat,
serving, and speech to text, with no macOS and no cloud account.

## The projects

Part of the Omarchy on Apple Silicon ecosystem:
