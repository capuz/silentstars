---
repo: "octoco-ltd/sheetsdata-mcp"
name: "sheetsdata-mcp"
description: "Electronic component datasheets for AI agents: pinouts, specs, package info and design checks. Remote MCP server at https://mcp.sheetsdata.com/mcp"
readmeQualityOk: true
url: "https://github.com/octoco-ltd/sheetsdata-mcp"
homepage: "https://sheetsdata.com"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [70, 27]
topics: ["bom", "datasheets", "electronic-components", "electronics", "hardware", "mcp", "mcp-server", "model-context-protocol", "gemini-cli-extension"]
stars: 14
forks: 3
openIssues: 3
closedIssues: 7
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-03-19T14:35:03Z"
lastCommitAt: "2026-12-29T13:41:26Z"
lastReleaseAt: "2026-04-26T15:57:50Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 91
undervaluedScore: 60
maintainers: ["heinrich321", "claude", "Ankur1911"]
openGraphImageUrl: "https://opengraph.githubassets.com/b684bcbcbeb707e94779df4d169058b2a9f3d99cae5419dedeee07ee2858e10e/octoco-ltd/sheetsdata-mcp"
---

# SheetsData MCP

**Electronic component datasheets for AI agents.** Pinouts, specs, package info and design checks from manufacturer PDFs.

[SheetsData](https://sheetsdata.com) is a hosted MCP server. Your agent finds parts at electronics distributors such as JLCPCB, Mouser and DigiKey, reads any section of a part's datasheet as text and tables, compares parts, checks a BOM, and checks your operating conditions against the datasheet's ratings. The agent never sees a PDF, and you don't have to find or paste one.

```
Server URL:  https://mcp.sheetsdata.com/mcp   (Streamable HTTP)
Sign-in:     MCP OAuth (browser), or an API key as "Authorization: Bearer <key>"
Try first:   up to 10 calls a day in Claude Code, no account needed
```

Writing Python? [`pip install sheetsdata`](https://github.com/octoco-ltd/sheetsdata-mcp/blob/HEAD/python) calls the same tools from a script.
