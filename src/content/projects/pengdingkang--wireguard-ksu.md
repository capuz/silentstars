---
repo: "PengDingkang/WireGuard-KSU"
name: "WireGuard-KSU"
description: "Use WireGuard on Android device via Magisk/KernelSU/APatch"
readmeQualityOk: true
url: "https://github.com/PengDingkang/WireGuard-KSU"
language: "Shell"
languages: ["Shell", "HTML"]
languagePcts: [67, 26]
stars: 12
forks: 3
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 3
recentReleases: 2
createdAt: "2026-04-19T06:33:13Z"
lastCommitAt: "2026-12-29T13:47:57Z"
lastReleaseAt: "2026-11-26T17:16:33Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 42
maintainers: ["PengDingkang", "Hamster-Prime", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/72eb19b912ad5939db1f81f873589654a3c32ec52795d2b0d55d834ef1c5b929/PengDingkang/WireGuard-KSU"
---

[简体中文](https://github.com/PengDingkang/WireGuard-KSU/blob/HEAD/README_CN.md) | **English** | [Русский](https://github.com/PengDingkang/WireGuard-KSU/blob/HEAD/README_RU.md)

# WireGuard-KSU

Manage kernel-based WireGuard VPN on Android with the built-in KernelSU/APatch WebUI.

## v1.2.0 upgrade note: shell command mounting is disabled by default

**When upgrading from a version that did not save a mount preference, command mounting will be disabled by default and the change takes effect after reboot.**
The `wg` and `wgksu` short commands may no longer be available in the terminal. Tunnels, WebUI, boot auto-start, and existing configurations are not affected.

| State before installation or upgrade | Mount setting afterward |
| --- | --- |
| Fresh install | Disabled |
| Older version with no saved mount preference | Disabled, even if it mounted commands automatically |
| A mount preference was saved | The previous enabled/disabled choice is preserved |
