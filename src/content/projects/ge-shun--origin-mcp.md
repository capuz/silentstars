---
repo: "Ge-Shun/origin-mcp"
name: "origin-mcp"
description: "Local MCP server that lets AI assistants automate Origin/OriginPro for data and image processing."
readmeQualityOk: true
url: "https://github.com/Ge-Shun/origin-mcp"
homepage: "https://ge-shun.github.io/origin-mcp/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["data-visualization", "mcp", "originlab", "originpro", "plotting", "codex", "llm", "claude-code"]
stars: 192
forks: 12
openIssues: 1
closedIssues: 3
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-05-26T04:54:55Z"
lastCommitAt: "2026-12-22T12:54:40Z"
lastReleaseAt: "2026-07-19T17:55:45Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 86
undervaluedScore: 13
maintainers: ["Ge-Shun", "dependabot[bot]", "skyler068"]
openGraphImageUrl: "https://opengraph.githubassets.com/fe7ff1533094c091eee701d702d5f905307f9a06bf089c4f84c99967d485ba68/Ge-Shun/origin-mcp"
---

# origin-mcp

[简体中文](https://github.com/Ge-Shun/origin-mcp/blob/HEAD/README.zh.md)

`origin-mcp` is a local Model Context Protocol (MCP) server that lets AI
assistants control Origin/OriginPro on Windows. An authenticated local bridge
runs inside Origin so automation stays on its UI thread. The project is still
in testing; real-workflow feedback and contributions are welcome.

## Highlights

- Import, edit, transform, and export worksheet, matrix, image, and connector data.
- Create and refine 2D, 3D, contour, statistical, and specialized plots.
- Run fitting, signal processing, statistics, Peak Analyzer, and batch workflows.
- Manage projects, folders, Notes, templates, analysis operations, and graph layouts.
- Build publication figures with reusable templates, palettes, and an optional
  [Nature-style preset](https://github.com/Ge-Shun/origin-mcp/blob/HEAD/docs/tools.md#palette-catalog).

## Quick Start

You need Windows, a licensed Origin/OriginPro installation, and Python 3.10+
for the MCP server. Origin 2026/2026b is the current target family; the bridge
uses the Python bundled with Origin.
