---
repo: "Darkroaster/pubmearch"
name: "pubmearch"
description: "A PubMed MCP server."
originalDescription: "A PubMed MCP server."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Darkroaster/pubmearch"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 150
forks: 26
openIssues: 1
closedIssues: 3
watchers: 11
contributors: 2
recentReleases: 3
createdAt: "2025-04-05T16:13:23Z"
lastCommitAt: "2026-12-18T05:38:41Z"
lastReleaseAt: "2026-12-18T05:41:31Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 95
undervaluedScore: 35
maintainers: ["Darkroaster"]
openGraphImageUrl: "https://opengraph.githubassets.com/12361642841a7afa24c0fa062d1a19c063a0bfc7b2700b3d694afdc42ea2ff1d/Darkroaster/pubmearch"
---

# Pubmearch · PubMed Analysis MCP Server

Search PubMed, save results, and analyze keyword and publication trends over MCP stdio. Requires Python 3.10+.

## Install and run

Run from the repository root.

```bash
python -m venv .venv
# Windows PowerShell: .\.venv\Scripts\Activate.ps1
# macOS / Linux: source .venv/bin/activate
python -m pip install -e .
```

Set `NCBI_USER_EMAIL` for NCBI searches. An [NCBI API key](https://www.ncbi.nlm.nih.gov/account/) is optional and can be provided via `NCBI_USER_API_KEY`. Keep credentials out of version control.

If you use [uv](https://github.com/astral-sh/uv), you can also run `uv run python -m pubmearch.server` from the repository root. The existing `uv run --directory <project-root> -m pubmearch.server` configuration still works.

Use the installed `pubmearch_mcp` in your MCP client. The example configuration is for Windows; replace it with your actual paths and email address. Use absolute paths and your own address. On macOS/Linux the executable is `.venv/bin/pubmearch_mcp`.
