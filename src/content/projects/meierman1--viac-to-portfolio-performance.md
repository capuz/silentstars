---
repo: "meierman1/viac_to_portfolio-performance"
name: "viac_to_portfolio-performance"
description: "Code to transfer VIAC 3A investment data to Portfolio Performance (open source software)"
readmeQualityOk: true
url: "https://github.com/meierman1/viac_to_portfolio-performance"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [47, 38]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2025-01-09T08:23:42Z"
lastCommitAt: "2026-12-20T14:56:22Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 55
undervaluedScore: 34
maintainers: ["meierman1"]
openGraphImageUrl: "https://opengraph.githubassets.com/899262b0445af85437541e56911b07e43ffa89cc8122e521273556978e9abcf6/meierman1/viac_to_portfolio-performance"
---

# VIAC 3a → Portfolio Performance

Transfers your VIAC pillar 3a history into
[Portfolio Performance](https://www.portfolio-performance.info/).

VIAC has no export, so the data is taken out of the web app itself:
`viac_capture.js` collects it in your browser, `viac_to_pp.py` turns it into CSV
files you can import.

```bash
pip install -r requirements.txt
```

## 1. Export from VIAC

Log into <https://app.viac.ch>, set the language to German or English (the PDFs
have to be in one of those), open the DevTools console (F12), then paste in all of
[`viac_capture.js`](https://github.com/meierman1/viac_to_portfolio-performance/blob/HEAD/viac_capture.js). Chrome and Edge ask you to type
`allow pasting` first.

Then **open one of your portfolios**. That is the whole procedure: the rest
happens by itself, ending in a `viac_export.zip` containing `transactions.json`
and one PDF per buy, sell and fund merger.

Useful in the console: `viac.status()`, `viac.run()`, `viac.portfolios()`.
