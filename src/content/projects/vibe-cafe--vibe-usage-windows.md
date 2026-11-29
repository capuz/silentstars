---
repo: "vibe-cafe/vibe-usage-windows"
name: "vibe-usage-windows"
description: "Vibe Usage App (Windows)"
originalDescription: "Vibe Usage App (Windows)"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/vibe-cafe/vibe-usage-windows"
homepage: "https://vibecafe.ai/usage"
language: "Rust"
languages: ["Rust", "C#"]
languagePcts: [45, 28]
stars: 28
forks: 7
openIssues: 13
closedIssues: 21
watchers: 1
contributors: 7
recentReleases: 4
createdAt: "2026-07-06T05:54:32Z"
lastCommitAt: "2026-11-29T12:20:32Z"
lastReleaseAt: "2026-09-27T02:28:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 92
undervaluedScore: 49
maintainers: ["sudoHG"]
openGraphImageUrl: "https://opengraph.githubassets.com/0dde07123d2b79f09afdf5a4f9d0af046b7e0fe839d40ee3a0e74fdd3f09a6a7/vibe-cafe/vibe-usage-windows"
---

# Vibe Usage

A Windows app that automatically tracks token usage and costs for AI programming tools. The app runs resident in the system tray, and the data it syncs by default can be viewed at [vibefriends.com/usage](https://vibefriends.com/usage).

## Download

Download `VibeUsage-x.y.z-Windows-Setup.exe` from [Releases](https://github.com/vibe-cafe/vibe-usage-windows/releases/latest) and run it (per-user installation, no administrator privileges required; the installer automatically downloads WebView2 if it is missing).

**If you see "Windows protected your PC" during the first installation, click "More info" → "Run anyway".** This is because the installer currently lacks a signature recognized by Windows, so it shows "Unknown publisher". Until it is replaced with a Windows-trusted signature, this prompt will appear the first time you run the installer after downloading it from the web.

## Configuration

Local subscription quotas can be used without a Vibe Usage account. If you also need cross-device token/cost statistics:
