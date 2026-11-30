---
repo: "fireostendere/mcp_diptrace"
name: "mcp_diptrace"
description: "MCP server and live XML bridge for DipTrace"
readmeQualityOk: true
url: "https://github.com/fireostendere/mcp_diptrace"
language: "Python"
languages: ["Python"]
languagePcts: [98]
stars: 30
forks: 2
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-07-13T09:09:22Z"
lastCommitAt: "2026-11-30T12:37:56Z"
lastReleaseAt: "2026-08-16T22:34:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 29
maintainers: ["fireostendere"]
openGraphImageUrl: "https://opengraph.githubassets.com/e7f9ac161121598c9f3ec1596f9037f8c90c0bf379ca6ebc6c7e62694736ec4e/fireostendere/mcp_diptrace"
---

# DipTrace MCP

DipTrace MCP is a local Model Context Protocol server for reading, analysing,
reviewing, and performing guarded edits on DipTrace PCB and schematic projects.
It consists of:

- `diptrace-mcp`, the MCP server used by Codex, Claude Desktop, and other MCP
  clients;
- `diptrace_mcp_bridge.exe`, the Windows plug-in bridge for projects currently
  open in DipTrace;
- an internal EDA-intelligence layer for deterministic schematic/PCB intent,
  candidate generation, scoring and guarded improvement;
- an optional cinematic presentation layer for calibrated visible DipTrace UI
  replay and MP4/GIF capture.
