---
repo: "alisson-anjos/MAGI-2-ComfyUI"
name: "MAGI-2-ComfyUI"
description: "ComfyUI custom nodes for running 482B MAGI-2 W4A8 + Qwen3.5-27B W4A8 on consumer <=32 GB VRAM GPUs (single-file & sharded NVMe streaming, Triton grouped MoE)"
readmeQualityOk: true
url: "https://github.com/alisson-anjos/MAGI-2-ComfyUI"
language: "Python"
languages: ["Python"]
languagePcts: [97]
stars: 66
forks: 5
openIssues: 1
closedIssues: 3
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-12-28T18:09:57Z"
lastCommitAt: "2026-12-29T17:58:47Z"
lastReleaseAt: "2026-12-28T21:13:46Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 75
undervaluedScore: 33
maintainers: ["alisson-anjos"]
openGraphImageUrl: "https://opengraph.githubassets.com/44cfb342d76cae0d7ff28d7d1bb4a7ee39940d68225ea39a6d607daabebe2a6d/alisson-anjos/MAGI-2-ComfyUI"
---

# MAGI-2 for ComfyUI

Make video **with sound** with Sand.ai's 482B [MAGI-2](https://huggingface.co/sand-ai/MAGI-2) on a home PC. You need an NVIDIA card with 12 GB of VRAM or more, 32 GB of RAM or more, and an NVMe SSD with 150 GB free.

## Start in 3 steps

**1. Install the nodes**

```bash
cd ComfyUI/custom_nodes
git clone https://github.com/alisson-anjos/MAGI-2-ComfyUI.git
cd MAGI-2-ComfyUI
pip install -r requirements.txt
```

**2. Download the model.** Find your PC and run its command in the same folder:

| Your PC | Version | Command |
| --- | --- | --- |
| RTX 4090 or 5090, 64 GB of RAM or more. **Also if you are not sure** | QTIP 2-bit, 128 GiB | `python download_models.py` |
| 12 to 16 GB card, or 32 to 48 GB of RAM | QTIP-1.5-Mix, 105 GiB. A little softer | `python download_models.py --quant qtip15` |
| Low-end PC or a slow SSD | Ternary, 115 GiB. The low-end PC version | `python download_models.py --quant lf-ternary` |
| RTX 5090 with 256 GB of RAM and a fast SSD | W4A8, 256 GiB. Closest to the original | `python download_models.py --quant w4a8` |
