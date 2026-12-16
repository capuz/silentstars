---
repo: "kleinicke/fastforks"
name: "fastforks"
description: "Faster versions of published vision models behind one API. With optional custom kernels for even bigger speedup"
readmeQualityOk: true
url: "https://github.com/kleinicke/fastforks"
homepage: "https://fastforks.dev"
language: "Python"
languages: ["Python"]
languagePcts: [95]
topics: ["computer-vision", "cuda", "depth-estimation", "dinov3", "inference", "metal", "object-detection", "pytorch", "segment-anything", "stereo-matching"]
stars: 67
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 5
createdAt: "2026-11-03T17:21:42Z"
lastCommitAt: "2026-12-16T14:42:45Z"
lastReleaseAt: "2026-12-10T00:38:11Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 78
undervaluedScore: 28
maintainers: ["kleinicke"]
openGraphImageUrl: "https://opengraph.githubassets.com/d0a7ff289965b2420fa0f736e5d5ab8a0d12ea58948d1060a18eb00eee7e635b/kleinicke/fastforks"
---

# fastforks

Faster versions of published vision models behind one API: stereo matching, monocular and multi-view depth, image
classification, semantic and promptable segmentation (SAM), object detection and feature backbones (DINOv2, DINOv3).
You load a model by its id and get the original network's output, faster.

Docs, model tables and benchmarks: **[fastforks.dev](https://fastforks.dev)**. Also available as
[ComfyUI nodes](#comfyui).

Every model has two backends; kernels run only where the GPU and driver fit (otherwise `auto` uses portable):
