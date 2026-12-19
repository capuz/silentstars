---
repo: "dspl1236/Cheshire"
name: "Cheshire"
description: "Meshroom/AliceVision photogrammetry on AMD Radeon GPUs via HIP: CUDA->HIP compatibility layer, VRAM->system-RAM memory bridge, Windows + Linux bundles, validated on RDNA1/2/4 against a CUDA node."
readmeQualityOk: true
url: "https://github.com/dspl1236/Cheshire"
language: "Python"
languages: ["Python", "C++"]
languagePcts: [38, 31]
topics: ["alicevision", "amd", "depth-map", "gpu", "hip", "linux", "meshroom", "photogrammetry", "radeon", "rdna"]
stars: 8
forks: 1
openIssues: 0
closedIssues: 3
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2026-09-04T03:28:22Z"
lastCommitAt: "2026-12-19T16:48:41Z"
lastReleaseAt: "2026-09-17T00:59:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 97
undervaluedScore: 51
maintainers: ["dspl1236"]
openGraphImageUrl: "https://opengraph.githubassets.com/9401bd97fcdfec335bbf44e854c6b366197b58b98ab642a78278afe26935594e/dspl1236/Cheshire"
fundingLinks: ["GITHUB:https://github.com/dspl1236", "BUY_ME_A_COFFEE:https://buymeacoffee.com/dspl1236"]
---

---

AliceVision's dense reconstruction (`DepthMap`, the stage Meshroom needs a GPU for) is
written in CUDA. An official SYCL backend was merged upstream in May 2026
([AliceVision#2077](https://github.com/alicevision/AliceVision/pull/2077), closing the
eight-year [#439](https://github.com/alicevision/AliceVision/issues/439)) but has not appeared
in any release, resolves to off when AdaptiveCpp is absent, and has no published results on
AMD hardware. Cheshire is a HIP port you can download and run today, on Windows and Linux:
the same CUDA kernels compiled through a small compatibility layer, plus a **memory bridge**
that lets the stage spill from VRAM into system RAM instead of failing, validated
per architecture against a CUDA node's output on RDNA1, RDNA2 and RDNA4 cards.

The cat that grins on any hardware.
