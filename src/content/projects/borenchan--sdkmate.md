---
repo: "borenchan/sdkmate"
name: "sdkmate"
description: "🚀 A lightweight developer toolchain version manager with automatic project switching. Available as both a CLI and a native desktop app.    |    一个轻量级的开发工具链版本管理器，支持项目自动切换，同时提供 CLI 和原生桌面端。"
readmeQualityOk: true
url: "https://github.com/borenchan/sdkmate"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["full-stack", "rust", "sdk", "environment", "java", "maven", "node", "python", "version-manager", "ai"]
stars: 201
forks: 11
openIssues: 3
closedIssues: 38
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-01-22T07:32:03Z"
lastCommitAt: "2026-12-14T09:16:25Z"
lastReleaseAt: "2026-07-08T10:02:22Z"
status: "thriving"
tags: []
healthScore: 98
undervaluedScore: 37
maintainers: ["borenchan", "easoncheng1874"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1139617228/32e376ca-f2d8-40b7-812e-179b2c837fa7"
discussionCount: 2
---

---

## ✨ Core Advantages

> **One tool to replace nvm + jenv + pyenv + sdkman** — faster, safer, simpler, and more cross-platform.

### 🔥 Designed for full-stack developers

Switching between Java, Node.js, Python, Go, Maven and other SDK versions is the norm for full-stack devs — you used to need nvm, jenv, pyenv, sdkman, multiple script tools, each in its own silo. **sdkm does it all with one Rust binary.**

- **🟢 Portable, green**: single binary, no background service. sdkm's `HOME` is the executable's folder — copy it to a USB stick or another machine, config and installed SDKs come along. Drop existing JDK / Node / Python into the `store/` directory and sdkm discovers and manages them.
- **⚡ Three scopes, switch on demand**: global (`switch` symlink + config, shell hook rebuilds PATH on every Enter — **takes effect as soon as you press Enter after switching**; on Windows `WM_SETTINGCHANGE` lets open processes notice), project (`use` writes `.sdkm.toml`, shell hook auto-switches on entry, restores on leave), and temp (`use --shell`, current-terminal override) — all three supported by one mechanism, pick as needed.
