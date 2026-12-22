---
repo: "zeuikli/claude-usage-widget"
name: "claude-usage-widget"
description: "A Scriptable widget that puts Claude Code usage, plan quota, and session status on the iPhone home screen"
originalDescription: "把 Claude Code 用量、方案額度與 session 狀態放上 iPhone 主畫面的 Scriptable 小工具"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/zeuikli/claude-usage-widget"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [51, 41]
topics: ["claude", "claude-code", "ios-widget", "iphone", "macos", "scriptable"]
stars: 16
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-26T15:00:40Z"
lastCommitAt: "2026-12-22T12:51:11Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 42
maintainers: ["zeuikli"]
openGraphImageUrl: "https://opengraph.githubassets.com/3e93320a77986070ec46000f2b2fdf6e38d50364146860921ea025ed6d537319/zeuikli/claude-usage-widget"
---

# Claude / Codex / Antigravity Usage Widget (iPhone Home Screen × Mac)

Shows Claude Code usage (from the Code tab in Claude Desktop and the terminal CLI) on your Mac, plus plan quota and session status, on iPhone home screen widgets. It also supports OpenAI Codex and Google Antigravity. Each is a separate Scriptable script that reads its own data file (see the "Codex" and "Antigravity" sections). Data is generated on the Mac and sent to the phone through iCloud Drive, without passing through any third-party server.

```
Mac (every 5 minutes)                  iCloud Drive                   iPhone
~/.claude/projects usage logs  ─┐
Claude Desktop session status  ─┼─▶ claude-usage.json ─▶ Scriptable widget (6 pages × 3 sizes)
Plan quota from claude /usage  ─┤
Heartbeat (every minute)       ─┘
```

## Set Up Automatically with Claude (Recommended)

On your Mac, open **Claude Code** (the Code tab in Claude Desktop, or `claude` in the terminal) and paste this sentence:
