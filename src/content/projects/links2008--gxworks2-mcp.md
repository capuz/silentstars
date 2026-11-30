---
repo: "Links2008/gxworks2-mcp"
name: "gxworks2-mcp"
description: "GX Works2 MCP: native engineering for Mitsubishi PLC ladder/SFC, GX Simulator2 acceptance, no-motion diagnosis, multi-agent collaboration, and traceable delivery."
originalDescription: "GX Works2 MCP：三菱 PLC 梯形图/SFC 原生工程、GX Simulator2 验收、不动作诊断、多 Agent 协作与可追溯交付。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Links2008/gxworks2-mcp"
language: "Python"
languages: ["Python"]
languagePcts: [95]
topics: ["gx-works2", "industrial-automation", "ladder-logic", "mcp", "mcp-server", "mitsubishi", "multi-agent", "plc", "python", "sfc"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-10-20T05:17:37Z"
lastCommitAt: "2026-11-30T12:39:17Z"
lastReleaseAt: "2026-10-29T14:27:06Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 30
maintainers: ["Links2008"]
openGraphImageUrl: "https://opengraph.githubassets.com/932638f62a18b18ab3b2ddae8214c21e0d2c27df6d8f247e399b607f95036a5f/Links2008/gxworks2-mcp"
---

# GX Works2 MCP

An MCP server for Mitsubishi GX Works2 that supports ladder and SFC authoring, native `.gxw` read/write, simulator acceptance, and project handover.

Connects to Claude Code, Codex, WorkBuddy, DeepSeek Harness, and Cursor via standard stdio MCP.

The core workflow has been verified in a limited **Windows + GX Works2 1.620 + FX3U/FX3UC** environment. AI handles understanding the process and writing the logic, while MCP handles deterministic operations, checks, and evidence retention. This is an independent third-party project with no affiliation with Mitsubishi Electric.

[Quick Start](#快速开始) · [Physical PLC Access](#实体-plc-访问) · [Tool Navigation](#工具导航) · [Validation & Development](#验证与开发) · [Releases](https://github.com/Links2008/gxworks2-mcp/releases)
