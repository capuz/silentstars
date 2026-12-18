---
repo: "VirtualGPU/VirtualGPU"
name: "VirtualGPU"
description: "Predict which GPU kernel variant is faster, without the GPU."
readmeQualityOk: true
url: "https://github.com/VirtualGPU/VirtualGPU"
homepage: "https://virtualgpu.site/"
language: "Python"
languages: ["Python"]
languagePcts: [83]
topics: ["autotuning", "cuda", "gpu", "llm-inference", "performance-model", "python", "rust", "simulator", "triton"]
stars: 15
forks: 6
openIssues: 3
closedIssues: 3
watchers: 1
contributors: 6
recentReleases: 2
createdAt: "2026-11-24T14:18:18Z"
lastCommitAt: "2026-12-18T22:20:52Z"
lastReleaseAt: "2026-12-08T21:53:26Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 89
undervaluedScore: 53
maintainers: ["ZacharyZcR", "LukeGus", "LordCasser"]
openGraphImageUrl: "https://opengraph.githubassets.com/c4973ea79af7e85102b50d540b2da85a8245d04b08dd28e826ca0d72530bbcc9/VirtualGPU/VirtualGPU"
---

## Overview

Tuning a GPU kernel usually means trying dozens of settings on the real card and keeping the fastest. That needs the GPU you are tuning for, and often you don't have it.

VirtualGPU does that search on a normal CPU. You give it a Triton kernel, its autotune configs and a profile of the GPU you care about. It tells you which configs should be fastest, which ones are too close to call, and what is holding each one back.

It doesn't try to guess exact run times. It only compares configs against each other, which is a much easier problem: if the model is off by 20% on memory speed, every config is off by about the same amount and the order stays the same. You still check the top few on real hardware, but you skip the rest.

Everything comes from public specs and small benchmarks we wrote ourselves. Nothing is reverse engineered and nothing is fitted to kernel timings.
