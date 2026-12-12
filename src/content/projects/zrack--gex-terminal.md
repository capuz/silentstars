---
repo: "zrack/gex-terminal"
name: "gex-terminal"
description: "Open-source terminal UI for intraday gamma exposure, market-structure levels, and replayable options research."
readmeQualityOk: true
url: "https://github.com/zrack/gex-terminal"
language: "Python"
languages: ["Python"]
languagePcts: [91]
topics: ["futures", "gamma-exposure", "gex", "market-data", "options", "python", "quant", "terminal-ui", "textual", "black-scholes"]
stars: 31
forks: 7
openIssues: 1
closedIssues: 8
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-05-30T04:59:00Z"
lastCommitAt: "2026-12-12T18:42:00Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 95
undervaluedScore: 43
maintainers: ["szeitner", "zrack"]
openGraphImageUrl: "https://opengraph.githubassets.com/162b9efbef09af95fcefa7403e1ed2b23b8ea6722bf8e87fa4d710a45854ea43/zrack/gex-terminal"
discussionCount: 1
---

# gex-terminal

**One local installation. Two research interfaces: Terminal and Market Wind Tunnel.**

`gex-terminal` is an open-source workbench for inspecting gamma exposure (GEX)
proxies in ES, NQ, and related options markets. Use the **Terminal** to inspect a
session and its strike-level structure. Use **Market Wind Tunnel** to stress
assumptions, explain changes in a saved session, and review what happened after
a modeled flip. Start either component on its own, or choose **Both** in the starter.

Both components work offline with bundled synthetic data. **Saved data — Both**
opens a completed ES or NQ capture in both views without new provider requests.

[Install](#install) · [Quick start](#quick-start) ·
[Architecture](https://github.com/zrack/gex-terminal/blob/HEAD/docs/architecture.md#c4-views) · [Roadmap](https://github.com/zrack/gex-terminal/blob/HEAD/ROADMAP.md)

## Open the research workspace

After installing, run `gex-terminal wind-tunnel workspace`. Choose bundled
practice or register your own completed ES and NQ captures. Switch tools
without restarting the application. [Workspace guide](https://github.com/zrack/gex-terminal/blob/HEAD/docs/workspace.md).
