---
repo: "xiaomaozjj666/data-analysis-agent"
name: "data-analysis-agent"
description: "LLM data analysis workbench: Plan-and-Execute + ReAct · Evidence-based business briefing verification (Ed25519 ledger and independent recomputation) · Read-only SQL (SQLite/PostgreSQL) · MCP data plane · Plotly + ECharts · Native Windows desktop app / Docker / cloud-deployable"
originalDescription: "LLM 数据分析工作台：Plan-and-Execute + ReAct · 有据经营简报核验（Ed25519 账本与独立复算）· 只读 SQL（SQLite/PostgreSQL）· MCP 数据面 · Plotly + ECharts · 原生 Windows 桌面应用 / Docker / 云端可部署"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/xiaomaozjj666/data-analysis-agent"
homepage: "https://jjz68.cn"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [67, 25]
topics: ["data-analysis", "data-visualization", "fastapi", "langchain", "langgraph", "llm-agent", "python", "react", "echarts", "mcp"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-07-18T10:00:37Z"
lastCommitAt: "2026-11-30T15:16:22Z"
lastReleaseAt: "2026-10-25T16:17:23Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 51
maintainers: ["xiaomaozjj666", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c209a9271d0eafeefc2b106ea1e53c7958ed8d89b2b52a95bb983231ade87583/xiaomaozjj666/data-analysis-agent"
---

# Data Analysis Agent

An LLM-based data analysis workbench: upload a dataset, and it automatically performs data inspection, cleaning, statistical analysis, visualization, and report generation.

The backend uses a hybrid Plan-and-Execute + ReAct architecture built on LangChain + LangGraph, and the frontend is a standalone React app that communicates locally over HTTP/SSE. It can be run locally with one click, or deployed to LangSmith / Render / Docker.

## Quickest Start

```powershell
# Option 1 (recommended): native Windows desktop program (based on the built-in WebView2; no console window, no browser tab)
.\scripts\build-desktop.ps1                     # First-time build: desktop-app\Data Analysis Agent.exe
# After the build completes, double-click desktop-app\Data Analysis Agent.exe to open it; add -DesktopShortcut to create a desktop shortcut

# Option 2: double-click .\run.bat (if the desktop app is already built, it launches the native program directly when run with no arguments; if arguments are passed or it is not built, it falls back to the run.ps1 development mode and opens a browser)
.\run.bat
```
