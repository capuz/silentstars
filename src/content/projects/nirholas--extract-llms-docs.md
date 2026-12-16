---
repo: "nirholas/extract-llms-docs"
name: "extract-llms-docs"
description: "llm.energy: extract llms.txt and install.md documentation from any site into agent-ready markdown, JSON, YAML or ZIP. Next.js web app, REST API and MCP server for Claude, Cursor and other AI agents."
readmeQualityOk: true
url: "https://github.com/nirholas/extract-llms-docs"
homepage: "https://llm.energy"
language: "TypeScript"
languages: ["TypeScript", "HTML"]
languagePcts: [66, 31]
topics: ["ai-agents", "developer-tools", "documentation", "llms-txt", "mcp-server", "model-context-protocol", "nextjs", "claude-code-plugin", "llm-tools", "llms"]
stars: 35
forks: 7
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 5
recentReleases: 1
createdAt: "2026-01-16T04:39:36Z"
lastCommitAt: "2026-12-16T16:17:11Z"
lastReleaseAt: "2026-11-11T15:21:59Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 88
undervaluedScore: 60
maintainers: ["nirholas", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/7624fa71cf0c9994df2a8fd4ae6ec476bd95034de5a30b0147a2414d88875198/nirholas/extract-llms-docs"
fundingLinks: ["GITHUB:https://github.com/nirholas"]
discussionCount: 0
---

# llm.energy

## Quick start

Use the hosted app at [llm.energy](https://llm.energy), or call the API directly. No account and no API key are needed for extraction:

```bash
# Does the site publish llms.txt?
curl "https://llm.energy/api/validate?url=docs.stripe.com"

# Extract it into sections, a full document and an agent guide
curl -X POST https://llm.energy/api/extract \
  -H "Content-Type: application/json" \
  -d '{"url": "docs.stripe.com"}'
```

## 📖 Overview

llm.energy is a web application and MCP server that fetches, parses, and organizes documentation from websites implementing the llms.txt and install.md standards. It transforms raw documentation into structured, agent-ready formats optimized for large language models, AI assistants, and developer tooling.

| Standard | Description | Learn More |
|----------|-------------|------------|
| **llms.txt** | Machine-readable documentation for AI systems | [llmstxt.org](https://llmstxt.org) |
| **install.md** | LLM-executable installation instructions | [installmd.org](https://installmd.org) |

---
