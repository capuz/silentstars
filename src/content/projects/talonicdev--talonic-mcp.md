---
repo: "talonicdev/talonic-mcp"
name: "talonic-mcp"
description: "Official Talonic MCP server. Lets AI agents extract structured data from any document via the Model Context Protocol."
readmeQualityOk: true
url: "https://github.com/talonicdev/talonic-mcp"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["ai-agent", "claude", "document-ai", "document-extraction", "enterprise", "mcp", "mcp-server", "ocr", "pdf", "schema"]
stars: 5
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-04-28T17:15:35Z"
lastCommitAt: "2026-12-16T09:10:57Z"
lastReleaseAt: "2026-05-27T23:11:22Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 86
undervaluedScore: 63
maintainers: ["nadamopoulos", "github-actions[bot]", "saurabheights"]
openGraphImageUrl: "https://opengraph.githubassets.com/af794af2a895d8a4d4d3fda599ad8ebe07cd14a64174b95f99a64a79fc201a1d/talonicdev/talonic-mcp"
---

# @talonic/mcp

**Talonic is a data layer for agents.** Discover tables and connected sources, trace records back to documents, reconcile discrepancies and reuse the verified lookup in an app.

## Try it without a key

Start the local stdio server with this MCP configuration. Omit TALONIC_API_KEY from the environment.

```json
{"mcpServers":{"talonic":{"command":"npx","args":["-y","@talonic/mcp"]}}}
```

Ask your agent to explore the sample registry, find an invoice and trace its jobs to the related properties. The offline tools use 96 reviewed synthetic records. No sign-in, uploads, network requests after installation or credits are needed.

1. Call `talonic_explore` for the tables, key relationships and a worked result.
2. Call `talonic_sample_search` with `{"query":"invoice"}` to discover values without knowing their IDs.
3. Pass an exact value to `talonic_sample_trace`. Follow `next` as `offset` for evidence. The aggregate covers the full trace. Report it once.

## Run a reusable check

Run `npx -y @talonic/mcp@latest --check-sample` to compare synthetic work orders and issues offline. Expect 32 matching keys. The command returns JSON with every row of evidence.
