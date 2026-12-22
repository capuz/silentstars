---
repo: "V3sr/chonk.cpp"
name: "chonk.cpp"
description: "CUDA extensions for llama.cpp that cache MoE experts in VRAM and overlap PCIe transfers with inference."
readmeQualityOk: true
url: "https://github.com/V3sr/chonk.cpp"
language: "Python"
languages: ["Python", "C++", "Cuda"]
languagePcts: [30, 24, 22]
stars: 328
forks: 28
openIssues: 3
closedIssues: 5
watchers: 2
contributors: 6
recentReleases: 7
createdAt: "2026-12-18T10:16:36Z"
lastCommitAt: "2026-12-22T20:24:34Z"
lastReleaseAt: "2026-12-22T08:00:23Z"
status: "newborn"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 88
undervaluedScore: 27
maintainers: ["V3sr", "thereisnotime", "lesterppo"]
openGraphImageUrl: "https://opengraph.githubassets.com/37779932605fc091a1fd79776cc4fceda4bfa32ed79f8bfb2d2bf612dbca656c/V3sr/chonk.cpp"
fundingLinks: ["GITHUB:https://github.com/V3sr"]
discussionCount: 1
---

Run NemoChonk 95B on one 12 to 32 GB NVIDIA GPU. chonk.cpp keeps hot experts in VRAM and the rest in system RAM.

[Quickstart](#quickstart) · [GPUs & Speed](#gpus--speed) · [Serving](#multi-user-serving--live-race) · [Quality](#quality--fidelity) · [Benchmarks](https://github.com/V3sr/chonk.cpp/blob/HEAD/docs/BENCHMARKS.md) · [Qwen4](#qwen4-35b-a3b) · [](https://colab.research.google.com/github/V3sr/chonk.cpp/blob/main/release_bundle/colab_g4_nemochonk_nano.ipynb)

## Quickstart

Install [v2.1.0](https://github.com/V3sr/chonk.cpp/releases/tag/v2.1.0) with 64-bit Python 3.10+, a CUDA-compatible NVIDIA driver and an x86-64 CPU with AVX2, FMA, F16C and BMI2.

**Windows PowerShell**
```powershell
Invoke-WebRequest https://raw.githubusercontent.com/V3sr/chonk.cpp/v2.1.0/scripts/install.ps1 -UseBasicParsing -OutFile install.ps1 -ErrorAction Stop
powershell -NoProfile -File install.ps1 -Version v2.1.0 -Backend cuda
```
**Linux Bash**
```bash
curl -fLO https://raw.githubusercontent.com/V3sr/chonk.cpp/v2.1.0/scripts/install.sh &&
bash install.sh --version v2.1.0 --backend cuda
```
