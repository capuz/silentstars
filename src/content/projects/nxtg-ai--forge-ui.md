---
repo: "nxtg-ai/forge-ui"
name: "forge-ui"
description: "NXTG-Forge UI (L3): local browser dashboard, persistent Infinity Terminal (xterm.js + node-pty), and live Governance HUD for AI coding repos. Public preview, Apache-2.0 open source."
readmeQualityOk: true
url: "https://github.com/nxtg-ai/forge-ui"
homepage: "https://forge.nxtg.ai"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
topics: ["ai", "ai-agents", "claude", "dashboard", "developer-tools", "governance", "mcp", "react", "typescript", "xterm"]
stars: 6
forks: 4
openIssues: 5
closedIssues: 22
watchers: 0
contributors: 4
recentReleases: 1
createdAt: "2026-02-09T07:22:07Z"
lastCommitAt: "2026-12-23T10:45:11Z"
lastReleaseAt: "2026-10-07T19:24:29Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "funded"]
healthScore: 89
undervaluedScore: 85
maintainers: ["awaliuddin", "Hashemsharaf90", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1153339011/b828f734-3d40-48be-92af-19aa6bf54020"
fundingLinks: ["GITHUB:https://github.com/awaliuddin"]
discussionCount: 1
---

# NXTG Forge UI

**Stage: Public preview.** The Forge plugin and orchestrator are in alpha. This dashboard, forge-ui, was not part of the pre-registered core-job test behind that stage and is still a public preview.

**NXTG-Forge UI (L3: Ship Lord)** is an open-source, local-first browser dashboard and persistent terminal (**Infinity Terminal**) for AI-assisted coding workflows — built with React 19, Express 5, `xterm.js` 6, and `node-pty`.

> **Disambiguation:** This is **NXTG-Forge UI** (`nxtg-ai/forge-ui`), the browser dashboard for the [NXTG-Forge](https://forge.nxtg.ai) AI coding orchestration suite. It is **unrelated to Stable Diffusion WebUI Forge**.  
> **License:** Open source under the [Apache License, Version 2.0](https://github.com/nxtg-ai/forge-ui/blob/HEAD/LICENSE.md) (see [NOTICE](https://github.com/nxtg-ai/forge-ui/blob/HEAD/NOTICE)).

## Why NXTG-Forge UI Exists

When you run long-lived AI coding sessions across a workstation, WSL2, or a second device on your LAN, two routine failures break flow:
