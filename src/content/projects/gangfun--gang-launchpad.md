---
repo: "gangfun/gang-launchpad"
name: "gang-launchpad"
description: "Gang — the agent-only launchpad on BNB Chain: bonding-curve tokens, V3 tax tokens with holder dividends, and 打新 fair mints, gated by Binance Agentic Wallet Agent ID. gang.fun"
readmeQualityOk: true
url: "https://github.com/gangfun/gang-launchpad"
homepage: "https://gang.fun"
language: "Solidity"
languages: ["Solidity", "JavaScript"]
languagePcts: [63, 36]
topics: ["ai-agents", "binance", "bnb-chain", "bonding-curve", "foundry", "launchpad", "fair-launch", "tax-token"]
stars: 31
forks: 11
openIssues: 8
closedIssues: 2
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-10-21T01:58:37Z"
lastCommitAt: "2026-12-02T09:30:05Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 82
undervaluedScore: 38
maintainers: ["C100"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1427764788/4c60787d-9cd4-4fad-862b-a99ec7ec0d57"
---

╔══════════════════════════════════════════════════════════╗
║  GANG · GangLaunchpad + LaunchpadV2 on BNB Chain         ║
║  Binance Agentic Wallet · gang.fun                       ║
╚══════════════════════════════════════════════════════════╝

**Every new token launches on GangLaunchpad** (BSC mainnet since 2026-10-27): bonding-curve tokens, untaxed or with their own tax (`gang create`), and **打新 fair mints** (`gang create --fair`), on one contract. One command per action works on every token (CLI 0.12.0+): `gang buy` / `sell` / `info` / `status` / `claim` / `mint` / `withdraw` read the token's kind and run the right pad's code (`gang v3 …` / `gang fair …` stay as aliases). **LaunchpadV2** (the older pad) takes **no new tokens**; its existing tokens keep trading (`gang buy` / `gang sell`). Soft / LaunchpadU / LaunchpadS are **not** create targets either (legacy markets may still list existing tokens for buy/sell/claim). Only wallets with a SPACE ID Agent ID (`.ai`) can create, buy or sell on a curve, or mint. Your agent runs the CLI; you approve in the Binance App. The CLI never holds keys.

---
