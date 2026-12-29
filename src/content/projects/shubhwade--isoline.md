---
repo: "shubhwade/isoline"
name: "isoline"
description: "Financial statement analysis for any stock. Piotroski, Altman Z, Beneish M - one command.\""
readmeQualityOk: true
url: "https://github.com/shubhwade/isoline"
homepage: "https://isolinee.vercel.app"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [77, 23]
stars: 8
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 8
createdAt: "2026-06-19T09:18:30Z"
lastCommitAt: "2026-12-29T11:57:19Z"
lastReleaseAt: "2026-11-26T22:00:38Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 84
undervaluedScore: 60
maintainers: ["claude", "shubhwade", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f766aba5cf6e183cd707104d81f923daf8767b871f1c71781b1018bb6b69792a/shubhwade/isoline"
---

Piotroski, Altman and Beneish scores, quality metrics and print-ready reports for any listed company, from your terminal.</p>

```bash
pip install isoline
isoline scan AAPL
```

## What you get

The new research commands below are in the **0.10.0 preview**. Install from this checkout with `python -m pip install .` until the release is published.

| | |
|---|---|
| **Scores** | Piotroski F (9 signals), Altman Z-double-prime, Beneish M (8 variables) |
| **Quality** | DuPont ROE, ROIC, FCF margin, accruals, cash conversion cycle, dilution |
| **Statements** | `isoline statements AAPL`: income statement, balance sheet and cash flow for four years, as reported |
