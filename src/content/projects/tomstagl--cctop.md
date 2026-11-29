---
repo: "tomstagl/cctop"
name: "cctop"
description: "btop-style live dashboard for Claude Code internals — context, tokens, cost, limits, tools, agents, advisor — in a pane beside your session"
readmeQualityOk: true
url: "https://github.com/tomstagl/cctop"
language: "Rust"
languages: ["Rust", "HTML"]
languagePcts: [58, 22]
stars: 16
forks: 1
openIssues: 4
closedIssues: 13
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-09-11T19:26:30Z"
lastCommitAt: "2026-11-29T12:20:07Z"
lastReleaseAt: "2026-09-29T15:05:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 91
undervaluedScore: 51
maintainers: ["tomstagl", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/9fa976f6067efdad751b7677358ae6e27b05d258efd6ac5aa36f299990b9bcc5/tomstagl/cctop"
---

---

**cctop** is an `htop`/`btop`-style terminal dashboard for a running Claude Code session. It shows the internals Claude Code doesn't — context fill and when the next compaction hits, tokens and cost with cache-hit ratio, rate limits with an exhaustion forecast, what the current turn is waiting on, per-tool latency and how much context each tool pushed, subagents and MCP servers, touched files — on one page, in real time, in a right-hand split while you keep working on the left.

Type `/cctop` in a Claude Code session and it appears — docked **inside**
Claude Code as a panel when the build supports it, otherwise attached as a
**terminal** split beside it. One command either way; see
[Two ways to see it](#two-ways-to-see-it).
