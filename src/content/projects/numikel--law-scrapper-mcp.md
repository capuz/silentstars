---
repo: "numikel/law-scrapper-mcp"
name: "law-scrapper-mcp"
description: "A comprehensive Model Context Protocol (MCP) server for accessing and analyzing Polish legal acts from the Sejm API, enabling AI-powered legal research and document analysis."
readmeQualityOk: true
url: "https://github.com/numikel/law-scrapper-mcp"
homepage: "https://michalsk.pl"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["ai-agents", "eli", "legaltech", "mcp", "mcp-server", "model-context-protocol", "polish-law", "python", "sejm-api"]
stars: 25
forks: 7
openIssues: 4
closedIssues: 34
watchers: 1
contributors: 4
recentReleases: 10
createdAt: "2025-10-17T09:05:01Z"
lastCommitAt: "2026-12-31T11:25:29Z"
lastReleaseAt: "2026-12-26T09:45:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 95
undervaluedScore: 73
maintainers: ["numikel", "dependabot[bot]", "mskaminski"]
openGraphImageUrl: "https://opengraph.githubassets.com/831ea397dc0eacc51162d0bb42d6bc671d0834665bbc307a0919e4f052334a6b/numikel/law-scrapper-mcp"
---

# Law Scrapper MCP

A comprehensive Model Context Protocol (MCP) server for accessing and analyzing Polish legal acts from the Sejm API, enabling AI-powered legal research and document analysis.

## Features

- **Comprehensive legal act access** - Full access to Polish legal acts from Dziennik Ustaw (DU) and Monitor Polski (MP)
- **Advanced search and filtering** - Multi-criteria search by date, type, keywords, publisher, and status
- **Result Store with chained filtering** - Store search results and filter with regex, type/status/year match, date ranges, sorting
- **Document Store pattern** - Load acts into memory for efficient section-level navigation and search
- **Detailed document analysis** - Metadata, structure, references, and content retrieval
- **Content processing** - Automatic PDF-to-text and HTML-to-Markdown conversion
- **Date calculations** - Specialized date utilities for legal document analysis
- **System metadata** - Keywords, statuses, document types, and institution data
- **Official MCP SDK** - Built with `mcp[cli]==2.4.1` and `MCPServer`; STDIO and stateless Streamable HTTP transports
- **Async HTTP client** - Efficient httpx client with retry logic and…
