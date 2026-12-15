---
repo: "klemensgc/modular-os"
name: "modular-os"
description: "modularOS: all your AI agents in one place. A Mac app by the notch for Claude Code and Codex, an Obsidian plugin, and Multiplayer to ask a teammate's agents."
readmeQualityOk: true
url: "https://github.com/klemensgc/modular-os"
homepage: "https://modularos.ai"
language: "Swift"
languages: ["Swift", "TypeScript"]
languagePcts: [46, 44]
topics: ["knowledge-base", "obsidian-plugin", "claude-code", "local-first", "mcp-server", "ai-agents", "codex", "macos", "multiplayer", "swift"]
stars: 105
forks: 5
openIssues: 0
closedIssues: 2
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2026-04-05T10:20:43Z"
lastCommitAt: "2026-12-15T12:00:00Z"
lastReleaseAt: "2026-04-09T08:42:06Z"
status: "thriving"
tags: []
healthScore: 73
undervaluedScore: 21
maintainers: ["klemensgc"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1201902918/c4882015-380a-4786-acf8-0c13b0be6406"
---

## Install

You need a Mac with Apple Silicon, macOS 14 or later, and Claude Code or Codex.

1. Download the signed, notarized `modularOS-X.Y.Z.dmg` from [Releases](https://github.com/klemensgc/modular-os/releases/latest).
2. Open it, drag modularOS to Applications and open the app.
3. Follow **Get started**: **Start modularOS**, **Connect your agents**, **Start your first agent**.

Nothing runs before you click **Start modularOS**. No hook is written before you click **Connect**: **Show changes**
shows them first, and **Undo** puts your old files back. After that the app updates itself from the releases here.

**Already in Obsidian?** With [BRAT](https://github.com/TfTHacker/obsidian42-brat), run **BRAT: Add a beta plugin**,
enter `klemensgc/modular-os` and turn on **Modular Context**. The plugin then installs the app of the same version.
A short window says so first: **OK** lets it go on, **Don't install** stops it.

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/klemensgc/modular-os/main/start.sh)"
```
