---
repo: "alisson-anjos/MAGI-2-ComfyUI"
name: "MAGI-2-ComfyUI"
description: "ComfyUI custom nodes for running 482B MAGI-2 W4A8 + Qwen3.5-27B W4A8 on consumer <=32 GB VRAM GPUs (single-file & sharded NVMe streaming, Triton grouped MoE)"
readmeQualityOk: true
url: "https://github.com/alisson-anjos/MAGI-2-ComfyUI"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 33
forks: 2
openIssues: 2
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-12-28T18:09:57Z"
lastCommitAt: "2026-12-29T05:35:33Z"
lastReleaseAt: "2026-12-28T21:13:46Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 27
maintainers: ["alisson-anjos"]
openGraphImageUrl: "https://opengraph.githubassets.com/87e2ccb77d2fb6bd8e7f1a6790a71f640234a344c9197a4a54e90d08eab9a618/alisson-anjos/MAGI-2-ComfyUI"
---

# MAGI-2-ComfyUI

Clean, low-VRAM ComfyUI custom nodes for running **Sand AI's 482B [MAGI-2](https://huggingface.co/sand-ai/MAGI-2)** audio-video diffusion transformer and **`Qwen3.5-27B`** text encoder quantized to **`QTIP 2-bit`** (`127.84 GiB`, recommended) or **`W4A8 int`** (`256.09 GiB`, highest fidelity) with **[LatentFlow](https://github.com/alisson-anjos/LatentFlow)** — built for **consumer PCs with ≤ 32 GB VRAM** (8–12 GB / 16 GB / 24 GB / 32 GB GPUs).

- **Weights (Hugging Face):** [`Alissonerdx/MAGI-2-ComfyUI`](https://huggingface.co/Alissonerdx/MAGI-2-ComfyUI)
- **Quantization Engine:** **[LatentFlow](https://github.com/alisson-anjos/LatentFlow)**
- **Upstream Code & Models:** [`SandAI-org/MAGI-2`](https://github.com/SandAI-org/MAGI-2) · [`sand-ai/MAGI-2`](https://huggingface.co/sand-ai/MAGI-2)

> **Active Optimization in Progress:** Run `git pull` inside `ComfyUI/custom_nodes/MAGI-2-ComfyUI` regularly (and restart ComfyUI) to pick up the latest speedups, nodes, and workflows.
