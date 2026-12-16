---
repo: "darkmaniac7/cmp170hx-8gb-vfi-tools"
name: "cmp170hx-8gb-vfi-tools"
description: "End-to-end Pico voltage-glitch, guarded OTP fuse burner, and software-only native A100 80GB PCIe conversion toolkit for NVIDIA CMP 170HX 8 GB cards."
readmeQualityOk: true
url: "https://github.com/darkmaniac7/cmp170hx-8gb-vfi-tools"
homepage: "https://cmp.wiki/wiki/Voltage-glitch_unlock:_lab_method_on_a_Pico_2_W"
language: "Python"
languages: ["Python"]
languagePcts: [92]
topics: ["cmp170hx", "ga100", "raspberry-pi-pico", "rp2350", "voltage-glitching"]
stars: 49
forks: 19
openIssues: 4
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-11-19T13:43:58Z"
lastCommitAt: "2026-12-16T16:22:10Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 73
undervaluedScore: 35
maintainers: ["darkmaniac7"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1464200817/181090db-5aad-46ff-bee4-d8dda571a815"
---

# CMP 170HX 8 GB: voltage-glitch bench tools

End-to-end bench toolkit, guarded OTP fuse burner (`./cimp start`, `./cimp burn`, `tools/burn/`), A100 VBIOS/InfoROM conversion automation, and Pico firmware fixes for the voltage-glitch ("goldilocks") method on NVIDIA CMP 170HX 8 GB cards
(`10de:20c2`), built on [dalzyu/pico-ga100vfi](https://github.com/dalzyu/pico-ga100vfi).

## Start Here: Guides & Illustrated Walkthrough

- **[1-Page Quick Start (`docs/walkthrough/QUICKSTART.md`)](https://github.com/darkmaniac7/cmp170hx-8gb-vfi-tools/blob/HEAD/docs/walkthrough/QUICKSTART.md)** - fastest safe path from fresh bench setup to a cold-verified unlock.
- **[Illustrated 9-Chapter Walkthrough (`docs/walkthrough/WALKTHROUGH.md`)](https://github.com/darkmaniac7/cmp170hx-8gb-vfi-tools/blob/HEAD/docs/walkthrough/WALKTHROUGH.md)** - visual step-by-step console guide covering setup, Green/Yellow burning, resuming interrupted burns, fault handling, bench identity, CLI tools, and AI-assisted hunting.
