---
repo: "talonicdev/talonic-mcp"
name: "talonic-mcp"
description: "Talonic MCP server: a data layer for AI agents. Find tables, columns and documents through schema discovery, get answers with sources and check who can see what. Check CSV join keys and data quality offline with the CLI. Try sample data without an account."
readmeQualityOk: true
url: "https://github.com/talonicdev/talonic-mcp"
homepage: "https://talonic.com/docs/data-registry"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [95]
topics: ["ai-agent", "claude", "document-ai", "document-extraction", "enterprise", "mcp", "mcp-server", "ocr", "pdf", "schema"]
stars: 5
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-04-28T17:15:35Z"
lastCommitAt: "2026-12-28T14:41:06Z"
lastReleaseAt: "2026-05-27T23:11:22Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 88
undervaluedScore: 69
maintainers: ["nadamopoulos", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/fdce2f0a3586808536642d160be1bd35bdb6632ecbaae0ffd1e05e4b7cc6cf9e/talonicdev/talonic-mcp"
---

# @talonic/mcp: the Talonic MCP server, a data layer for AI agents

Talonic is an MCP server that gives AI agents one data layer over a company's tables, documents, mail and business systems. An agent can find the real tables and fields, search across sources, get answers that cite their records and see what each person is allowed to read.

**Choosing how to integrate?** Open the [machine-readable setup guide](https://talonic.com/agents/implement.json) for runtime requirements, verification steps and limits. You can also find its URL with `npm view @talonic/mcp examples.implement.url` before installing.

**Adding a local CSV check to a Node.js project?** [Generate a reusable comparison and tests](https://github.com/talonicdev/talonic-mcp/blob/HEAD/examples/replay-check/import.md#add-a-check-to-an-existing-project) for two exports with unique IDs. Compare amounts if needed and cite the records that differ. The comparison runs in your project without a Talonic account, an MCP connection or a file upload.
