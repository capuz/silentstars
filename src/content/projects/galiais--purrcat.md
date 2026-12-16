---
repo: "GALIAIS/PurrCat"
name: "PurrCat"
description: "Android workstation integrating Codex, Claude Code, and Antigravity CLI, providing a local Linux workspace, terminal, and SSH."
originalDescription: "Android工作站，集成 Codex、Claude Code 和 Antigravity CLI，提供本地 Linux 工作区、终端和 SSH。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/GALIAIS/PurrCat"
language: "Kotlin"
languages: ["Kotlin", "JavaScript"]
languagePcts: [70, 26]
topics: ["ai-coding-assistant", "android", "antigravity-cli", "claude-code", "codex", "jetpack-compose", "kotlin", "proot", "ssh"]
stars: 18
forks: 4
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 2
recentReleases: 8
createdAt: "2026-11-25T01:16:30Z"
lastCommitAt: "2026-12-16T16:41:08Z"
lastReleaseAt: "2026-12-16T03:53:15Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 93
undervaluedScore: 55
maintainers: ["GALIAIS"]
openGraphImageUrl: "https://opengraph.githubassets.com/d1e960821f6efe06501a0f366e21721a1e75541446b1efccb9cef53101d9e0d2/GALIAIS/PurrCat"
---

Local Ubuntu 24.04 &nbsp;·&nbsp; Android 9 and above &nbsp;·&nbsp; ARM64 &nbsp;·&nbsp; Root-free mode supported

  &nbsp; · &nbsp; <a href="#快速开始">Quick Start</a>
  &nbsp; · &nbsp; <a href="docs/building.md">Build Guide</a>
  &nbsp; · &nbsp; <a href="https://github.com/GALIAIS/PurrCat/issues">Report Issues</a>

## Quick Start

1. **Install the app**　Download the file ending in `arm64-v8a.apk` from the [releases page](https://github.com/GALIAIS/PurrCat/releases/latest). The `.sha256` file with the same name is used to verify the downloaded content.
2. **Start Ubuntu**　When opening for the first time, select "Root-free mode". The app extracts and starts the local environment from the installation package.
3. **Install agents as needed**　Click "Select install" on the session home page, or open "Settings → Agent Management". Only install the agents you need. Pi, OpenCode, and OMP are installed via npm.
4. **Connect a model**　Open "Settings → Agent Management" to complete account authorization. When using an API key, enter the service address, key, and model under "Settings → Providers".
5. **Open a project**　Create a new session and select the project directory, agent, and model.
