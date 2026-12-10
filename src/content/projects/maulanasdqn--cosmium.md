---
repo: "maulanasdqn/cosmium"
name: "cosmium"
description: "A patched Chromium variant + Rust orchestration layer for stealth scraping inside containers."
readmeQualityOk: true
url: "https://github.com/maulanasdqn/cosmium"
homepage: "https://cosmium.zod.rs"
language: "Rust"
languages: ["Rust"]
languagePcts: [88]
stars: 6
forks: 0
openIssues: 4
closedIssues: 10
watchers: 0
contributors: 3
recentReleases: 4
createdAt: "2026-04-25T18:47:42Z"
lastCommitAt: "2026-12-10T15:58:15Z"
lastReleaseAt: "2026-12-09T16:06:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 91
undervaluedScore: 67
maintainers: ["maulanasdqn"]
openGraphImageUrl: "https://opengraph.githubassets.com/57ae2a2efa6e1bf57cab3ae449c7ff921149f81fdd3e4e33f128017ed2c77595/maulanasdqn/cosmium"
---

# cosmium

A patched Chromium variant + Rust orchestration layer for stealth scraping inside containers.

Cosmium exists to solve one specific problem: a Chromium binary that does **not** fingerprint as a containerized environment. Generic stealth tooling (patchright, undetected-chromedriver) handles automation-API tells like `navigator.webdriver` but cannot fix the *hardware-absence* tells that betray Docker — SwiftShader WebGL strings, empty `mediaDevices`, leaked Linux Client Hints under a Windows UA, Docker bridge IPs in WebRTC candidates, UTC timezone, missing fonts.

This repo ships:
