---
repo: "LGDiMaggio/predictive-maintenance-mcp"
name: "predictive-maintenance-mcp"
description: "An open-source MCP server that turns LLMs into condition monitoring assistants for reliability engineers. It gives your AI assistant evidence-based vibration diagnostics: machine fault detection, severity assessment and diagnostic reports, for faster predictive maintenance decisions. Also available as a Claude Code plugin."
readmeQualityOk: true
url: "https://github.com/LGDiMaggio/predictive-maintenance-mcp"
homepage: "https://lgdimaggio.github.io/predictive-maintenance-mcp/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["anomaly-detection", "bearing-fault-diagnosis", "claude-agents", "claude-ai", "condition-monitoring", "envelope-analysis", "fastmcp", "fault-diagnosis", "iiot", "industrial-iot"]
stars: 137
forks: 37
openIssues: 10
closedIssues: 12
watchers: 3
contributors: 9
recentReleases: 0
createdAt: "2025-11-11T09:49:39Z"
lastCommitAt: "2026-12-29T14:37:17Z"
lastReleaseAt: "2026-07-13T16:21:18Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors"]
healthScore: 90
undervaluedScore: 44
maintainers: ["LGDiMaggio", "yisuanwang", "devsoniclk"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1094130680/657297bd-988b-4799-84ed-6442b3b9e350"
discussionCount: 0
---

# Predictive Maintenance MCP Server

**Give your AI assistant evidence-based vibration diagnostics — spectral and bearing-frequency checks, ISO-cited severity, and diagnostic reports built to support and accelerate expert decision-making.**

An open-source [MCP](https://modelcontextprotocol.io/) server that turns LLMs into condition monitoring assistants for reliability engineers. Its core design rule: **the server refuses to guess**. No diagnosis is ever inferred from filenames or statistical parameters alone — a fault indication requires matching spectral evidence. Every severity claim cites ISO 20816-3, and the evaluative wording in reports is authored by the server, not improvised by the model. The AI orchestrates the analysis and presents the evidence — the frequencies present, what they are consistent with, severity zones — while the final judgment stays with the engineer. Also available as a **Claude Code plugin** with 9 diagnostic skills.
