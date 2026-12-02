---
repo: "sunilgentyala/contextguard"
name: "contextguard"
description: "Zero-trust governance middleware for Model Context Protocol deployments"
readmeQualityOk: true
url: "https://github.com/sunilgentyala/contextguard"
homepage: "https://sunilgentyala.com/contextguard/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["ai-security", "llm-security", "mcp-model-context-protocol", "supply-chain-security", "tool-poisoning", "typescript", "zero-trust", "mcp", "agentic-ai", "mcp-security"]
stars: 7
forks: 2
openIssues: 4
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-03-22T07:30:52Z"
lastCommitAt: "2026-12-01T23:58:32Z"
lastReleaseAt: "2026-12-01T23:58:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 68
undervaluedScore: 34
maintainers: ["sunilgentyala"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1188518999/934f1835-bf61-42fa-bf74-fa70ce504662"
discussionCount: 0
---

# ContextGuard

### Zero-trust middleware for Model Context Protocol (MCP) agent pipelines

*Verify every tool, every call. Catch tool poisoning and rug pulls before your agent acts on them.*

---

## Why this exists

MCP lets an agent discover tools by calling `tools/list`, and the protocol does not require that call to be authenticated. Whatever text a server returns becomes part of the model's context, so a malicious or compromised server can hide instructions in a tool description, or quietly change a tool after you approved it.
