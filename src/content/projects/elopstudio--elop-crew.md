---
repo: "elopstudio/elop-crew"
name: "elop-crew"
description: "ELOP Crew ? the AI Agent Monitor for Claude Code: a local dashboard and desktop app for every Claude Code session on your machine, grouped as project, leader and agents. Claude Code only, for now."
readmeQualityOk: true
url: "https://github.com/elopstudio/elop-crew"
homepage: "https://crew.elopstudio.com"
language: "JavaScript"
languages: ["JavaScript", "HTML"]
languagePcts: [78, 22]
topics: ["ai-agents", "claude-code", "dashboard", "developer-tools"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-09-29T00:15:54Z"
lastCommitAt: "2026-11-29T12:24:59Z"
lastReleaseAt: "2026-10-01T04:53:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 60
maintainers: ["HOBOOK"]
openGraphImageUrl: "https://opengraph.githubassets.com/372044be77751e0bfee1b45187ff27c1817967dae240436ba7bd87151c516de5/elopstudio/elop-crew"
---

# ELOP Crew

**AI Agent Monitor** for Claude Code (formerly Agent Monitor)

**English** | [한국어](https://github.com/elopstudio/elop-crew/blob/HEAD/README.ko.md)

A local dashboard for every Claude Code session running on this machine, grouped as
**project → leader → agents**. No dependencies (Node 18+), read-only, listens on `127.0.0.1` only.

```bash
npm start            # http://127.0.0.1:4777  (override with PORT=…)
```

Or install the [desktop app](#desktop-app): a window of its own and the tray, no terminal needed.
Downloads for Windows and macOS, and what the monitor does, are at **[crew.elopstudio.com](https://crew.elopstudio.com)**.

**Claude Code only, for now.** It reads Claude Code's own session files and hooks, and the agents it runs are Claude Code's
`claude` program; other coding agents (Codex, Gemini CLI, Cursor…) are not supported yet.

ELOP Crew is made by ELOP Studio and works with Claude Code. It is not affiliated with or endorsed by Anthropic;
Claude and Claude Code are trademarks of Anthropic.
