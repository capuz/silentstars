---
repo: "SergeySklyarov/Kompas3D-MCP"
name: "Kompas3D-MCP"
description: "MCP server for KOMPAS-3D v24 and v25: an AI agent builds parts and assemblies, and the server verifies each step by measuring the model."
originalDescription: "MCP-сервер для КОМПАС-3D v24 и v25: ИИ-агент строит детали и сборки, а сервер проверяет каждый шаг измерением модели."
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/SergeySklyarov/Kompas3D-MCP"
language: "C#"
languages: ["C#", "Python"]
languagePcts: [63, 37]
topics: ["3d-modeling", "ai-agents", "ascon", "cad", "cad-automation", "dotnet", "kompas-3d", "mcp", "mcp-server", "model-context-protocol"]
stars: 41
forks: 4
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 4
recentReleases: 2
createdAt: "2026-09-23T20:33:50Z"
lastCommitAt: "2026-12-14T10:05:03Z"
lastReleaseAt: "2026-12-14T10:05:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 43
maintainers: ["SergeySklyarov"]
openGraphImageUrl: "https://opengraph.githubassets.com/9f0fb1ba583b5922d1d28a77f7645b0e27bcd66718568226e617c765e5f33372/SergeySklyarov/Kompas3D-MCP"
---

**MCP server for KOMPAS-3D v24 and v25: an AI agent builds and verifies real parts and assemblies, and the server responds with what it measured on the model, not with whether the call "succeeded".**

Connect the server to an AI agent (Codex, Claude, or another MCP client), and the agent will work in your KOMPAS-3D: build parts from drawings, edit them, assemble assemblies, publish drawings, and export STEP and DXF. After each step, the server re-reads the model and reports exactly what has been confirmed by measurement.

> **New versions are in the Telegram channel [@kompas3d_mcp](https://t.me/kompas3d_mcp).** To update, ask your AI agent to "update KompasMCP to the latest version".
