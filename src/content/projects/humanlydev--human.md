---
repo: "HumanlyDev/HUMAN"
name: "HUMAN"
description: "Experimental Xbox Series X|S to Windows Direct3D 12 compatibility layer in Rust"
readmeQualityOk: true
url: "https://github.com/HumanlyDev/HUMAN"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 16
forks: 4
openIssues: 1
closedIssues: 4
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2026-11-25T18:25:08Z"
lastCommitAt: "2026-11-28T12:12:53Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 46
maintainers: ["HumanlyDev", "bdycounter-sudo", "trident0005"]
openGraphImageUrl: "https://opengraph.githubassets.com/5f5d6d31c3baf8b6e1c73af580c8fef19704ca1174a5eb39b5d31c4152fc2d17/HumanlyDev/HUMAN"
---

# HUMAN

An experimental Xbox Series X|S to Windows x86-64 / Direct3D 12 compatibility layer written in Rust, synced with CGBJ (`codec-d/cool_fox`) Pareto residency and submission optimizations and tuned for Ray-Traced Global Illumination on NVIDIA and AMD GPUs.

**HUMAN** loads a user-supplied Xbox Series title executable directly in a Windows x86-64 process, provides user-mode runtime services, translates console GPU command lists across parallel worker threads to host Direct3D 12, detiles console textures, and recompiles RDNA2 console GPU shaders to validated DirectX Shader Model 6.6 DXIL.

> **Important Notice (No Game Files Included):**
> This repository contains **only original compatibility-layer source code and documentation**. No game executables, archives, shaders, textures, audio, keys, or proprietary assets are included or distributed here. You must supply your own legally obtained files stored **outside** the repository (enforced by `.gitignore` and `cargo xtask policy`). This project is not affiliated with or endorsed by Microsoft or any game developer or publisher.
