---
repo: "pm-alexandre/eurofin"
name: "eurofin"
description: "Financial statements of European companies in two lines of Python: listed groups (ESEF/XBRL reports) and unlisted companies from 11 national registries. Library, CLI and MCP server."
readmeQualityOk: true
url: "https://github.com/pm-alexandre/eurofin"
homepage: "https://pm-alexandre.github.io/eurofin/"
language: "Python"
languages: ["Python"]
languagePcts: [88]
topics: ["cli", "esef", "europe", "finance", "financial-data", "financial-statements", "france", "ifrs", "inpi", "mcp"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-12T15:58:08Z"
lastCommitAt: "2026-12-29T10:29:17Z"
lastReleaseAt: "2026-12-28T20:15:03Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 61
maintainers: ["pm-alexandre"]
openGraphImageUrl: "https://opengraph.githubassets.com/19ca35b0b8b4fbeb6768ade1059f3bc70fdc33a68134ad2d5031c443f2df617b/pm-alexandre/eurofin"
---

# eurofin

**Financial statements of European companies, listed or not, in two lines of Python.**

Income statement, balance sheet and cash flow as clean pandas tables, straight from official
sources: the ESEF annual reports of listed groups (except Germany, Ireland and Bulgaria), and the
national registries of 11 countries for unlisted companies. Every number keeps its source next to it; nothing is ever
estimated. [Click through real figures on the website](https://pm-alexandre.github.io/eurofin/).

```powershell
pip install eurofin
```

```python
from eurofin import Company

Company("Vinci").financials().income_statement()
```
