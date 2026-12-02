---
repo: "sfumato-ai/tela"
name: "tela"
description: "Bare-metal C++20/CUDA inference engine for MiniMax-H3 — +81% faster than ComfyUI, 6 GB VRAM streaming, native 4–16 MP stills & decoder-free pi-H3 (Public Beta v0.1.0)"
readmeQualityOk: true
url: "https://github.com/sfumato-ai/tela"
homepage: "https://huggingface.co/sfumato-ai/MiniMax-H3-INT4"
language: "C++"
languages: ["C++", "Cuda"]
languagePcts: [57, 34]
stars: 55
forks: 6
openIssues: 1
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 3
createdAt: "2026-11-29T20:33:26Z"
lastCommitAt: "2026-12-01T23:53:16Z"
lastReleaseAt: "2026-12-01T19:25:06Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 36
maintainers: ["FrancescoSaverioZuppichini"]
openGraphImageUrl: "https://opengraph.githubassets.com/dc2810c6f449748ca2bac3e5a0fc5c76cc3927acc7616f3e18d46de499178c83/sfumato-ai/tela"
---

&nbsp;·&nbsp;
  &nbsp;·&nbsp;
  &nbsp;·&nbsp;
  &nbsp;·&nbsp;
  &nbsp;·&nbsp;
  &nbsp;·&nbsp;

# tela

**Made for the agentic era — bare-metal C++20/CUDA inference engine for the entire MiniMax-H3 family (`Ref2VA`, `FL2VA`, `MiniMax-H3-Image`, and `pi-H3`) — zero Python, zero PyTorch, zero `libtorch`.**
Beats ComfyUI 0.45 (`SageAttention` + `comfy-aimdo`) on every modality in 100% measured apples-to-apples dense benchmarks, cuts VRAM by **27%–43%** with calibrated **11.8 GB INT4/W4A8** checkpoints, and streams the full ~54B stack cleanly down to **6 GB VRAM** with zero OOMs.

| Live RTX 4090 CLI HUD · Still (35mm Flash · 411 TOPS) | Live RTX 4090 CLI HUD · Video (`W4A4` 11.9 GB) |
|:---:|:---:|
| <img src="https://raw.githubusercontent.com/sfumato-ai/tela/HEAD/docs/assets/cli-hud-live.gif" width="400" alt="RTX 4090 still Kitty HUD"> | <img src="https://raw.githubusercontent.com/sfumato-ai/tela/HEAD/docs/assets/cli-hud-crush-video.gif" width="400" alt="RTX 4090 video mini-GIF Kitty HUD"> |
| 25-step base Euler (`DiT 6.7 s · dec 0.8 s`) snapping to sharp Kitty photo | 94-frame live mini-GIF during steps `1/6→6/6` snapping to sharp Kitty frame (`dec 1.4 s`) |
