---
repo: "yes999zc/home-mate"
name: "home-mate"
description: "Home Mate (XiaoRui / 小瑞): Pure-Rust edge voice brain, Vue 3 console, Full-Duplex S2S, DisplayImage, wake arbitration, Web-OTA & R1 standalone companion for Linux, ESP32-S3 & Android gateways"
readmeQualityOk: true
url: "https://github.com/yes999zc/home-mate"
homepage: "https://harness.fan"
language: "Rust"
languages: ["Rust"]
languagePcts: [80]
topics: ["echo-dot", "home-assistant", "local-ai", "on-device-ai", "rust", "sherpa-onnx", "silero-vad", "smart-speaker", "voice-assistant", "xiaomi-lx06"]
stars: 132
forks: 17
openIssues: 0
closedIssues: 11
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-22T11:47:22Z"
lastCommitAt: "2026-12-07T12:35:00Z"
lastReleaseAt: "2026-12-01T06:06:33Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 90
undervaluedScore: 37
maintainers: ["yes999zc"]
openGraphImageUrl: "https://opengraph.githubassets.com/eb1c7b030371485fe5ed83424c3e12fe521435561bcc4db1714c40382eba7411/yes999zc/home-mate"
---

---

## 1. Project Overview

**Home Mate (小瑞)** is the pure-Rust successor to [rui (小瑞)](https://github.com/yes999zc/rui), built around a three-layer sovereign household voice architecture:

- **Sovereign Edge Brain (`hm-core`)**: Runs **100% on-speaker** inside ARM64 smart speakers (Echo Dot 2, 256 MB Xiaomi LX06) or unrooted Phicomm R1 / spare Android devices (`companion/android-core/`), and also runs as a **multi-room Docker hub** on a NAS or home server (`linux/amd64` + `linux/arm64`).
- **Multi-Gateway Isolation (`Northbound Protocol v2`)**: A single `hm-core` concurrently manages heterogeneous Linux, ESP32-S3, and Android endpoints with isolated sessions, per-hardware-family wake-word sensitivity, per-device audio EQ, and multi-room wake arbitration.
- **Household Master Brain Delegation (`Master Brain`)**: Fast everyday turns (wake, Q&A, music, stories, reminders, closed-loop Home Assistant control) stay at the edge; long-horizon research, briefings, and fleet checks delegate asynchronously to an optional Household Master Agent without blocking voice turns.
