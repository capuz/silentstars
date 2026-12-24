---
repo: "Sangwxx/ArcGIS-Pro-Bridge-MCP-Server"
name: "ArcGIS-Pro-Bridge-MCP-Server"
description: "ArcGIS Pro Bridge MCP Server is an MCP Server that lets AI clients connect to a locally installed ArcGIS Pro."
originalDescription: "ArcGIS Pro Bridge MCP Server 是一个让 AI 客户端连接本机 ArcGIS Pro 的 MCP Server。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Sangwxx/ArcGIS-Pro-Bridge-MCP-Server"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 117
forks: 14
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-04-04T15:46:01Z"
lastCommitAt: "2026-12-24T12:32:57Z"
lastReleaseAt: "2026-12-24T12:35:38Z"
status: "thriving"
tags: []
healthScore: 80
undervaluedScore: 14
maintainers: ["Sangwxx"]
openGraphImageUrl: "https://opengraph.githubassets.com/37d885f3e0543787698d69de86a849bc04cfb6a3dc143b44bbadbf608a9b6236/Sangwxx/ArcGIS-Pro-Bridge-MCP-Server"
---

# ArcGIS Pro Bridge MCP Server

Use natural language to read ArcGIS Pro projects, operate the current map, analyze data, and export maps.

## Windows Quick Start

Requires 64-bit Windows and a licensed ArcGIS Pro. [Download the Windows portable edition](https://github.com/Sangwxx/ArcGIS-Pro-Bridge-MCP-Server/releases/latest/download/ArcGIS-Pro-Bridge-Windows-x64.zip), and extract it completely to a fixed directory. The portable edition includes its own Python and automatically finds Pro through the registry.

**Codex users** Open PowerShell in the directory containing `ArcGIS-Pro-Bridge.exe` and run the following once.

```powershell
codex mcp add arcgis-pro-bridge -- (Resolve-Path .\ArcGIS-Pro-Bridge.exe).Path
```

**Clients that use JSON configuration** Double-click `生成配置.cmd` and merge the configuration opened in Notepad into your client. If `mcpServers` already exists, add only the `arcgis-pro-bridge` entry.

Restart the client and send “请调用 arcgis-pro-bridge 的 `doctor` 检查环境” (Please call `doctor` from arcgis-pro-bridge to check the environment). If it returns `ready`, you're good to go. If you move the folder, reconnect the client.
