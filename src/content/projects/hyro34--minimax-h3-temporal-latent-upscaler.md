---
repo: "HyRo34/Minimax-H3-Temporal-Latent-Upscaler"
name: "Minimax-H3-Temporal-Latent-Upscaler"
description: "Adaptive latent-space temporal repair and joint spatial upscaling for MiniMax H3 in ComfyUI."
readmeQualityOk: true
url: "https://github.com/HyRo34/Minimax-H3-Temporal-Latent-Upscaler"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 79
forks: 4
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-21T03:22:22Z"
lastCommitAt: "2026-12-22T20:23:02Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 68
undervaluedScore: 16
maintainers: ["HyRo34"]
openGraphImageUrl: "https://opengraph.githubassets.com/e0507720c945babee73df20a2a078ca98117e870e49a2300f44272529d827cba/HyRo34/Minimax-H3-Temporal-Latent-Upscaler"
---

# MiniMax H3 Temporal Upscaler (De-Smear / De-Rope) · v3.0

A standalone ComfyUI node pack and fine-tuned native **`4x` temporal latent upscaler (V3)** for **MiniMax H3**.

MiniMax H3 compresses video `4x` in time inside its 3D VAE, causing fast limbs, spinning weapons, skateboards, flips, and camera pans to smear or rope into ghost trails. This node pack repairs fast motion **directly in latent space** while keeping static backgrounds sharp, preserving arbitrary aspect ratios (`16:9`, `9:16`, `1:1`), and keeping Pass-1 stereo audio lip-sync locked.

---

## V3 Showcase (Before vs After)

Click any looping preview to inspect the full-resolution comparison still, or download the side-by-side MP4 with stereo audio.

### 1. Live-Action Skateboard Kickflip (`16:9` · `4x` De-Smear + `1344x768` HD)

[Watch / Download MP4 with audio](https://github.com/HyRo34/Minimax-H3-Temporal-Latent-Upscaler/blob/HEAD/demos/v3_demo_kickflip.mp4?raw=1) · [Full-res still](https://github.com/HyRo34/Minimax-H3-Temporal-Latent-Upscaler/blob/HEAD/assets/v3_demo_kickflip_still.jpg)
