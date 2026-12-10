---
repo: "algotables/algotables.github.io"
name: "algotables.github.io"
description: "ALGO Tables Repository"
readmeQualityOk: true
url: "https://github.com/algotables/algotables.github.io"
homepage: "https://algotables.github.io"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [97]
topics: ["algorand", "blockchain", "defi"]
stars: 8
forks: 1
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2022-05-20T22:00:21Z"
lastCommitAt: "2026-12-10T12:03:49Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 80
maintainers: ["claude", "algotables"]
openGraphImageUrl: "https://opengraph.githubassets.com/fda4d2da41b012876ea62211e79acd25ae71db68eaae96eca3a0b4a637cd6fc1/algotables/algotables.github.io"
postedAt: "2026-09-02T08:09:50.581Z"
---

# ALGO Tables

Independent tables built straight from the Algorand chain, live at https://algotables.github.io.

- **Security Budget**: who pays Algorand's validators, how much fees cover, and how long the FeeSink lasts.
- **Stake**: every account that proposed a block in the last 90 days, with its blocks against what its stake predicts.

Each page explains how its numbers are made, and every table downloads as CSV or JSON from `/data` (see `/data/manifest.json` for freshness).

## How it works

`collect/` is a Node 22 collector with no dependencies. A GitHub Actions job (`.github/workflows/collect.yml`) runs it about every 15 minutes:

1. Read new block headers, online stake, the FeeSink balance, proposer accounts and NFD names from Nodely's free API, NFD and CoinGecko.
2. Spend whatever budget is left filling in history back to January 2025.
3. Check that every round is counted exactly once; if anything fails, nothing is published.
4. Render static pages plus CSV and JSON, push the output and the collector's state to the `site` branch, and deploy it to GitHub Pages.
