---
repo: "Abhist17/ukiyo"
name: "ukiyo"
description: "Ukiyo: an honest LVR-based scoreboard for curated liquidity on Uniswap v4 (UHI11 hookathon)"
readmeQualityOk: true
url: "https://github.com/Abhist17/ukiyo"
homepage: "https://ukiyo-ochre.vercel.app"
language: "TypeScript"
languages: ["TypeScript", "Solidity"]
languagePcts: [52, 30]
topics: ["defi", "foundry", "hookathon", "liquidity-provider", "lvr", "solidity", "unichain", "uniswap", "uniswap-hooks", "uniswap-v4"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-19T14:43:51Z"
lastCommitAt: "2026-11-30T12:38:03Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 49
maintainers: ["Abhist17"]
openGraphImageUrl: "https://opengraph.githubassets.com/dedc9903c65267e8c2fd3877ac5342a1b8ebfc0340ba09e48fa9194429a1875f/Abhist17/ukiyo"
---

**The problem.** Curators manage Uniswap liquidity for depositors, and everyone ranks them by fee APR. But
arbitrageurs pay fees while taking more than they pay, so fee APR rewards the curator who trades most against them. On
a year of BTC/USD prices it ranks the tight-range curator first by more than twice the runner-up, when its true hedged
P&L is third, and a curator earning 5,857 bps of fees is losing money. Whoever ranks curators decides where liquidity
goes, and today's ranking is wrong.

Ukiyo is a Uniswap v4 hook that measures, block by block and with no oracle, how much skill each liquidity curator
actually has. Every curator runs a hook-owned position ("sleeve") in a hook-exclusive pool, and the hook keeps a
ledger per sleeve:

```
Edge = user fees + user price impact − arbitrage loss
```

Built for the Uniswap Hook Incubator, cohort 11 (theme: *Active Management and Curation*).
