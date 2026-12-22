---
repo: "NeuroBrix/neurobrix"
name: "neurobrix"
description: "Run real AI models on the GPU you already own: language, speech, image and video models from one engine and one container format, with or without PyTorch. NVIDIA, AMD, Intel and Apple GPUs, on Linux, Windows and macOS. Apache 2.0."
readmeQualityOk: true
url: "https://github.com/NeuroBrix/neurobrix"
homepage: "https://neurobrix.org"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["ai", "inference-engine", "pytorch", "triton-kernels", "cuda", "deep-learning", "diffusion-models", "gpu", "image-to-video", "llm"]
stars: 71
forks: 0
openIssues: 1
closedIssues: 3
watchers: 3
contributors: 4
recentReleases: 0
createdAt: "2026-02-04T15:18:38Z"
lastCommitAt: "2026-12-22T12:36:04Z"
lastReleaseAt: "2026-03-19T21:59:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 95
undervaluedScore: 44
maintainers: ["benkelaya"]
openGraphImageUrl: "https://opengraph.githubassets.com/401f662c2220d0186f4fff28a46bc2a5bf40d97ce1b0f97e210f96bdc9af88ae/NeuroBrix/neurobrix"
fundingLinks: ["GITHUB:https://github.com/NeuroBrix"]
discussionCount: 13
---

Language, speech, image and video models from one engine and one container format.

```bash
pip install neurobrix                      # the Triton engine: no PyTorch
neurobrix setup                            # checks this machine, installs what its engine needs
neurobrix import TinyLlama/TinyLlama-1.1B-Chat-v1.0 --accept-license
neurobrix run --model TinyLlama/TinyLlama-1.1B-Chat-v1.0 --prompt "Write a Python function that reverses a string."
```

## Why NeuroBrix

- **Your hardware, not a rented API.** NeuroBrix plans where each part of a model runs from your machine's hardware
  profile and the model's container: one GPU, several GPUs, streamed through GPU memory, or offloaded to the host. A
  request that does not fit is refused with the figures, never silently degraded.
- **One engine for every family.** A mixture-of-experts language model, a speech recognizer and a video diffusion model
  run through the same engine from the same `.nbx` container: 54 models on the
  [hub](https://neurobrix.org/models), no pipeline per model.
