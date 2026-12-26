---
repo: "edgepillar/zenon-x402-poc"
name: "zenon-x402-poc"
description: "This experimental project explores how Zenon can serve as a settlement rail  for HTTP-native payments between AI agents, APIs, and autonomous  services."
readmeQualityOk: true
url: "https://github.com/edgepillar/zenon-x402-poc"
homepage: "https://zenon.network"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [90]
topics: ["x402", "x402-agent", "x402-api", "x402-demo", "x402-facilitator", "x402-payment", "x402-payments", "x402-protocol", "x402-services", "x402protocol"]
stars: 5
forks: 2
openIssues: 4
closedIssues: 10
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-08-14T09:17:51Z"
lastCommitAt: "2026-12-26T23:46:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 60
maintainers: ["edgepillar"]
openGraphImageUrl: "https://opengraph.githubassets.com/9db62af9b883e3c1a7bc750c8a776479dbe17fcad601f1bccd7ccbf3f37dad23/edgepillar/zenon-x402-poc"
---

# Zenon x402 Prototype

This research project explores how Zenon can settle HTTP payments using
[x402](https://www.x402.org/) v2's `exact` scheme. The buyer authorizes a Zenon
`UserSend` block. The facilitator checks its binding to the selected resource
and payment terms before settlement.

The prepaid API-credit candidate extends that design to one Zenon funding
operation, one grant, and many metered API requests. The provider accounts for
service units locally and ties recovery to the original payment and request.

## What you can do with it

Everything here works only on the testnet.
