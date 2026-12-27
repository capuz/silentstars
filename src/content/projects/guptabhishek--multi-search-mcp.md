---
repo: "guptabhishek/multi-search-mcp"
name: "multi-search-mcp"
description: "Multi search MCP server"
readmeQualityOk: true
url: "https://github.com/guptabhishek/multi-search-mcp"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["mcp", "mcp-server", "multiple-search-engine", "multiple-searching", "search-mcp", "brave-search", "brave-search-ai", "duckduckgo-search", "google-search", "google-search-mcp"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2025-05-07T14:22:46Z"
lastCommitAt: "2026-12-27T07:44:52Z"
lastReleaseAt: "2025-08-03T10:09:30Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 83
undervaluedScore: 43
maintainers: ["guptabhishek"]
openGraphImageUrl: "https://opengraph.githubassets.com/bc29890286fc37e7f8a286d17120d2f1204869439912d200bd87a55efa46406b/guptabhishek/multi-search-mcp"
---

# MCP Search Server (v3)

A unified, lightweight MCP server **and** CLI for web search and URL-to-Markdown scraping across free-quota providers. One eligible provider is selected per request by strategy and weight — there is no hidden fallback chain, no local quota ledger, and no cache. If the selected provider fails, the error is returned directly.

## Features

- **3 MCP tools** (stdio transport): `search`, `scrape`, `providers`
- **Thin CLI** with `search`, `scrape`, and `providers` subcommands
- **10 providers:**
  - Search-only: `linkup`, `brave`, `gemini` (Google Search Grounding), `duckduckgo`
  - Crawler-only: `local_http`, `jina`, `cloudflare`, `firecrawl`
  - Dual (search + scrape): `tavily`, `exa`
- **Weighted / random / priority selection** with per-provider `PROVIDER_WEIGHTS` overrides (in-memory smooth weighted round-robin in MCP mode, weighted random in CLI mode)
- **Pool split (`CRAWLING_ENABLED=true`):** keeps dual providers (`tavily`, `exa`) dedicated to scraping so search doesn't drain crawler credits
- **Common `.env` file support:** configure keys once in `~/.config/multi-search-mcp/.env` (or `MCP_SEARCH_ENV_FILE`) across all MCP clients and CLI sessions
