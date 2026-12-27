---
repo: "bytes0xcr6/Front-Running-Bot"
name: "Front-Running-Bot"
description: "Front Running / Sniper / Sandwich Bot for Pancake Swap"
readmeQualityOk: true
url: "https://github.com/bytes0xcr6/Front-Running-Bot"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 31
forks: 9
openIssues: 0
closedIssues: 3
watchers: 5
contributors: 2
recentReleases: 0
createdAt: "2023-03-10T13:02:05Z"
lastCommitAt: "2026-12-27T15:41:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 57
maintainers: ["claude", "bytes0xcr6"]
openGraphImageUrl: "https://opengraph.githubassets.com/4d5169843d0f4d1103e0ac68382f934fbb6c1dcf94a8c20e9ad3e51fc527fb07/bytes0xcr6/Front-Running-Bot"
---

# Arbitrage Bot and Sandwich Detector

Two programs for exchanges built like Uniswap V2, V3 and V4, Algebra (QuickSwap, Camelot, THENA...) and PancakeSwap Infinity, on 29 chains:

| Program | What it does | Sends transactions? |
| --- | --- | --- |
| **Arbitrage bot** (`npm start <chain>`) | Finds the same tokens priced differently in two or three pools and closes the gap in a single transaction. | Only with `--live`. By default it only simulates. |
| **Sandwich detector** (`npm run detect`) | Reports sandwich attacks on PancakeSwap as they land in a block. | Never. |

Version 1 of this repository was a sandwich bot. Version 2 does not attack anybody's trade: the arbitrage it does happens *after* trades are confirmed, and brings pool prices back in line.
