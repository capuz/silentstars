---
repo: "bjarkebolding/spark-comfyui"
name: "spark-comfyui"
description: "One script to install, run, update, and maintain ComfyUI on the NVIDIA DGX Spark (GB10 Grace Blackwell)."
readmeQualityOk: true
url: "https://github.com/bjarkebolding/spark-comfyui"
language: "Shell"
languages: ["Shell"]
languagePcts: [83]
stars: 84
forks: 11
openIssues: 0
closedIssues: 3
watchers: 2
contributors: 3
recentReleases: 1
createdAt: "2026-07-10T13:01:26Z"
lastCommitAt: "2026-11-29T12:27:02Z"
lastReleaseAt: "2026-11-29T12:27:23Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 82
undervaluedScore: 19
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/8a8bea794bfffe3297d04ce8065a917575aaa44ed52a2b82c398c9789b818ad8/bjarkebolding/spark-comfyui"
discussionCount: 0
---

**One script to install, run, update, and maintain [ComfyUI](https://github.com/Comfy-Org/ComfyUI) on the NVIDIA DGX Spark (GB10 Grace Blackwell), fully containerized.**

- **One image, whole stack.** cu130 PyTorch, native sm_121 SageAttention, GPU onnxruntime and the GB10 mods, baked in and reproducible from this repo.
- **Your content stays plain.** Models, workflows, custom nodes and outputs live in a `data/` directory next to the script, bind-mounted in. No venv, no system Python changes.
- **Third-party code runs confined.** Custom nodes are arbitrary Python. They run non-root, with all capabilities dropped, seeing nothing but your content and the GPU.

## Contents

[Quick start](#quick-start) · [Commands](#commands) · [Configuration](#configuration) · [What it looks like](#what-it-looks-like) · [Mounts](#mounts) · [Patch list](#patch-list-optional) · [Node list](#node-list) · [Recipes](#recipes) · [Troubleshooting](#troubleshooting) · [Security notes](#security-notes)

## Quick start

Needs a DGX Spark (GB10) on DGX OS (docker, the NVIDIA Container Toolkit and the r580 driver ship with it), plus ~25 GB of disk before models.
