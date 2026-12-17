---
repo: "allenguarnes/droiduin"
name: "droiduin"
description: "Run Android apps natively on Linux (Wayland)"
readmeQualityOk: true
url: "https://github.com/allenguarnes/droiduin"
homepage: "https://droiduin.com"
language: "Java"
languages: ["Java", "Rust"]
languagePcts: [69, 26]
topics: ["android", "linux", "wayland"]
stars: 22
forks: 3
openIssues: 2
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 9
createdAt: "2026-11-23T23:59:21Z"
lastCommitAt: "2026-12-17T11:16:15Z"
lastReleaseAt: "2026-12-17T08:12:58Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 80
undervaluedScore: 48
maintainers: ["allenguarnes"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1469445022/c421f4a4-e011-4f7d-ae80-a17a8f34caf9"
fundingLinks: ["GITHUB:https://github.com/allenguarnes", "BUY_ME_A_COFFEE:https://buymeacoffee.com/allenguarnes"]
---

Droiduin runs Android apps (`.apk` files) directly on your Linux desktop. Each app gets its own window, its own entry in your app menu and its own icon in your taskbar. There is no virtual machine, no Android system running in the background and no container to start first. Droiduin converts each app once, when you install it, so after that it starts as quickly as any other desktop program.

> **Warning**
>
> **Droiduin is in early development.** It runs many real apps, but expect bugs, missing features and apps that don't start yet. Updates can change how things work, so back up app data you can't afford to lose. The app sandbox hasn't had an outside security review: don't rely on it to contain apps you don't trust. [Bug reports](#reporting-a-problem) are very welcome.

## Why Droiduin?

Most ways to run Android apps on Linux run a whole Android phone inside your computer and show its screen in a window. Droiduin rebuilds only the part of Android that apps talk to, and connects it straight to your desktop. An app under Droiduin:
