---
repo: "pynickle/semantic-release-minecraft"
name: "semantic-release-minecraft"
description: "🪄 Automated Release For Minecraft Project"
readmeQualityOk: true
url: "https://github.com/pynickle/semantic-release-minecraft"
homepage: "https://www.npmjs.com/package/semantic-release-minecraft"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["curseforge", "minecraft", "modrinth", "semantic-release", "semantic-release-plugin"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2025-10-18T10:13:24Z"
lastCommitAt: "2026-12-17T05:31:44Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 83
undervaluedScore: 58
maintainers: ["pynickle", "semantic-release-bot", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0d0360c295ef0d6d31979481ee6df65b7e8d4b3320f40fdb515fdc554eb1d1d0/pynickle/semantic-release-minecraft"
---

# Semantic Release Minecraft

Automate your Minecraft project release process with deep integration into Semantic Release!

## ✨Features

- Comprehensive configuration options put everything under your control.
- Use Semantic Release to automatically generate release notes for your project and avoid manual effort.
- Dual-platform support for CurseForge and Modrinth.
- Use strategy configurations for convenient multiple deployments. (e.g., Architectury and other multi-loader projects)

## 🚀Getting Started

You can install the package via npm:

```shell
npm install --save-dev semantic-release-minecraft
```

## ⚙️Configuration

The plugin configuration is passed via semantic-release's config (e.g., `.releaserc.json`). Below is a detailed explanation of the configuration options, grouped by scope.

If you don't want to read through the lengthy configuration introduction below, you can jump to the [Configuration Reference](#%EF%B8%8Fconfiguration-reference) to check out some practical configurations.

---

### 🛠️ CI Secret Configuration

For Modrinth and CurseForge API token configuration, you can set them via environment variables in tools like GitHub Actions:
