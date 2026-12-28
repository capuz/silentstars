---
repo: "vibe-cafe/vibe-usage"
name: "vibe-usage"
description: "Token usage statistics tool (CLI)"
originalDescription: "Token 使用量统计工具（CLI）"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/vibe-cafe/vibe-usage"
homepage: "https://vibefriends.com/usage"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["claude-code", "codex", "hermes"]
stars: 161
forks: 49
openIssues: 16
closedIssues: 95
watchers: 2
contributors: 31
recentReleases: 0
createdAt: "2026-02-24T09:38:12Z"
lastCommitAt: "2026-12-28T07:55:40Z"
lastReleaseAt: "2026-09-03T05:14:54Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 97
undervaluedScore: 41
maintainers: ["sudoHG", "park0er", "stephenlzc"]
openGraphImageUrl: "https://opengraph.githubassets.com/79a6b632d36d293e81b34cb00c57f713d6f3f64cfcc840611983632c22d96cb0/vibe-cafe/vibe-usage"
---

# vibe-usage

Track your AI coding tool token usage and sync to [VibeFriends](https://vibefriends.com).

## Quick Start

One command, nothing to configure:

```bash
npx @vibe-cafe/vibe-usage
```

On the first run it:
1. Opens [vibefriends.com/usage/device](https://vibefriends.com/usage/device) in your browser. Sign in, confirm the code shown in the terminal, and click “Confirm link” (「确认链接」). The key is saved to `~/.vibe-usage/config.json`.
2. Detects the AI coding tools installed on this machine
3. Uploads your usage history
4. Turns on background sync (every 30 minutes, starts at login). No prompt, nothing else to install.

Run the same command again any time to sync right now. To turn background sync off: `npx @vibe-cafe/vibe-usage daemon uninstall`. Add `--no-daemon` to the first run if you don't want the background service at all.

Prefer a menu-bar app? [Vibe Usage for Mac](https://github.com/vibe-cafe/vibe-usage-app) · [for Windows](https://github.com/vibe-cafe/vibe-usage-windows).
