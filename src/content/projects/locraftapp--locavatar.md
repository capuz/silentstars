---
repo: "locraftapp/locavatar"
name: "locavatar"
description: "Real-time local AI avatars, powered by Vidu S3/ SenseNova-Realita (H3)/Pi H3. Runs on your device. Supports Linux, Windows, and macOS."
readmeQualityOk: true
url: "https://github.com/locraftapp/locavatar"
homepage: "https://locraft.app/en/locavatar/"
language: "C++"
languages: ["C++", "Python", "Cuda"]
languagePcts: [42, 28, 25]
topics: ["live-avatar", "vidu-s3", "h3", "minmax-h3", "realtime", "sensenova-realita", "wearact", "videocharacterswap"]
stars: 289
forks: 63
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 5
recentReleases: 0
createdAt: "2026-12-09T02:31:37Z"
lastCommitAt: "2026-12-16T14:44:14Z"
status: "newborn"
tags: []
healthScore: 90
undervaluedScore: 26
maintainers: ["amadeuzou"]
openGraphImageUrl: "https://opengraph.githubassets.com/0806bee9be76bedd6dbe0d8cb8800fd343b0630f266938661a0f98d2c9df7ec9/locraftapp/locavatar"
---

# LocAvatar

**Local video generation · S3 and H3 voice avatars, WearAct virtual try-on and Loxi-Edit character swap**

**English** | [简体中文](https://github.com/locraftapp/locavatar/blob/HEAD/README.zh-CN.md)

---

## Why LocAvatar?

**LocAvatar** brings the entire real-time voice-to-video interactive avatar stack onto a **single local NVIDIA GPU** — with native C++20/CUDA engines for both **Vidu S3** and **SenseNova-Realita V1.0 (MiniMax-H3)**:

- **100% Local & Privacy-Preserving**: Silero VAD, SenseVoice-Small-INT8 (ASR), MOSS-TTS-Nano-100M (TTS + zero-shot voice cloning), video generation (**Vidu S3** or **SenseNova-Realita H3**), and 2×/4× **NanoVSR** super-resolution all run locally.
- **Above Real-Time Generation**: Up to **40.66 fps** (`384×2 → 768×1280`) and **29.7 fps** (`480×2 → 960×1280` streaming) with Vidu S3, and **29.0 fps** (`480×640` 1×) / **27.6 fps** (`384` Sol-24L VAE) with SenseNova-Realita H3 on a single RTX 5090; **24.57–26.68 fps** (`288×2` / `288` Vidu S3) and **21.5 fps** (`288` Sol-24L Realita H3) on a single RTX 4090.
