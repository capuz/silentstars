---
repo: "goperigon/perigon-mcp-server"
name: "perigon-mcp-server"
description: "Hosted MCP server for real-time news, social posts, entities, monitors, and Signal Insights."
readmeQualityOk: true
url: "https://github.com/goperigon/perigon-mcp-server"
homepage: "https://perigon.io/products/mcp"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [95]
topics: ["mcp", "news", "news-api", "news-mcp", "perigon", "perigon-api", "monitors", "social"]
stars: 7
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2025-05-07T15:00:22Z"
lastCommitAt: "2026-11-30T15:19:21Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 84
undervaluedScore: 76
maintainers: ["galen-perigon", "Vasniktel", "dziabiak"]
openGraphImageUrl: "https://opengraph.githubassets.com/15c1553483f4694dd6bd0af30ded9e43257b9a8f807ac129761f09479bc99ef2/goperigon/perigon-mcp-server"
---

- [**🚀 Quick start**](#quick-start)
- [**🔐 Authentication**](#authentication)
- [**🔧 Choosing tools**](#choosing-tools)
- [**🛠️ Tools**](#tools)
- [**📚 Prompts and resources**](#prompts-and-resources)
- [**📊 Monitors, Insights workflow**](#monitors-insights-workflow)
- [**💡 Prompting tips**](#prompting-tips)
- [**📦 MCP Registry**](#mcp-registry)
- [**💻 Local development**](#local-development)
- [**👥 Contributing and maintainers**](#contributing-and-maintainers)
- [**⚖️ License**](#license)

---

### Quick start

Endpoint: `https://mcp.perigon.io/v1/mcp`

The bare URL registers the default tool set: news search, stats, monitor tools including `create_monitor`, Signal Insights, and the social tools your organization can use. Use `https://mcp.perigon.io/v1/mcp?tools=all` to also register `update_monitor` and the platform tools (watchlists, source groups, contact points). See [Choosing tools](#choosing-tools).
