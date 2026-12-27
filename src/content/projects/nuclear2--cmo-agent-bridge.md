---
repo: "Nuclear2/cmo-agent-bridge"
name: "cmo-agent-bridge"
description: "Local stdio MCP bridge and operational skill for Command: Modern Operations."
originalDescription: "Local stdio MCP bridge and operational skill for Command: Modern Operations."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Nuclear2/cmo-agent-bridge"
language: "Python"
languages: ["Python"]
languagePcts: [91]
stars: 12
forks: 3
openIssues: 1
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-07-17T09:47:03Z"
lastCommitAt: "2026-12-27T10:37:24Z"
lastReleaseAt: "2026-07-18T09:31:26Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 75
undervaluedScore: 17
maintainers: ["Nuclear2", "keymaster4225"]
openGraphImageUrl: "https://opengraph.githubassets.com/3d339fa0a939eec11f1817a608ae39018f1e13ed08b13acba3cde22713fd3d4c/Nuclear2/cmo-agent-bridge"
---

# CMO Agent Bridge

Lets Codex, Claude Code, Cursor, and other Agents directly read and operate the **Command: Modern Operations (CMO)** scenarios running on your machine.

> **Platform support: Windows only.**

[Download v0.10.1](https://github.com/Nuclear2/cmo-agent-bridge/releases/tag/v0.10.1) ·
[Quick start](https://github.com/Nuclear2/cmo-agent-bridge/blob/HEAD/docs/quickstart.md) ·
[Framework installation](https://github.com/Nuclear2/cmo-agent-bridge/blob/HEAD/docs/frameworks/README.md) ·
[CMO Lua API](https://commandlua.github.io/)

When you get a new scenario, you can first have the Agent read the briefing, take inventory of forces, and draft an opening plan based on the existing reference points. This step only reads the local `.scen` or `.save` file and does not require starting the game. After you review the plan, connect to CMO, then check the plan against the current situation, draw task areas, assign forces, and arrange the order of tasks.

The Bridge works through local MCP tools and two separate CMO events: one polls for commands, and the other records the outcome when the scenario ends.
