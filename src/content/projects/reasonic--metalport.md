---
repo: "Reasonic/MetalPort"
name: "MetalPort"
description: "Run supported CUDA-dependent PyTorch inference scripts on Apple silicon with MPS and Metal."
readmeQualityOk: true
url: "https://github.com/Reasonic/MetalPort"
language: "Python"
languages: ["Python"]
languagePcts: [97]
stars: 24
forks: 6
openIssues: 3
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-15T10:35:02Z"
lastCommitAt: "2026-12-17T05:30:16Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 60
undervaluedScore: 24
maintainers: ["nuuneoi"]
openGraphImageUrl: "https://opengraph.githubassets.com/fe516a095e067bfdeae39fa31b8f997f3414287f79099e3930f9ae91cfb3161e/Reasonic/MetalPort"
---

# 

**Run CUDA-dependent PyTorch models on your Mac.** Keep your inference script, including calls like `.cuda()`. MetalPort routes supported operations to your Apple silicon GPU. Everything runs locally.

```sh
metalport run inference.py
```

[Get Started](#get-started) · [Benchmark your Mac](#benchmark-your-mac) · [Use your own model](#use-your-own-model) · [What works](#what-works) · [Developer guide](https://github.com/Reasonic/MetalPort/blob/HEAD/GUIDE.md)

## Where MetalPort beats native PyTorch MPS

We tested both paths on the same 10-core Apple M5 with 32 GB of memory. Each test used the same weights, inputs and precision. The speedups cover the timed stages below.
