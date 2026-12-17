---
repo: "wpexpertinbd/BHAI"
name: "BHAI"
description: "Free, open-source local AI chat and coding agent for macOS, Windows and Linux — the model runs on your computer, every step approved."
readmeQualityOk: true
url: "https://github.com/wpexpertinbd/BHAI"
homepage: "https://www.biswashost.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [78]
topics: ["ai", "coding-agent", "linux", "llama-cpp", "llm", "local-ai", "macos", "tauri", "windows"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-12-12T03:20:36Z"
lastCommitAt: "2026-12-17T11:26:15Z"
lastReleaseAt: "2026-12-17T10:47:35Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 49
maintainers: ["wpexpertinbd"]
openGraphImageUrl: "https://opengraph.githubassets.com/2ae07bc385e08d8ddaab771d67d9116e9830d66ea54dac1d1e38b32f2270acf8/wpexpertinbd/BHAI"
---

A free, open-source <b>local AI chat and coding agent</b> for <b>macOS, Windows and Linux</b>.<br>
  The model runs on your own computer — chat with it, or let it read, edit and test a project folder,<br>
  with every step shown and approved. No account, no cloud, no telemetry.

---

## 📦 Downloads

Everything is on the [**latest release**](https://github.com/wpexpertinbd/BHAI/releases/latest).

| OS | File | Notes |
|----|------|-------|
| 🍎 **macOS** 13.3+, Apple silicon | `BHAI-x.x.x.pkg` (or `.dmg`) | Not notarised — see [first launch](#-first-launch) |
| 🪟 **Windows** 10/11, x64 (runs on Arm too) | `BHAI-x.x.x-setup.exe` | Installs for your user only, no admin needed |
| 🐧 **Linux** x86_64 / arm64 | `bhai_x.x.x_amd64.deb` / `_arm64.deb`, or `.AppImage` | Ubuntu 22.04+, Debian 12+ or similar |

The GPU is used where there is one: Metal on a Mac, Vulkan on Windows and Linux (no Vulkan driver = the CPU,
slower but it works). A local model needs memory: pick one clearly smaller than your RAM (a 35B "A3B" model
at 3-bit runs well on 24 GB; a 1–4B model runs on almost anything).
