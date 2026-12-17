---
repo: "nanxfu/aigc-studio"
name: "aigc-studio"
description: "Free-GPU desktop AIGC studio (Kaggle/Colab/API) with 6 game-asset workshops (PBR, sprite sheets, pixel align) & MCP support."
originalDescription: "Free-GPU desktop AIGC studio (Kaggle/Colab/API) with 6 game-asset workshops (PBR, sprite sheets, pixel align) & MCP support."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/nanxfu/aigc-studio"
homepage: "https://aigc-studio-8rj.pages.dev/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [69]
topics: ["aigc", "colab", "comfyui-alternative", "flux", "kaggle", "mcp", "stable-diffusion", "game-assets"]
stars: 37
forks: 5
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 6
createdAt: "2026-11-21T17:07:06Z"
lastCommitAt: "2026-12-17T11:20:05Z"
lastReleaseAt: "2026-12-17T04:33:51Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 90
undervaluedScore: 43
maintainers: ["nanxfu"]
openGraphImageUrl: "https://opengraph.githubassets.com/2a037bdcd0567192a2bf5bbe7404ebd2d59d2c537bfa8d462de99184c245093c/nanxfu/aigc-studio"
---

**A personal AIGC creative workstation installed on your own computer. Works, asset libraries, and post-production stay local, and compute is plugged in per task.**<br/>
No Python, PyTorch, or ComfyUI setup required. Open the installer and it runs. Light tasks run directly on your local GPU. Heavy tasks borrow a cloud GPU or API on demand and shut down automatically when finished. From finding inspiration and generating images, to local edits, converting to video or 3D, and post-production delivery, everything lives in one local workspace.

[A complete creative workflow](#一条完整的创作动线) · [Switching compute on demand](#按需切换算力) · [Real test samples](#实测样张) · [Supported models](#支持的模型) · [Installation and running](#安装与运行) · [Help docs](https://aigc-studio-8rj.pages.dev/docs) · [FAQ](#常见问答)

> This project is still under continuous iteration. Some cutting-edge models and cloud pipelines depend on external compute environments. See the prerequisites below for details.

## Why this tool

Making visual assets yourself with open-source models often means crossing several hurdles, from setting up the environment to producing the first image and finally organizing the finished product:
