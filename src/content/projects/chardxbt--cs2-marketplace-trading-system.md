---
repo: "ChardXBT/CS2-Marketplace-Trading-System"
name: "CS2-Marketplace-Trading-System"
description: "Python-based trading system for CS2 marketplaces, with automated buy orders, inventory management, price monitoring, and failure recovery."
readmeQualityOk: true
url: "https://github.com/ChardXBT/CS2-Marketplace-Trading-System"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 13
forks: 4
openIssues: 29
closedIssues: 4
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-04-13T01:13:35Z"
lastCommitAt: "2026-12-01T21:50:42Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 78
undervaluedScore: 44
maintainers: ["github-actions[bot]", "ChardXBT"]
openGraphImageUrl: "https://opengraph.githubassets.com/e055d52caa3ab531831e78f4c7eef688407fad8ee1dde793fc3c88d60bf3a1bc/ChardXBT/CS2-Marketplace-Trading-System"
---

# CS2 Marketplace Trading System

A modular automation platform for CS2 marketplace trading, built with Python and JavaScript/Node.js. This repository contains the core buy-order monitor. The broader system coordinates 12+ services across order management, market discovery, inventory management, and deal analysis on CSFloat, CS.MONEY, Skinport, Skins.com, SkinSwap, BUFF, and the Steam Community Market.

The system has processed over 200,000 marketplace listings, executed 1,000+ successful trades, and generated over US$4,000 in profit across multiple CS2 marketplaces.

## System in action

The services report their work through Discord. These captures show live bot notifications from October 13, 2026.

### Buy-order monitoring

The monitor updates bids in place and reports the new bid, competing price, and winning status.

### Verified auto-buyer purchases

The [CSMarket Auto Buyer](https://github.com/ChardXBT/Csmarket-Auto-Buyer) reports the matched target, purchase price in cents, and `direct_purchase_confirmed` result.
