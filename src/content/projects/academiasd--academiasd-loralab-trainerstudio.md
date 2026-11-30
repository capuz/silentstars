---
repo: "AcademiaSD/AcademiaSD_LoRAlab-TrainerStudio"
name: "AcademiaSD_LoRAlab-TrainerStudio"
description: "Train LoRAs for Qwen-Image 2.1, FLUX.2 Klein 9B, FLUX.3 Image Klein, Krea 2, Z-Image, MOSS-Image, ERNIE-Image, Ideogram 4, Anima, SDXL (Pony, Illustrious, NoobAI), LTX 2.3, MiniMax-H3, and more on NVIDIA GPUs from 4–8 GB VRAM. One install, one launcher, NF4 models. Windows, Linux and RunPod."
readmeQualityOk: true
url: "https://github.com/AcademiaSD/AcademiaSD_LoRAlab-TrainerStudio"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [61, 34]
topics: ["comfyui", "diffusion-models", "krea", "lora", "lora-training", "ltx-video", "minimax", "nf4", "qwen-image", "stable-diffusion"]
stars: 163
forks: 14
openIssues: 0
closedIssues: 46
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2026-09-28T15:01:25Z"
lastCommitAt: "2026-11-30T15:15:56Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 30
maintainers: ["Synergyart", "jonathanhecl"]
openGraphImageUrl: "https://opengraph.githubassets.com/a429e513af359d64d4bcad0037803d5aee460a3990968b11e367b93a29e20913/AcademiaSD/AcademiaSD_LoRAlab-TrainerStudio"
---

# AcademiaSD LoRAlab Trainer Studio

## 📅 Changelog

What was added, newest first. Each entry links to its commit.

**2026-11-30**

- **Ming-Image Pre-Cache with less VRAM** — the MLLM no longer computes the vocabulary logits it never uses, and its token table stays in RAM: it takes 10.4 GB instead of 11.6 GB on the GPU and the peak drops by 1.4–2 GB, with the same cache bit for bit. On a 16 GB card it is also faster (76 s instead of 118 s for 14 images). By [@Synergyart](https://github.com/Synergyart) ([details](#ming-image--image-and-edit-loras-for-transparent-designs)) [`d47bbab`](https://github.com/AcademiaSD/AcademiaSD_LoRAlab-TrainerStudio/commit/d47bbab) ([#94](https://github.com/AcademiaSD/AcademiaSD_LoRAlab-TrainerStudio/pull/94))
- **PyTorch memory setting for everything the GUI launches** (NVIDIA only): captions, Pre-Cache and training start with `expandable_segments` and a cache threshold of 80 %. Measured with the 8 GB profiles: the same blocks in VRAM, similar VRAM and equal or faster steps (LTX 2.5 15 % faster, Krea 2 up to 10 %, FLUX.1 and Klein 9B about 4 %). AMD stays as it was, and your own `PYTORCH_CUDA_ALLOC_CONF` is respected.
