---
repo: "pantheongpu/pantheonsim"
name: "pantheonsim"
description: "PantheonSim: GPU simulator for CUDA and ROCm. Run CUDA and HIP programs unmodified on a CPU, no GPU needed: simulated NVIDIA and AMD GPUs for development, teaching and CI."
readmeQualityOk: true
url: "https://github.com/pantheongpu/pantheonsim"
homepage: "https://pantheonsim.com"
language: "C++"
languages: ["C++"]
languagePcts: [73]
topics: ["amd", "ci", "cuda", "emulator", "github-actions", "gpu", "gpu-programming", "hip", "hpc", "nvidia"]
stars: 73
forks: 16
openIssues: 6
closedIssues: 192
watchers: 1
contributors: 6
recentReleases: 5
createdAt: "2026-09-01T16:59:21Z"
lastCommitAt: "2026-12-29T08:07:12Z"
lastReleaseAt: "2026-12-16T12:03:28Z"
status: "thriving"
tags: ["hidden_gem", "funded", "release_machine"]
healthScore: 99
undervaluedScore: 44
maintainers: ["maheenkhalid96", "saqibkh", "DrTodd13"]
openGraphImageUrl: "https://opengraph.githubassets.com/15ab6d3bc72e335217654d96620ee92c5dd8e9ef650d302c8b6a8b10336ff2f4/pantheongpu/pantheonsim"
fundingLinks: ["GITHUB:https://github.com/saqibkh", "CUSTOM:https://pantheonsim.com"]
discussionCount: 2
---

# PantheonSim

PantheonSim runs CUDA and HIP programs on a CPU, with no GPU. It supplies fake driver, runtime and library files and a profile for each GPU model (T4, H100, MI300X and 45 more), so a program built with the real `nvcc` or `hipcc` runs against it. It checks what a program computes. It does not model how fast a GPU would run it. HIP programs built by ROCm 6.4 to 7.2.4, by the 7.14 line (7.14.0, 7.14.1) and by the 10.x line (10.0.0, 10.1.0, 10.2.0) run on it ([measured per release](https://github.com/pantheongpu/pantheonsim/blob/HEAD/docs/rocm-newer-releases.md)).
