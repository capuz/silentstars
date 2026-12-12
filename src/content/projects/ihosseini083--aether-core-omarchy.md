---
repo: "IHosseini083/aether-core-omarchy"
name: "aether-core-omarchy"
description: "An Omarchy status bar widget and popup panel for controlling the Aether tunnel — a userspace Cloudflare WARP client built by CluvexStudio for heavily censored networks."
readmeQualityOk: true
url: "https://github.com/IHosseini083/aether-core-omarchy"
language: "QML"
languages: ["QML", "Shell"]
languagePcts: [42, 39]
topics: ["masque", "omarchy-plugin", "warp"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-09-17T08:29:06Z"
lastCommitAt: "2026-12-12T18:54:49Z"
lastReleaseAt: "2026-12-12T18:50:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 84
undervaluedScore: 37
maintainers: ["IHosseini083"]
openGraphImageUrl: "https://opengraph.githubassets.com/a07a4c1cbfe75b5bb75926f6fcd0f0febde0a7a64ce82b6e33a4ca48acf6da13/IHosseini083/aether-core-omarchy"
---

# Aether — Omarchy Shell Plugin

An [Omarchy](https://omarchy.org/) status bar widget and control panel for [Aether](https://github.com/CluvexStudio/Aether), a userspace Cloudflare WARP and circumvention tunnel by [CluvexStudio](https://github.com/CluvexStudio).

Manage your tunnel, switch transports, enroll Cloudflare Zero Trust teams, route system-wide traffic via [Zeptun](https://github.com/Noisemux/zeptun), and inspect live logs directly from your Omarchy bar — with no root required for normal proxy use.

> Written and maintained by **iliya** as an independent companion plugin (not affiliated with CluvexStudio). Ships verified support for **Aether Core v2.5.0** and **Zeptun v1.1.3**.

---

## Quick Start

### 1. Install the plugin

```sh
omarchy plugin add https://github.com/IHosseini083/aether-core-omarchy.git --enable
```

The shield icon appears in the right section of your bar (move it anytime with `omarchy bar move cluvex.aether --section <left|center|right>`).
