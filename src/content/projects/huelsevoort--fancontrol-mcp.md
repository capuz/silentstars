---
repo: "huelsevoort/fancontrol-mcp"
name: "fancontrol-mcp"
description: "Open Source FanControl plugin that allows your AI models to find the ideal fan settings for your setup"
readmeQualityOk: true
url: "https://github.com/huelsevoort/fancontrol-mcp"
language: "C#"
languages: ["C#"]
languagePcts: [90]
stars: 10
forks: 3
openIssues: 0
closedIssues: 5
watchers: 0
contributors: 5
recentReleases: 3
createdAt: "2026-11-05T22:50:33Z"
lastCommitAt: "2026-12-29T00:16:07Z"
lastReleaseAt: "2026-12-28T20:45:48Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 62
maintainers: ["huelsevoort", "shauneccles", "irashack"]
openGraphImageUrl: "https://opengraph.githubassets.com/61da88666f34071c513765d336af6b549711b5cc99239b8e212354dc452a8f87/huelsevoort/fancontrol-mcp"
---

```text
.---------------------.
| o                 o |    ┌─┐┌─┐┌┐┌┌─┐┌─┐┌┐┌┌┬┐┬─┐┌─┐┬
|      _.-----._      |    ├┤ ├─┤││││  │ ││││ │ ├┬┘│ ││
|    .-'\  |  /'-.    |    └  ┴ ┴┘└┘└─┘└─┘┘└┘ ┴ ┴└─└─┘┴─┘
|   /   \  |  /   \   |    ███╗   ███╗ ██████╗██████╗
|  |-----( @ )-----|  |    ████╗ ████║██╔════╝██╔══██╗   AI-tuned fan curves
|   \   /  |  \   /   |    ██╔████╔██║██║     ██████╔╝   for FanControl
|    '-./  |  \.-'    |    ██║╚██╔╝██║██║     ██╔═══╝
|      '-.___.-'      |    ██║ ╚═╝ ██║╚██████╗██║        v1.2.1 · open source
| o                 o |    ╚═╝     ╚═╝ ╚═════╝╚═╝
'---------------------'
```

**Open Source FanControl plugin that allows your AI models to find the ideal fan settings for your setup.**

A [FanControl](https://getfancontrol.com) plugin that runs a **Model Context Protocol (MCP) server inside FanControl**, so AI assistants
(Claude, ChatGPT/Codex, Copilot, Cursor …) can read temperatures and fan speeds, tune fan curves with built-in expert knowledge,
and walk you through a complete fan setup.

```
AI client ──HTTP──▶ http://127.0.0.1:48620/mcp ──▶ FanControl.MCP.dll (inside FanControl) ──▶ FanControl engine
```
