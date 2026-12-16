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
stars: 155
forks: 45
openIssues: 20
closedIssues: 73
watchers: 2
contributors: 29
recentReleases: 0
createdAt: "2026-02-24T09:38:12Z"
lastCommitAt: "2026-12-16T01:06:08Z"
lastReleaseAt: "2026-09-03T05:14:54Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 95
undervaluedScore: 39
maintainers: ["sudoHG", "bluemoon-o2", "park0er"]
openGraphImageUrl: "https://opengraph.githubassets.com/7255154720c151084cc37a6cdb5ec0c1cc8282f59cf411ab89a4f786e09e278f/vibe-cafe/vibe-usage"
---

# vibe-usage

Track your AI coding tool token usage and sync to [VibeFriends](https://vibefriends.com).

## Quick Start

One command, nothing to configure:

```bash
npx @vibe-cafe/vibe-usage
```

On the first run it:
1. Opens [vibefriends.com/usage/device](https://vibefriends.com/usage/device) in your browser — sign in, confirm the code shown in the terminal, click 「确认链接」; the key is saved to `~/.vibe-usage/config.json`
2. Detects the AI coding tools installed on this machine
3. Uploads your usage history
4. Turns on background sync (every 30 minutes, starts at login) — no prompt, nothing else to install

Run the same command again any time to sync right now. To turn background sync off: `npx @vibe-cafe/vibe-usage daemon uninstall`. Add `--no-daemon` to the first run if you don't want the background service at all.

Prefer a menu-bar app? [Vibe Usage for Mac](https://github.com/vibe-cafe/vibe-usage-app) · [for Windows](https://github.com/vibe-cafe/vibe-usage-windows).
