---
repo: "convisoappsec/conviso-mcp"
name: "conviso-mcp"
description: "MCP Server for Conviso Platform integration."
readmeQualityOk: true
url: "https://github.com/convisoappsec/conviso-mcp"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 10
forks: 5
openIssues: 2
closedIssues: 2
watchers: 0
contributors: 8
recentReleases: 0
createdAt: "2026-02-23T22:08:15Z"
lastCommitAt: "2026-12-21T19:50:01Z"
lastReleaseAt: "2026-07-02T18:40:18Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 77
undervaluedScore: 63
maintainers: ["firedragon9511", "phlima95", "gabrielvmayer"]
openGraphImageUrl: "https://opengraph.githubassets.com/9c1806e0592e3399b05229c4f9ee8d6a2d03d9e0d65231f764ac0a01e443a955/convisoappsec/conviso-mcp"
---

# Conviso MCP Server

This is a **Model Context Protocol (MCP)** server that enables Claude Desktop (or any MCP client) to interact directly with the **Conviso Platform**. With this connector, the AI gains full context regarding your software assets, vulnerabilities, security projects, and risk metrics.

## 🛠 Available Tools (Capabilities)

The server exposes the following tools to the LLM:

| Category | Tool | Description |
| --- | --- | --- |
| **General** | `get_companies` | List companies and associated IDs. |
| **General** | `get_company_info` | Plan details, integrations, and company branding info. |
| **Vulnerabilities** | `get_issues` | List vulnerabilities for a company, filterable by project, asset, severity, status, dates and more. |
| **Vulnerabilities** | `get_issue` | Technical details, including **code snippets** and raw requests/responses. |
| **Vulnerabilities** | `get_top_vulnerabilities` | Risk overview (vulnerability count by severity). |
| **Management** | `get_projects` | List active security projects. |
