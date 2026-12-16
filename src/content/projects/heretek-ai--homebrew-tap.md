---
repo: "Heretek-AI/homebrew-tap"
name: "homebrew-tap"
description: "Bottle-first Homebrew tap for local LLM inference on AMD ROCm (Strix Halo gfx1151), NVIDIA CUDA, Apple Metal, Vulkan & SYCL — llama.cpp/Gufo/Kyojin engines, standalone .tar.zst packages for Proxmox LXCs, brew heretek doctor/recommend."
readmeQualityOk: true
url: "https://github.com/Heretek-AI/homebrew-tap"
homepage: "https://github.com/Heretek-AI/homebrew-tap"
language: "Python"
languages: ["Python", "Ruby"]
languagePcts: [50, 43]
topics: ["ai-inference", "amd-gpu", "apple-silicon", "homebrew", "homebrew-tap", "inference", "llama-cpp", "llm", "local-ai", "metal"]
stars: 7
forks: 0
openIssues: 3
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-08-21T03:56:28Z"
lastCommitAt: "2026-12-16T02:11:32Z"
lastReleaseAt: "2026-11-13T09:38:29Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 78
undervaluedScore: 49
maintainers: ["BillyOutlast"]
openGraphImageUrl: "https://opengraph.githubassets.com/80e2ee538419de70809f9ae01e8fa91cbfeea846009637cbfbe49ddf75a19496/Heretek-AI/homebrew-tap"
---

# Heretek-AI Homebrew Tap

A Homebrew tap for accelerator-focused AMD ROCm inference runtimes, servers, and kernel harnesses, plus the keg-only shared `rocm-runtime`. Most formulae target AMD ROCm on Linux; `project-maya` also builds on macOS Metal, and `hickory-dns` is a CPU-only DNS server for Linux and macOS.

The formula files under [`Formula/`](https://github.com/Heretek-AI/homebrew-tap/blob/HEAD/Formula/), the cask files under [`Casks/`](https://github.com/Heretek-AI/homebrew-tap/blob/HEAD/Casks/), and the automation ledger at [`.github/upstream-pins.json`](https://github.com/Heretek-AI/homebrew-tap/blob/HEAD/.github/upstream-pins.json) are the source of truth for upstream revisions, supported targets, installed command names, and options. This README describes the state of that pinned set, not every feature of every upstream project.

## Installation

### Direct install (recommended)

Install a formula by its fully qualified name. Homebrew adds the tap automatically and trusts only the formula being installed:

```bash
brew install heretek-ai/tap/gufo
```
