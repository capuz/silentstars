---
repo: "BrKDDD/kite-x402-hono"
name: "kite-x402-hono"
description: "Bun/Hono wrapper for x402 paid HTTP APIs on Kite, with payment-flow tests and npm packaging"
readmeQualityOk: true
url: "https://github.com/BrKDDD/kite-x402-hono"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 31
forks: 57
openIssues: 32
closedIssues: 71
watchers: 0
contributors: 44
recentReleases: 0
createdAt: "2026-09-19T03:01:50Z"
lastCommitAt: "2026-12-18T05:39:57Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 88
undervaluedScore: 49
maintainers: ["BrKDDD", "Niri7981", "Zymonody7"]
openGraphImageUrl: "https://opengraph.githubassets.com/23d7f36a5180e3a89f3832e3a2ac312d24cbba7f1f757c58da7a2e70023dd9cd/BrKDDD/kite-x402-hono"
---

# Kite x402 Hono

中文文档：[README.zh-CN.md](https://github.com/BrKDDD/kite-x402-hono/blob/HEAD/README.zh-CN.md)

A Bun/Hono reverse-proxy template for paid HTTP APIs on Kite. It complements
the [official Express and Go templates](https://github.com/gokite-ai/kite-x402-services)
with the same environment variables and `/v1/*` contract, using the official
`@x402/hono` middleware rather than implementing payment verification itself.

Independent community project. Apache-2.0; upstream attribution is in NOTICE.

## Quick start from source

Requires Bun 1.3 or later and Node.js 22 or later for npm/build tooling.
CI is pinned to Bun 1.4.2.

```sh
git clone https://github.com/BrKDDD/kite-x402-hono.git
cd kite-x402-hono
npm ci
cp .env.example .env
# Replace PAY_TO in .env with your own receiving wallet.
bun run example
```
