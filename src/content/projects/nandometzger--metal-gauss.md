---
repo: "nandometzger/metal-gauss"
name: "metal-gauss"
description: "Metal-native differentiable 3D Gaussian Splatting for Apple Silicon: fused forward+backward rasterizer on PyTorch MPS, no CUDA anywhere."
readmeQualityOk: true
url: "https://github.com/nandometzger/metal-gauss"
language: "Python"
languages: ["Python"]
languagePcts: [91]
topics: ["3d-reconstruction", "apple-silicon", "differentiable-rendering", "gaussian-splatting", "macos", "metal", "mps", "pytorch", "radiance-fields", "rasterizer"]
stars: 72
forks: 5
openIssues: 8
closedIssues: 15
watchers: 1
contributors: 3
recentReleases: 2
createdAt: "2026-08-26T08:54:45Z"
lastCommitAt: "2026-12-27T16:41:48Z"
lastReleaseAt: "2026-12-23T14:56:29Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 86
undervaluedScore: 24
maintainers: ["nandometzger", "Neilus03"]
openGraphImageUrl: "https://opengraph.githubassets.com/974d78d158b591dc81c9d90a7ec6d2445cf207f1bc1c7da89185a0a167c4d2e9/nandometzger/metal-gauss"
---

---

Train a 3D Gaussian Splatting scene on your Mac's GPU, look at it in your browser, render a video
of it, and shrink it for the web. The kernels are Metal compute shaders compiled at runtime, so
`pip install` is the whole setup: no CUDA, no Xcode, nothing to build by hand.

On the 8 NeRF-synthetic scenes it reaches the best quality at every time budget from 30 seconds to
30 minutes, against the other Apple Silicon trainers: msplat, Brush and spirula-studio.

*Four trainers, same starting point, each given the same ~390 s on lego.*

## 📦 Install

```bash
pip install metal-gauss                # trainer, renderer, .spz converter
pip install "metal-gauss[viewer]"      # adds the browser viewer
pip install "git+https://github.com/nandometzger/metal-gauss"   # development version
```

macOS on Apple Silicon, Python 3.10+, PyTorch 2.5+, and Apple's Command Line Tools
(`xcode-select --install`), not Xcode. Reading zstd-compressed `.spz` files before Python 3.14
needs `metal-gauss[spz]`.
