---
repo: "UpstageAI/korean-tax-mcp"
name: "korean-tax-mcp"
description: "Korean tax law MCP server for AI agents: NTS rulings, court and tribunal cases, statutes as in force on any date, 96 tax treaties and treaty withholding rates, residency and PE tests, transfer pricing. For Korean companies, foreign companies, expats and Korean subsidiaries. | Korean tax-law basis MCP"
originalDescription: "Korean tax law MCP server for AI agents: NTS rulings, court and tribunal cases, statutes as in force on any date, 96 tax treaties and treaty withholding rates, residency and PE tests, transfer pricing. For Korean companies, foreign companies, expats and Korean subsidiaries. | 한국 세법 근거 MCP"
descriptionLang: "ko"
readmeQualityOk: true
url: "https://github.com/UpstageAI/korean-tax-mcp"
homepage: "https://upstageai.github.io/korean-tax-mcp/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["korea", "korean", "mcp", "mcp-server", "model-context-protocol", "solar", "tax", "tax-law", "upstage", "ai-agent"]
stars: 16
forks: 5
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-01T09:38:32Z"
lastCommitAt: "2026-12-25T10:59:09Z"
lastReleaseAt: "2026-10-16T00:51:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 54
maintainers: ["seungmiyoon"]
openGraphImageUrl: "https://opengraph.githubassets.com/fb5bdbd8e93dd59c5c05bf2170b9a04a3b66884af867b0e61b11eacf30742eaa/UpstageAI/korean-tax-mcp"
---

# korean-tax-mcp — Korea Tax Law MCP (Korean Tax Law)

This is an MCP server that, when you ask an AI about a tax law issue, retrieves **the statutory provisions in force at that time, along with National Tax Service rulings, court decisions, and Tax Tribunal decisions, with their document numbers and links** (the full profile has 62 business tools: 61 are read-only, and only `build_tax_memo` saves one Word file. The full list adds one read-only tool, `find_tool`). It covers in-force texts as of a reference date, supplementary provisions and attached tables, National Tax basic circulars and enforcement standards, tax treaties with 96 countries and their withholding rates, the three-step resident determination and domestic permanent establishment (PE) tests, transfer pricing, and 17 guides to requirements by tax year (tax credits, exemptions and reductions, income types, one-household-one-home, family business inheritance, VAT exemptions, nominee ownership, and tax crimes). All tools return English results with `lang="en"`. Calculations and legal-form documents are handled by the companion server [korean-tax-calc-mcp](https://github.com/UpstageAI/korean-tax-calc-mcp) (141 tools).
