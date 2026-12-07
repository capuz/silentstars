---
repo: "hrz394943230/eshop-data-extract-mcp"
name: "eshop-data-extract-mcp"
description: "MCP server for e-commerce data extraction - Taobao/Tmall data extraction tool"
originalDescription: "MCP server for e-commerce data extraction - 淘宝/天猫数据提取工具"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/hrz394943230/eshop-data-extract-mcp"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
stars: 17
forks: 4
openIssues: 12
closedIssues: 5
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-04-30T02:51:32Z"
lastCommitAt: "2026-12-07T14:02:28Z"
status: "thriving"
tags: ["hidden_gem", "under_pressure"]
healthScore: 73
undervaluedScore: 43
maintainers: ["hrz394943230"]
openGraphImageUrl: "https://opengraph.githubassets.com/586c4a54eca3969ba623269779850247744531042c80db58a7aa05be3ee34450/hrz394943230/eshop-data-extract-mcp"
---

# eshop-mcp

An **MCP Server** that provides Taobao/Tmall and Douyin e-commerce data to AI assistants. It covers buyer product queries, merchant business analysis, ad placement, audience assets, and content performance. It reuses the platforms' official login sessions through the local Chrome and requests data with business parameters.

Tool calls do not need `tab_id`, browser instances, or window information. Browser connections, sessions, and working pages are managed internally by the service. Retrieving platform data still requires a local Chrome and an account with the appropriate permissions.

[Quick Start](#快速开始) · [Login and Data Retrieval](#登录与取数) · [Scope of Capabilities](#能力范围) · [Configuration](#配置) · [FAQ](#常见问题) · [Development and Contribution](#开发与贡献)

## Quick Start

### Requirements

- Node.js **18 or later**, and the npm/npx that is installed with Node.js.
- A client that supports **MCP stdio**.
- Google Chrome installed locally. The first login requires being able to operate the browser and complete QR code scanning or security verification.
