---
repo: "avik-goon/driftless"
name: "driftless"
description: "An open-source tool that streams audio from a Linux PC to a mobile device over IP. Connect your phone to the PC, plug in or pair your headphones with the phone, and listen to your computer's audio wirelessly. It's handy when your PC has no Bluetooth or a faulty audio jack, or when you want to move around without being tied to your desk."
readmeQualityOk: true
url: "https://github.com/avik-goon/driftless"
homepage: "https://avik-goon.github.io/driftless/"
language: "Kotlin"
languages: ["Kotlin", "C++"]
languagePcts: [49, 44]
topics: ["android", "audio-streaming", "audiorelay-alternative", "linux", "low-latency", "opus", "pipewire", "pulseaudio", "tailscale"]
stars: 6
forks: 1
openIssues: 5
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 7
createdAt: "2026-12-28T06:32:27Z"
lastCommitAt: "2027-01-02T10:38:07Z"
lastReleaseAt: "2027-01-02T10:41:35Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 59
undervaluedScore: 29
maintainers: ["avik-matrix"]
openGraphImageUrl: "https://opengraph.githubassets.com/21b25f234c903cf004e56f511700fc885950c63c11ba8febc7633127e9a372e5/avik-goon/driftless"
---

# Driftless — Zero-Lag Wi-Fi & Tailscale PC-to-Android Audio Bridge (Windows & Linux)

**An open-source AudioRelay alternative for Windows & Linux: stream Windows 10/11 (WASAPI) and Ubuntu/Debian (PipeWire/PulseAudio) sound to your Android phone over Wi-Fi or Tailscale with sub-25 ms latency—and use your phone as a wireless microphone without dropping Bluetooth headphones into mono HFP.** *(macOS sender support is planned next.)*

Driftless replaces flaky PC Bluetooth stacks, broken audio jacks, and range limits with a custom **C++20 + Opus + Oboe/AAudio** binary UDP bridge built around a strict **Drop-Over-Delay** policy: stale packets are dropped immediately instead of building up audio lag.

> **Website:** Visit [**avik-goon.github.io/driftless**](https://avik-goon.github.io/driftless/) for the visual overview, quick-start installer commands, and comparison guide.

---

## Download Latest Release (`v1.4.0`)

Grab the prebuilt installers directly from [**GitHub Releases (`v1.4.0`)**](https://github.com/avik-goon/driftless/releases/tag/v1.4.0):
