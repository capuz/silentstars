---
repo: "BenGoldfeder17/Emerald"
name: "Emerald"
description: "Emerald: a local AI inference platform for RTX Spark N1X laptops (Windows on Arm), built on the Basalt architecture by Jesús Gulfo"
readmeQualityOk: true
url: "https://github.com/BenGoldfeder17/Emerald"
language: "C++"
languages: ["C++"]
languagePcts: [60]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 4
createdAt: "2026-11-19T21:35:18Z"
lastCommitAt: "2026-12-05T19:20:42Z"
lastReleaseAt: "2026-12-05T19:40:00Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 55
maintainers: ["BenGoldfeder17", "jesdga95", "SuperDistance"]
openGraphImageUrl: "https://opengraph.githubassets.com/316417dc26e0247f2622414aaff42c2a0812e7088c0e9707e8c02bbbd2d6c5e9/BenGoldfeder17/Emerald"
---

# Emerald: local AI for the RTX Spark N1X, built on Basalt

Emerald is a local AI inference platform for RTX Spark laptops with the N1X chip, running Windows on Arm. It is built on the
architecture of [Basalt](https://github.com/jesdga95/basalt), Jesús Gulfo's inference engine for NVIDIA Blackwell GPUs, and
serves **Qwen4-35B-A3B** (MoE, NVFP4) and **Qwen3.8-27B** (dense, NVFP4) on the laptop's GPU through OpenAI- and
Anthropic-compatible APIs.

Basalt now supports Windows on Arm and compute capability 12.1 itself. This source is Basalt main with, on top of it: two
engine options for the N1X (`--gpu-wait` and `--embedding-gpu`), engine work on the Qwen4-35B-A3B part that was measured on
the laptop ([what Emerald adds](#what-emerald-adds-to-basalt)), and configurations measured on the laptop for both packs.
The engine, its kernels, the server and the model packs are Basalt's work; see [Credits](#credits). Emerald is an
independent project by [BenGoldfeder17](https://github.com/BenGoldfeder17): it is not part of Basalt, and Basalt's author
does not support it. The program and its commands keep Basalt's name (`basalt.exe`).
