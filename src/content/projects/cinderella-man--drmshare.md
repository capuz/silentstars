---
repo: "Cinderella-Man/drmshare"
name: "drmshare"
description: "Share video memory between NVIDIA GPUs of different generations: one opt-in nvidia-drm option, a dma-buf, Vulkan, and an experimental NCCL fork for CUDA programs (not CUDA P2P). Tesla V100, RTX 20/30, GTX 10; drivers 580, 595, 615."
readmeQualityOk: true
url: "https://github.com/Cinderella-Man/drmshare"
language: "Python"
languages: ["Python", "Shell", "Cuda"]
languagePcts: [32, 29, 20]
topics: ["dma-buf", "gpu", "linux", "llama-cpp", "nvidia", "tesla-v100", "vulkan"]
stars: 18
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-25T09:55:47Z"
lastCommitAt: "2026-11-30T15:22:09Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 37
maintainers: ["Cinderella-Man"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1471579079/68295cec-0868-4d48-99a1-cde58493668f"
---

# DRMShare: share video memory between NVIDIA GPUs of different generations

DRMShare lets one NVIDIA GPU copy straight into another GPU's memory over PCIe. CUDA refuses that between cards of
different generations, so their data goes through host RAM. DRMShare works between a Tesla V100 and an RTX 3090, and
among five generations in one machine: Maxwell, Pascal, Volta, Turing and Ampere.

It is one opt-in option in `nvidia-drm`, the part of NVIDIA's Linux driver that ships as source. With it, Vulkan on one
card can import the other card's video memory as a dma-buf. The change adds 110 to 144 lines to three files. It runs on
NVIDIA's own drivers 580, 595 and 615, with no patched driver and no patched `libcuda`.

- **Vulkan programs** use it directly, such as llama.cpp's Vulkan backend with a small change.
- **CUDA programs that talk through NCCL** use it through an NCCL fork, a drop-in `libnccl.so.2`: llama.cpp's CUDA
  backend, PyTorch DDP and vLLM, unchanged.

It is memory sharing, not CUDA P2P: CUDA itself still sees no peer access ([how it works](https://github.com/Cinderella-Man/drmshare/blob/HEAD/docs/how-it-works.md)).
