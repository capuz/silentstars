---
repo: "cyanheads/secedgar-mcp-server"
name: "secedgar-mcp-server"
description: "Query SEC EDGAR filings, XBRL financials, and company data via MCP. STDIO or Streamable HTTP."
readmeQualityOk: true
url: "https://github.com/cyanheads/secedgar-mcp-server"
homepage: "https://www.npmjs.com/package/@cyanheads/secedgar-mcp-server"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["edgar", "financial-data", "mcp", "mcp-server", "model-context-protocol", "sec", "sec-edgar", "typescript", "xbrl", "filings"]
stars: 12
forks: 4
openIssues: 6
closedIssues: 287
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-03-24T08:44:44Z"
lastCommitAt: "2026-12-13T18:02:24Z"
lastReleaseAt: "2026-06-01T10:21:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 98
undervaluedScore: 66
maintainers: ["cyanheads"]
openGraphImageUrl: "https://opengraph.githubassets.com/8fd2e6c9d876721cd3ebf334f6ecc2116e05267877ade2f5d1741412e07eae82/cyanheads/secedgar-mcp-server"
fundingLinks: ["GITHUB:https://github.com/cyanheads", "BUY_ME_A_COFFEE:https://buymeacoffee.com/cyanheads"]
---

**Public Hosted Server:** [https://secedgar.caseyjhand.com/mcp](https://secedgar.caseyjhand.com/mcp)

---

## Overview

SEC EDGAR filings, financials, and ownership data. Look up companies by ticker, name, or CIK, search filings back to 1993, compare financials across companies, and trace ownership through insider trades, 13F holdings, 13D/13G blockholders, and fund portfolios. No API key required.

### Tools

| Tool | Description |
|:---|:---|
| `secedgar_company_search` | Find companies and retrieve entity info with optional recent filings |
| `secedgar_search_filings` | Search EDGAR filings since 1993: full text from 2001, archive browse before that |
| `secedgar_get_filing` | Fetch a filing's metadata and document text, paged, by section, or at a phrase |
| `secedgar_get_financials` | Get historical XBRL financial data for one company and concept |
| `secedgar_get_snapshot` | One-call financial profile: the latest value of every supported concept |
| `secedgar_get_material_events` | 8-K filings with item codes decoded and filterable |
