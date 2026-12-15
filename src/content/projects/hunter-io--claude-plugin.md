---
repo: "hunter-io/claude-plugin"
name: "claude-plugin"
description: "Hunter plugin for Claude — find and verify professional email addresses, search contacts by domain, and enrich company data."
readmeQualityOk: true
url: "https://github.com/hunter-io/claude-plugin"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2026-03-18T14:41:45Z"
lastCommitAt: "2026-12-15T16:59:01Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 78
undervaluedScore: 52
maintainers: ["jromainkrupa", "antoinefink", "lisequeira"]
openGraphImageUrl: "https://opengraph.githubassets.com/9a83fad9200a22756e2f7218f783bd847491cbc4f0c26ad7a33b7cfb21994937/hunter-io/claude-plugin"
---

# Hunter for Claude

Hunter MCP connects Claude to your Hunter account through the Model Context Protocol (MCP). Ask in plain language, and Claude can find companies and people, find and verify email addresses, and enrich contacts. It can also organize leads and lists, run email sequences, and push leads to your CRM.

This plugin adds the Hunter MCP server, 14 Hunter skills and 1 Hunter loop to Claude Code and Claude Cowork.

- **Endpoint:** `https://mcp.hunter.io/mcp`
- **Transport:** Streamable HTTP
- **Authentication:** OAuth
- **Plans:** every Hunter plan, including Free. The credits and limits of your plan apply.

## Install

Install the plugin from the Claude plugin directory. Or run these commands in your shell:

```sh
claude plugin marketplace add hunter-io/claude-plugin
claude plugin install hunter@hunter
```

If your Claude Code build has no `claude plugin` command, use the slash commands in a session: `/plugin marketplace add hunter-io/claude-plugin`, then `/plugin install hunter@hunter`.

The Hunter tools load after you restart Claude Code or run `/reload-plugins`.
