---
repo: "afu-it/mpg"
name: "mpg"
description: "Compare fees of 81 Malaysian payment gateways (FPX, card, e-wallet, DuitNow QR, BNPL), straight from official pricing pages. Free JSON API and MCP server."
readmeQualityOk: true
url: "https://github.com/afu-it/mpg"
homepage: "https://malaysiapg.com.my"
language: "Astro"
languages: ["Astro", "TypeScript"]
languagePcts: [54, 46]
topics: ["payment-gateway", "malaysia-payment-gateway", "astro", "bnpl", "duitnow", "ewallet", "fintech", "fpx", "malaysia", "mcp-server"]
stars: 13
forks: 3
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-06-24T04:46:13Z"
lastCommitAt: "2026-12-28T07:56:32Z"
lastReleaseAt: "2026-10-21T05:01:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 61
undervaluedScore: 37
maintainers: ["afu-it"]
openGraphImageUrl: "https://opengraph.githubassets.com/70cfcbe5829c3c47d1bb7201e65e837a793e9839694198f4894ca4f70916efa0/afu-it/mpg"
---

Compare the fees of every Malaysian payment gateway: FPX, cards, e-wallets, DuitNow QR and BNPL.<br>
  Every number comes from the provider's official pricing page.

## What you get

- **Fees from each provider's official pricing page**, each with a source link and a `verified_date`
- **Ranked by real cost**: estimated fee on a RM100 sale, blending FPX, card and e-wallet 50/30/20. Gateways that don't publish comparable rates are listed as "on request", never guessed
- **Filters that matter to sellers**: channels, BNM register, API and MCP support, [sign-up without SSM](https://malaysiapg.com.my/best/payment-gateway-without-ssm/) and [same-day payout](https://malaysiapg.com.my/best/fastest-settlement/), each backed by a quote from the gateway's own page
- **English and Bahasa Malaysia** on every page
- **Free JSON API**: [`/api/gateways.json`](https://malaysiapg.com.my/api/gateways.json), plus `/api/gateways/<slug>.json` per gateway
- **MCP server for AI agents**: `https://mcp.malaysiapg.com.my/mcp` (source in [`mcp/`](https://github.com/afu-it/mpg/blob/HEAD/mcp/))
- Guides for merchants and developers at [/learn](https://malaysiapg.com.my/learn/) and…
