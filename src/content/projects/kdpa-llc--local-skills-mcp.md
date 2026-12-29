---
repo: "kdpa-llc/local-skills-mcp"
name: "local-skills-mcp"
description: "Portable local skills for MCP clients, with on-demand loading, validation, and trigger evaluation."
readmeQualityOk: true
url: "https://github.com/kdpa-llc/local-skills-mcp"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [81]
topics: ["agent", "ai", "ai-agent", "anthropic", "claude", "claude-code", "cline", "gpt", "llm", "mcp"]
stars: 43
forks: 8
openIssues: 0
closedIssues: 23
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2025-10-30T12:42:39Z"
lastCommitAt: "2026-12-29T00:17:16Z"
lastReleaseAt: "2026-08-20T23:48:06Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 96
undervaluedScore: 57
maintainers: ["moscaverd", "semantic-release-bot", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1086450135/31490c2c-7237-468b-945b-5a607d293900"
fundingLinks: ["GITHUB:https://github.com/moscaverd"]
---

# 🎯 Local Skills MCP

**Find local skills, load instructions on demand, and browse their reference files from any MCP client.**

[Quick Start](#-quick-start) •
[Features](#-features) •
[Usage](#-usage) •
[FAQ](#-faq) •
[Contributing](#-contributing)

---

## 📑 Table of Contents

- [What is Local Skills MCP?](#what-is-local-skills-mcp)
- [✨ Features](#-features)
- [🚀 Quick Start](#-quick-start)
- [📝 SKILL.md Format](#-skillmd-format)
- [🎯 Usage](#-usage)
- [❓ FAQ](#-faq)
- [🤝 Contributing](#-contributing)

---

## What is Local Skills MCP?

Local Skills MCP is a [Model Context Protocol][mcp-protocol] server for folders of
`SKILL.md` files. Keep shared instructions in one place and use them from
multiple agents. A project can override a shared skill by using the same folder
name. The server communicates over standard input and output.
