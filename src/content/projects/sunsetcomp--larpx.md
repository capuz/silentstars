---
repo: "sunsetcomp/LarpX"
name: "LarpX"
description: "LarpX Next — GTA VI Recomp launcher built with Rust + Tauri 2 + TypeScript (WebView2): AI chat, general online chat, tweaks, overlay and auto-updates. Please subscribe to our Fluxer community: https://fluxer.gg/lwgea7Sl"
readmeQualityOk: true
url: "https://github.com/sunsetcomp/LarpX"
homepage: "https://sunsetcomp.github.io/LarpX/"
language: "TypeScript"
languages: ["TypeScript", "Rust"]
languagePcts: [53, 25]
topics: ["fps", "game-launcher", "larpcity", "launcher", "powershell", "shader-cache", "wpf"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-12-10T11:28:32Z"
lastCommitAt: "2026-12-17T10:20:03Z"
lastReleaseAt: "2026-12-14T09:39:31Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 57
maintainers: ["sunsetcomp"]
openGraphImageUrl: "https://opengraph.githubassets.com/36d67c67be017fc2c27a9cb60b7d9a591edbefb0c45977eda9acccab2d83dba4/sunsetcomp/LarpX"
discussionCount: 5
---

# LarpX Next 3.7.0

**⭐ Enjoying LarpX Next? Please give the repository a star on GitHub — it helps the project grow!**

**💜 Please subscribe to our Fluxer community — updates, support and all news are posted there! It really helps the project grow.**

**LarpX Next** is a modern launcher for GTA VI Recomp (an unofficial PC recompilation project) built with **Rust + Tauri 2 + TypeScript (Vite) + WebView2**. One lightweight exe: game and runner launching, performance tuning, an AI assistant, a general online chat and auto-updates.

## Languages & Tech Stack
- **Rust** — native Tauri 2 backend (`launcher/src-tauri/src/*.rs`): runner launching, game and port discovery, tweaks, diagnostics, networking, MQTT client, auto-updates. ~3,500 lines.
- **TypeScript** — the entire UI (`launcher/src/*.ts`: `main.ts`, `i18n.ts`, `overlay.ts`, `aiConfig.ts`). No frameworks. ~3,300 lines.
- **CSS** — Vice / Ember / Violet / Ice / Palette Studio themes and component styles.
- **HTML** — `index.html`, `overlay.html` (WebView2).
- **Node.js** — build scripts, translation checks and site statistics generation.
