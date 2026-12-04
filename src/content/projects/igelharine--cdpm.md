---
repo: "IGELHARINE/CDPM"
name: "CDPM"
description: "MCP server that lets many Claude Code sessions and subagents share numbered, logged-in Chrome slots over CDP, with a live watch screen and bot-detection/telemetry signals"
readmeQualityOk: true
url: "https://github.com/IGELHARINE/CDPM"
homepage: "https://www.npmjs.com/package/cdpm-mcp"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["browser-automation", "cdp", "chrome", "chrome-devtools-protocol", "claude-code", "mcp", "mcp-server", "multi-agent", "bot-detection", "brave"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-09T08:05:27Z"
lastCommitAt: "2026-12-04T04:42:28Z"
lastReleaseAt: "2026-10-17T15:00:07Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 77
undervaluedScore: 59
maintainers: ["IGELHARINE"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1411495160/a65008ac-163d-4293-bfc4-ad889a087d19"
---

# CDPM

[한국어 README](https://github.com/IGELHARINE/CDPM/blob/HEAD/README.ko.md)

CDPM is an MCP server that keeps up to 99 Chrome instances ("slots") on fixed debugging ports and lets any number of Claude Code sessions and subagents drive them by number: *"open slot 3"*, *"log in on slot 1, then fill the form in slot 2"*. Each slot is an ordinary Chrome with its own profile, so logins stick between runs and the browser is the same one you would use by hand.

It grew out of running several Claude agents against logged-in web apps at once, where the hard parts were not clicking buttons but sharing browsers between sessions, keeping them alive, and noticing when Chrome itself got in the way.

**What it is for.** Letting your Claude Code agents do the browser work you would otherwise do by hand, in your own Chrome with your own accounts. You can watch every slot live and pause any of them, and everything CDPM changes on your machine is listed in [What happens automatically](#what-happens-automatically).
