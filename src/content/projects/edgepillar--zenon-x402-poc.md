---
repo: "edgepillar/zenon-x402-poc"
name: "zenon-x402-poc"
description: "This experimental project explores how Zenon can serve as a settlement rail  for HTTP-native payments between AI agents, APIs, and autonomous  services."
readmeQualityOk: true
url: "https://github.com/edgepillar/zenon-x402-poc"
homepage: "https://zenon.network"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [94]
topics: ["x402", "x402-agent", "x402-api", "x402-demo", "x402-facilitator", "x402-payment", "x402-payments", "x402-protocol", "x402-services", "x402protocol"]
stars: 5
forks: 2
openIssues: 5
closedIssues: 8
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-08-14T09:17:51Z"
lastCommitAt: "2026-12-13T18:16:23Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 91
undervaluedScore: 58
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

## Try the mock demo

Use Node.js 24 and npm.

```sh
git clone https://github.com/edgepillar/zenon-x402-poc.git
cd zenon-x402-poc
npm run demo
```

The mock demo shows the HTTP 402 challenge, a mock settlement, and the protected
response in one process. It uses a local fetch adapter and requires no package
installation, wallet, listener, or network connection.

For the separate prepaid credit example, use `npm run --silent demo:service-credit`.
It demonstrates three unique requests and exact replay against a mock grant.
