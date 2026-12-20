---
repo: "promptadvisers/hover"
name: "hover"
description: "Hover: floating voice and desktop controller for macOS and Windows with a native Rust safety gate"
readmeQualityOk: true
url: "https://github.com/promptadvisers/hover"
language: "Rust"
languages: ["Rust", "JavaScript"]
languagePcts: [63, 24]
stars: 67
forks: 25
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2026-12-18T05:39:24Z"
lastCommitAt: "2026-12-20T14:35:22Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 28
maintainers: ["promptadvisers", "jayleaton", "MatthewSnow2"]
openGraphImageUrl: "https://opengraph.githubassets.com/ff50a987b72f96ca53229167d38f1e21339e91ff9f83417674f8e06d41e02958/promptadvisers/hover"
---

Hover finds the button, checks the action and shows you what changed.</p>

Hover is an [open-source](https://github.com/promptadvisers/hover/blob/HEAD/LICENSE) assistant that floats above your apps. Use it to open tabs, click controls, type, research a topic or make an image. You can use an existing subscription, connect an API or run a model on your computer.

## Quick start

**Start on macOS 14 or later** for desktop control. Windows is experimental. On Linux, [opt into the Hyprland preview](https://github.com/promptadvisers/hover/blob/HEAD/docs/LINUX.md#setup-on-hyprland) with `HOVER_HYPRLAND_CONTROL=1 npm run dev`. [Compare platforms](#status-at-a-glance).

### 1. Build from source

Install **Node.js 24+** and **Rust 1.95+** with rustup. On macOS, install Xcode Command Line Tools with `xcode-select --install`. On Windows, install MSVC Build Tools, the Windows SDK and WebView2. Linux users should follow the [Linux guide](https://github.com/promptadvisers/hover/blob/HEAD/docs/LINUX.md).

Run this in Terminal or PowerShell. Allow 5 to 10 minutes and about 4 GB of disk space for the first build.
