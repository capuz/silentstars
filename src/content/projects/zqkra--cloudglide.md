---
repo: "zqkra/cloudglide"
name: "cloudglide"
description: "Native macOS voice-first, model-agnostic desktop assistant in Swift 6 + Metal"
readmeQualityOk: true
url: "https://github.com/zqkra/cloudglide"
language: "Swift"
languages: ["Swift"]
languagePcts: [98]
stars: 39
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-12-15T06:22:34Z"
lastCommitAt: "2026-12-16T02:08:25Z"
lastReleaseAt: "2026-12-16T01:28:35Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 39
maintainers: ["zqkra", "capy-ai[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0f673c9a1d529e1e056c76b644a228f38e126f7e3f30f89dd9b8f5a14c77cbe6/zqkra/cloudglide"
---

# Cloudglide

A native macOS assistant for Apple Silicon that lets you control your Mac by voice or text using the AI subscriptions you already pay for. Built in Swift 6 and Metal with on-device speech recognition.

## Installation

1. Download the Apple Silicon DMG from [the latest release](https://github.com/zqkra/cloudglide/releases/latest).
2. Open the disk image and drag **Cloudglide.app** into **Applications**. Starting with 0.6.0, you can also open the app on the disk image and choose **Install and Open**. To replace an older copy, quit it first, then drag the new app to Applications.
3. Launch Cloudglide from Applications and complete setup.
   - **Agent:** Use a detected subscription or choose **Configure manually** to connect an API key or local ACP agent.
   - **Permissions:** Grant Screen Recording, Accessibility, and Microphone access in System Settings.
   - **Voice:** Download **Cohere Transcribe 2 Nano** (default) or pick another supported local model. Voice models are downloaded on first run rather than bundled inside the DMG.
