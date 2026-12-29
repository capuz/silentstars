---
repo: "Giovagni/chrome-oclp-gpu-fix"
name: "chrome-oclp-gpu-fix"
description: "Fix Chrome and Brave (Chromium 152+) hardware acceleration — WebGL, GPU compositing, video — on OpenCore Legacy Patcher Intel Macs (MacBook Pro, MacBook Air, Mac mini, iMac) with Haswell/Broadwell graphics. Re-enables ANGLE Metal on macOS Sonoma/Sequoia."
readmeQualityOk: true
url: "https://github.com/Giovagni/chrome-oclp-gpu-fix"
language: "Shell"
languages: ["Shell", "Objective-C"]
languagePcts: [45, 39]
topics: ["angle", "broadwell", "chrome", "chromium", "gpu-acceleration", "hardware-acceleration", "haswell", "macbook-pro", "macos", "macos-sequoia"]
stars: 8
forks: 1
openIssues: 0
closedIssues: 2
watchers: 3
contributors: 1
recentReleases: 3
createdAt: "2026-12-26T15:25:46Z"
lastCommitAt: "2026-12-29T11:57:12Z"
lastReleaseAt: "2026-12-26T18:42:05Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 31
maintainers: ["Giovagni"]
openGraphImageUrl: "https://opengraph.githubassets.com/e8fca6c50f79681f251b098bc505d7b23fbbc4addf5f564230ef6bca029cb3cf/Giovagni/chrome-oclp-gpu-fix"
---

# chrome-oclp-gpu-fix

**Brings back GPU acceleration in Google Chrome and Brave on Intel Macs running macOS through [OpenCore Legacy Patcher](https://github.com/dortania/OpenCore-Legacy-Patcher).**

Since Chromium 152, on Haswell/Broadwell Macs (Intel Iris / HD Graphics) `chrome://gpu` shows
*"Software only, hardware acceleration disabled"*: WebGL off, video and scrolling on the CPU, fans spinning.
This patch makes everything **Hardware accelerated** again. On a MacBook Pro 2013, CPU use on an animated page dropped from 160% to 32%.

## Install

You need an Intel Mac and the browser in `/Applications`. Open **Terminal** and run:

```bash
# 1. Apple's command line tools (one time; confirm the popup)
xcode-select --install

# 2. Download and install
git clone https://github.com/Giovagni/chrome-oclp-gpu-fix.git ~/chrome-oclp-gpu-fix
cd ~/chrome-oclp-gpu-fix && ./scripts/install.sh
```

3. Quit the browser with **Cmd+Q** and reopen it.
4. Open `chrome://gpu` (or `brave://gpu`): the lines should say **Hardware accelerated**.

The patch re-applies itself automatically when Chrome or Brave update.
