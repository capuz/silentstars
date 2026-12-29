---
repo: "oXnMe/steamfolio"
name: "steamfolio"
description: "Native GPU-accelerated Rust desktop app (GPUI) & MCP Server for organizing Steam game libraries"
originalDescription: "Native GPU-accelerated Rust desktop app (GPUI) & MCP Server for organizing Steam game libraries"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/oXnMe/steamfolio"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 23
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-23T04:31:27Z"
lastCommitAt: "2026-12-29T11:26:22Z"
lastReleaseAt: "2026-12-29T04:12:44Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 31
maintainers: ["oXnMe"]
openGraphImageUrl: "https://opengraph.githubassets.com/089434118ab1962fdd5714609d6f729207aaf95ffa7ad95ffccc42581dafb008/oXnMe/steamfolio"
---

A multi-dimensional automatic classification desktop app and MCP Server for large Steam game libraries<br/>
  Built with Rust and <a href="https://github.com/zed-industries/gpui">GPUI</a>, supports macOS (Apple Silicon) and Windows (x64)

---

## Feature Overview

- **Reads the complete game library from multiple sources, with incremental tracking:** Combines local Steam files (`appinfo.vdf` with the v42 sharded cache, `packageinfo.vdf`, `localconfig.vdf`, `libraryfolders.vdf`, `appmanifest_*.acf`, `cloud-storage-namespace-1.json`, `shortcuts.vdf`), the Steam Web API, and public community lists to accurately identify installed, hidden, delisted, and uninstalled family-shared and non-Steam entries. Automatically filters out unowned history such as trials, free weekends, and expired subscriptions. Each rescan compares against the previous snapshot to mark newly added games as "New this scan". Supports automatic detection and manual browsing to select the Steam directory.
