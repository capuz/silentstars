---
repo: "AKzar1el/mcp-gsc"
name: "mcp-gsc"
description: "Google Search Console MCP server for SEO analytics, search performance, clicks, impressions, keyword rankings, URL inspection and sitemaps. Google OAuth, eligible indexing workflows and self-hosting on Cloudflare Workers or locally."
readmeQualityOk: true
url: "https://github.com/AKzar1el/mcp-gsc"
homepage: "https://digestseo.com/gsc-mcp/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["ai-tools", "claude", "cloudflare-workers", "cursor", "gsc", "mcp", "mcp-server", "model-context-protocol", "oauth", "search-analytics"]
stars: 9
forks: 5
openIssues: 1
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 7
createdAt: "2026-06-02T18:31:03Z"
lastCommitAt: "2026-12-15T10:07:49Z"
lastReleaseAt: "2026-09-21T13:52:01Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 80
undervaluedScore: 55
maintainers: ["AKzar1el"]
openGraphImageUrl: "https://opengraph.githubassets.com/ca10e5b7d5e3bf1351ba68efb09dadcbe350cc9b0707fa42be636c32d01b656e/AKzar1el/mcp-gsc"
---

# mcp-gsc

Part of the **[DigestSEO](https://digestseo.com/)** suite of open-source SEO tools.

- Product: [digestseo.com/gsc-mcp](https://digestseo.com/gsc-mcp/)
- Engineering case study: [DigestSEO MCP Suite — AI visibility, Search Console, web validation, and trend intelligence](https://tomiseregi.si/projects/digestseo-mcp-suite)
- Support: [digestseo.com/support](https://digestseo.com/support/)
- Privacy: [digestseo.com/privacy](https://digestseo.com/privacy/)

The self-hosting launcher is available as [`@digestseo/mcp-gsc`](https://www.npmjs.com/package/@digestseo/mcp-gsc). For new analytics/reporting-only connections, explicitly start in read-only mode:

```bash
GSC_ACCESS_MODE=readonly npx -y @digestseo/mcp-gsc
```

On Windows PowerShell, use `$env:GSC_ACCESS_MODE = 'readonly'` followed by `npx -y @digestseo/mcp-gsc` instead. Supply your own Google OAuth and encryption settings from [SETUP.md](https://github.com/AKzar1el/mcp-gsc/blob/HEAD/SETUP.md) before starting either command.
