---
repo: "kannandreams/agent-top"
name: "agent-top"
description: "htop for local coding agents."
readmeQualityOk: true
url: "https://github.com/kannandreams/agent-top"
homepage: "https://agenttop.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [91]
topics: ["agent-monitoring", "agentic-ai", "agents-tools", "claude", "cli", "codex", "agents-top", "rust"]
stars: 26
forks: 5
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-09-03T07:14:10Z"
lastCommitAt: "2026-11-28T12:11:40Z"
lastReleaseAt: "2026-09-04T07:51:42Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 47
maintainers: ["kannandreams", "jingkaihe", "MikkelKaysen"]
openGraphImageUrl: "https://opengraph.githubassets.com/577f75ea62be60986ee0745784de4254bc8ae92843731d8da93985f726c88051/kannandreams/agent-top"
---

# <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kannandreams/agent-top/main/docs/assets/logo-white.svg"><img src="https://raw.githubusercontent.com/kannandreams/agent-top/main/docs/assets/logo.svg" width="36" alt="" align="top"></picture> agent-top

**htop for local coding agents.**

`agent-top` is a terminal dashboard for the coding agents running on your machine. It reads the transcripts the harnesses already write and the process table the OS already keeps, then shows every Claude Code, Codex, Gemini CLI, OpenCode and Kodelet session in one place: what each one is doing, how many tokens and dollars it has spent, and which helper processes it has left behind.

Coding agents have become long-running processes, and you tend to keep several at once, each in its own window with its own cost and its own leaks. No single harness shows them together. `agent-top` does, the way `htop` does it for processes and `btop` for the whole machine. At a glance you can see which agent is burning tokens, which is waiting on you, and which MCP server is still alive after the agent that started it died.
