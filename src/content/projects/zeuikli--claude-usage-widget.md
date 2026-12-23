---
repo: "zeuikli/claude-usage-widget"
name: "claude-usage-widget"
description: "Scriptable widget that shows Claude Code usage, plan quotas, and session status on the iPhone home screen"
originalDescription: "把 Claude Code 用量、方案額度與 session 狀態放上 iPhone 主畫面的 Scriptable 小工具"
descriptionLang: "zh-Hant"
readmeQualityOk: true
url: "https://github.com/zeuikli/claude-usage-widget"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [49, 42]
topics: ["claude", "claude-code", "ios-widget", "iphone", "macos", "scriptable"]
stars: 16
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-26T15:00:40Z"
lastCommitAt: "2026-12-23T10:43:05Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 42
maintainers: ["zeuikli"]
openGraphImageUrl: "https://opengraph.githubassets.com/3e93320a77986070ec46000f2b2fdf6e38d50364146860921ea025ed6d537319/zeuikli/claude-usage-widget"
---

# Claude／Codex／Antigravity Usage Widget (iPhone Home Screen × Mac)

Shows the usage, plan quotas, and session status of Claude Code on your Mac (the Code tab in Claude Desktop and the terminal CLI) on iPhone home screen widgets. It also supports OpenAI Codex and Google Antigravity, each as a separate Scriptable script that reads its own data file (see the "Codex" and "Antigravity" sections). The data is generated on the Mac and sent to the phone via iCloud Drive, without passing through any third-party server.

```
Mac (every 5 minutes)                  iCloud Drive                   iPhone
Usage logs in ~/.claude/projects ─┐
Session state from Claude Desktop ─┼─▶ claude-usage.json ─▶ Scriptable widget
Plan quota from claude /usage    ─┤
Heartbeat (every minute)         ─┘
```

## Let Claude Set It Up Automatically (Recommended)

Open **Claude Code** on your Mac (the Code tab in Claude Desktop or the terminal `claude`) and paste this sentence:

> Please install https://github.com/zeuikli/claude-usage-widget for me: follow the steps in CLAUDE.md in the repo to set it up on this Mac, run doctor.sh to verify it, then walk me through the remaining steps on iPhone.
