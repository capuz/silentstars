---
repo: "aoleg/SR-Upscale"
name: "SR-Upscale"
description: "Native Windows image upscaler in C++ with its own CUDA engine. No Python. Needs an NVIDIA RTX 30-series or newer GPU"
readmeQualityOk: true
url: "https://github.com/aoleg/SR-Upscale"
language: "C++"
languages: ["C++"]
languagePcts: [89]
stars: 44
forks: 4
openIssues: 3
closedIssues: 3
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-12-16T22:18:43Z"
lastCommitAt: "2026-12-29T13:51:35Z"
lastReleaseAt: "2026-12-23T08:55:09Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 39
maintainers: ["aoleg"]
openGraphImageUrl: "https://opengraph.githubassets.com/ac944e123c84564d1abc8c123336f6628d87fd81c8535d9cdc0e5858297a5384/aoleg/SR-Upscale"
---

# SR Upscale

This is a native Windows, pure C++ AI upscale tool. No Python dependencies, no cuDNN, no cuBLASLt, just native CUDA kernels the hardcore way. Needs Windows 11 (64-bit) and a GeForce RTX 30-series card or newer; tested on an RTX 5090.

## Why SR Upscale

- Native Windows (WinUI 3) and native C++: fast, responsive, no external dependencies. Nothing to download except the model weights of your choice.
- Low-level work in native CUDA kernels: no cuDNN, no cuBLASLt, just CUTLASS and native CUDA kernels. Bonus: you only need what you already have, the graphics driver. There is nothing else to install; it "just works".
- Small for what it does, because it does not carry the cuBLASLt DLL (about 460 MB on its own): the whole zip is about 270 MB. The model that finds the thing you click with Fill is 60 MB of that.
- INT8 weights stay INT8 on the GPU. The transformer's linear layers multiply in INT8 on the tensor cores, so the weights take about 4.2 GB of GPU memory instead of 8.2 GB.
- Optional INT8 attention (Settings > Engine) makes each tile about 11 % faster with no visible quality cost (measured on an RTX 5090, INT8 model, ×4).
