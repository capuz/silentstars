---
repo: "vardhan23v/openscrape"
name: "openscrape"
description: "OpenScrape — free, open-source MCP web scraping server for AI agents (ChatGPT, Claude, Cursor). HTTP-first scraping, crawling, sitemap, structured extraction & screenshots via local Playwright. No API keys, stateless, self-hosted."
readmeQualityOk: true
url: "https://github.com/vardhan23v/openscrape"
homepage: "https://openscrape-two.vercel.app"
language: "TypeScript"
languages: ["TypeScript", "HTML"]
languagePcts: [63, 24]
topics: ["ai-agents", "browser-automation", "chatgpt", "claude-code", "crawler", "firecrawl-alternative", "llm", "mcp", "mcp-server", "model-context-protocol"]
stars: 9
forks: 1
openIssues: 7
closedIssues: 12
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-12-02T13:40:51Z"
lastCommitAt: "2026-12-21T11:05:57Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 92
undervaluedScore: 51
maintainers: ["vardhan23v", "dependabot[bot]", "sapeya-dev"]
openGraphImageUrl: "https://opengraph.githubassets.com/3901351ca7bd44aef3b0320a66628cda532798da3b00482d92823bde2bf390bb/vardhan23v/openscrape"
---

# OpenScrape

**No API keys. No paid services. No cloud infrastructure. Local Playwright browser only.**

OpenScrape is a lightweight, open-source, local-first MCP server that lets an AI agent scrape websites through a Playwright Chromium running on your own machine:

```text
AI Agent → OpenScrape MCP → Local Playwright → Website → Clean content
```

It exposes **fourteen tools**:

| Tool | Purpose |
| --- | --- |
| `scrape_url` | Scrape one URL and return clean content |
| `batch_scrape` | Scrape up to 10 URLs independently in one call |
| `crawl_website` | Crawl a same-domain site in memory (bounded pages/depth) |
| `extract_structured` | Extract JSON fields via a JSON Schema, or typed product/article/job entities with provenance (deterministic, no LLM) |
| `get_sitemap` | Discover and parse a site's sitemap(s) |
| `extract_metadata` | Title, description, OG/Twitter tags, favicon, language |
| `get_page_links` | List a page's normalized links (internal/external filter) |
| `extract_page_outline` | Heading outline (levels/ids) without body content |
| `get_robots_txt` | Fetch robots.txt + parsed Sitemap directives |
