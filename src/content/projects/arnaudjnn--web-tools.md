---
repo: "arnaudjnn/web-tools"
name: "web-tools"
description: "Power your AI apps with the world's most accurate open source web search"
readmeQualityOk: true
url: "https://github.com/arnaudjnn/web-tools"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [67, 32]
stars: 6
forks: 6
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 15
recentReleases: 0
createdAt: "2026-02-08T17:19:03Z"
lastCommitAt: "2026-12-24T10:48:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 87
undervaluedScore: 78
maintainers: ["arnaudjnn"]
openGraphImageUrl: "https://opengraph.githubassets.com/1185f91b2e01fbf4e4b94597161008336bbc4367746e2cd40ab4932b90ec1509/arnaudjnn/web-tools"
---

# Web Tools

**Web tools for AI agents to search, read, and act on the web, on your own infrastructure.**

Twenty-one tools your agent calls over [MCP](https://modelcontextprotocol.io/), REST, or a CLI:

- **Search**: `web_search` (SearXNG metasearch: Google, Brave, DuckDuckGo and more; `formats` scrapes each result, as Firecrawl's `/search`), and `web_company_site` (a company's own website from its name, proved by the VAT number the site prints)
- **Read**: `web_fetch` returns clean markdown, or Firecrawl-style `formats` (links, emails, phone numbers, VAT numbers), plus `web_html`, `web_crawl`, `web_map`, `web_screenshot`, `web_pdf`, `web_bytes`, and the Wayback Machine (`web_snapshots`, `web_archive`)
- **Act**: `web_form_submit` fills and submits a form with a guarded single POST; `web_execute_js`, `web_eval` and `web_spa_fetch` drive pages in a real browser, and `web_session` holds a named page (a login) across calls
- **Operate**: `web_recycle` (fresh browser and exit IP), `web_usage_stats` (call counts and proxy cost)
