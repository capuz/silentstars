---
repo: "Mike-io-hash/satsgate"
name: "satsgate"
description: "Charge AI agents in Lightning and USDC on the same 402. Payments go straight to your wallet. No node, no custody. 500 free unlocks a month."
readmeQualityOk: true
url: "https://github.com/Mike-io-hash/satsgate"
homepage: "https://api.satsgate.org/docs"
language: "Python"
languages: ["Python"]
languagePcts: [97]
topics: ["ai-agents", "api-monetization", "bitcoin", "l402", "lightning", "paywall", "ai-payments", "base", "mcp", "usdc"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-03-04T22:05:43Z"
lastCommitAt: "2026-12-04T20:29:29Z"
lastReleaseAt: "2026-11-27T01:26:27Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 78
maintainers: ["cursoragent", "Mike-io-hash"]
openGraphImageUrl: "https://opengraph.githubassets.com/be1f4df8cebb216ddc3dbcee6953146d22580fc62d2be07639df531fe578b2cb/Mike-io-hash/satsgate"
---

# Satsgate

**Charge AI agents in Lightning and USDC on the same 402. Payments go straight to your wallet. 500 free unlocks a month.**

Satsgate is a paywall for an HTTP API or a remote MCP server. The buyer pays the seller's wallet directly, in Lightning or in USDC on Base, on the same 402. Satsgate keeps a prepaid service balance for the seller and debits a fee after the free quota.

Fastest path: `satsgate init`

```bash
uvx satsgate init
```

Once you have a Lightning Address, `satsgate try` shows a real payment unlock a request in about five minutes, before you configure your own paywall. It pays a demo paywall in the same process, to your own address:

```bash
uvx satsgate try
```

No Lightning Address yet? `satsgate try` and `satsgate init` list providers that advertised LUD-21 verify on a given date. The live check on your own address is what counts.
