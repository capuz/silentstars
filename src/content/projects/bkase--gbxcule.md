---
repo: "bkase/gbxcule"
name: "gbxcule"
description: "Fast Gameboy swarm RL harness entirely on a GPUs"
readmeQualityOk: true
url: "https://github.com/bkase/gbxcule"
language: "Python"
languages: ["Python"]
languagePcts: [93]
stars: 6
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-01-21T09:16:18Z"
lastCommitAt: "2026-12-27T21:51:08Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 70
undervaluedScore: 65
maintainers: ["bkase"]
openGraphImageUrl: "https://opengraph.githubassets.com/522443dacb7a33f132477377076ee1a1832e471096cbb86defb6272db869fc67/bkase/gbxcule"
---

# GBxCuLE

**[Play Haunted Neural Red at ghostcart.bkase.app](https://ghostcart.bkase.app/)**.
Bring your own US Pokémon Red ROM. The patch runs in your browser.
Watch the cartridge play, then hold SELECT to take over.

A high-throughput vectorized Game Boy emulator and reinforcement learning stack built in **Blood + Blackwell `sm_121` CUDA**, paired with a **Sharp SM83 neural compiler** that runs full Pokémon Red policies natively on a 1989 Game Boy cartridge.

- **147,850 SPS / 3.55M emulated FPS** live on Pokémon Red across **32,768 parallel Game Boys** on a single NVIDIA DGX Spark GB10 GPU (**90,838 SPS / 2.18M FPS** on a diverged 6-map battle mix).
- **140,403 SPS / 3.37M FPS** full end-to-end **Zero-PyTorch Native Blood+CUDA PPO** training (2.69–3.16× faster isolated PPO loop, 2.5× lower memory, zero Python/PyTorch runtime dependencies).
- **396,828 FPS** on **pure Blood CPU** (92.5× over the original Warp CPU backend).
- **Pokémon Red beaten through the Hall of Fame (`$D5A2 = 1`) three ways**:
  1.
