---
repo: "SOLRICKS/comfyui-solricks"
name: "comfyui-solricks"
description: "Open-source ComfyUI optimization tools by SOLRICKS, an Istanbul-based AI production and technology company."
readmeQualityOk: true
url: "https://github.com/SOLRICKS/comfyui-solricks"
homepage: "https://solricks.com/en"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["pytorch", "video-enhancement", "computer-vision", "comfyui", "blackwell", "cuda", "video-restoration", "ai-video", "comfyui-custom-nodes", "comfyui-nodes"]
stars: 16
forks: 13
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-04-06T21:52:17Z"
lastCommitAt: "2026-12-21T14:38:21Z"
lastReleaseAt: "2026-12-09T17:51:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 71
undervaluedScore: 63
maintainers: ["SOLRICKS"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1203255395/8f7515e0-7ecf-4318-b62f-58982f100851"
---

# SOLRICKS — ComfyUI Video & Optimization Tools

A collection of ComfyUI nodes for AI video production, post-processing, and performance optimization.

## Installation

Search for **SOLRICKS** in ComfyUI Manager, or clone this repository into `ComfyUI/custom_nodes/`. For a manual install, install the dependencies in `requirements.txt` using ComfyUI’s Python environment. Restart ComfyUI after installation or updates.

---

## GPU Optimizer

`Load Diffusion Model → LoRA → GPU Optimizer → Sampler`

Model-aware GPU inference optimization with adaptive computation, Triton kernels, and VRAM-aware memory management.

**Modes:** Fast (default), Optimize, Monitor.

**Performance:** Up to 32.6% lower sampling wall time in MiniMax H3 warm-run testing.

Supports NVIDIA CUDA, with limited AMD ROCm functionality. Performance varies by hardware and workload.

**Nightly:** v0.6.0 · **Stable:** v0.5.0

Quantized and approximate computation may affect generation results.

---

## GB10-Attn

`Load Diffusion Model → GB10-Attn → LoRA / Sampler`
