---
repo: "ChardXBT/auto-lister"
name: "auto-lister"
description: "Multi-account CS2 inventory manager that automates listings, pricing, sales tracking, and profit reporting."
readmeQualityOk: true
url: "https://github.com/ChardXBT/auto-lister"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 14
forks: 2
openIssues: 3
closedIssues: 37
watchers: 3
contributors: 3
recentReleases: 0
createdAt: "2026-02-22T17:43:10Z"
lastCommitAt: "2026-12-28T12:12:13Z"
status: "thriving"
tags: []
healthScore: 97
undervaluedScore: 59
maintainers: ["github-actions[bot]", "ChardXBT"]
openGraphImageUrl: "https://opengraph.githubassets.com/c958e33535e616a222aea5d8c421602affd50cc602105975845972502990c68d/ChardXBT/auto-lister"
---

See https://github.com/ChardXBT/CS2-Marketplace-Trading-System for README.

Multi-account feature-gating, state ownership, validation, and failure semantics are documented in [PORTFOLIO_OPERATIONS.md](https://github.com/ChardXBT/auto-lister/blob/HEAD/PORTFOLIO_OPERATIONS.md). Missing/blank `AUTO_LISTER_ACCOUNTS` remains Main-only.

Operator guides (git-crypt encrypted): `DEV_LOG.md` (runbook), `TRADE_REVERSALS.md` (automatic reversal detection and recovery), `AUCTION_FALLBACK.md` (moving idle buy-now listings to auction).

Config Example:
        {
            "name": "",
            "asset_id": "",
            "reserve_price": ,
            "description": "",
            "cost": ,
            "marketplace": "",
            "decrease": 0,
            "lowest_sell": null
        }
