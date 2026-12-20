---
repo: "cpfriend1721994/zalos"
name: "zalos"
description: "A high-performance, ultra-lightweight native Zalo desktop client for Linux"
readmeQualityOk: true
url: "https://github.com/cpfriend1721994/zalos"
homepage: "https://zalos.pages.dev"
language: "C++"
languages: ["C++", "QML"]
languagePcts: [74, 24]
topics: ["zalo", "appimage", "native-app", "vietnam", "vietnamese", "zalo-linux", "zalo-personal", "zalo-on-linux", "linux", "linux-desktop"]
stars: 65
forks: 23
openIssues: 0
closedIssues: 70
watchers: 1
contributors: 7
recentReleases: 10
createdAt: "2026-10-31T11:20:34Z"
lastCommitAt: "2026-12-20T09:40:35Z"
lastReleaseAt: "2026-11-15T12:54:15Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 46
maintainers: ["cpfriend1721994", "Coolllyn", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/868cc69fd8358be22f3649dd786b4a929d37e38fd96b56d6d07ebf7203a5d34f/cpfriend1721994/zalos"
---

# Zalos

**High-performance, ultra-lightweight native Qt 6 client for Zalo on Linux**

[English](https://github.com/cpfriend1721994/zalos/blob/HEAD/README.md) | [Tiếng Việt](https://github.com/cpfriend1721994/zalos/blob/HEAD/README.vi.md) | [Website](https://zalos.pages.dev/)

---

## 📖 Overview

**Zalos** is an open-source native Linux client for Zalo, built with C++20 and Qt 6 QML
with a lean, purpose-built architecture:

- **Self-contained & lightweight:** Compact packages (`~27 MB` `.deb` / `.rpm` / `.pkg.tar.zst`, `~41 MB` `AppImage`) bundling their own Qt 6.12.1 LTS runtime with QML AOT compilation, so no system Qt is needed on any distribution, plus minimal memory footprint (~40–65 MB RAM, saving over 90% compared to 450–1,800+ MB on Electron wrappers).
- **High performance:** Instant startup (<0.5s), C++ AOT-compiled Qt Quick UI (`-DZALOS_QML_AOT=ON`), full color emojis (bundled CBDT fallback) & `MultiEffect` rounded masks/blur, software renderer by default with optional GPU acceleration, multi-threaded C++ cryptographic decoding, and built-in slim FFmpeg 9.0.2 LGPL playback (H.264/AAC/MP3).
