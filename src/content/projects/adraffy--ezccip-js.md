---
repo: "adraffy/ezccip.js"
name: "ezccip.js"
description: "Turnkey ENS CCIP-Read Handler for ENS and arbitrary functions"
readmeQualityOk: true
url: "https://github.com/adraffy/ezccip.js"
homepage: "https://raffy.xyz/ens/postman.html"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["ccip-read", "ethereum", "ethereum-name"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 4
recentReleases: 3
createdAt: "2024-02-15T19:41:02Z"
lastCommitAt: "2026-12-29T17:38:38Z"
lastReleaseAt: "2026-12-29T17:40:01Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 86
undervaluedScore: 73
maintainers: ["adraffy"]
openGraphImageUrl: "https://opengraph.githubassets.com/fc879110cc7b2f80b37324d0c0cb5ad1ba4899520f778df7eb0df8cede51ab2f/adraffy/ezccip.js"
---

# ezccip.js

Turnkey [EIP-3668: CCIP-Read](https://eips.ethereum.org/EIPS/eip-3668) handler for ENS and arbitrary functions.

- TypeScript, ESM-only, built on [viem](https://viem.sh) (peer dependency)
- handler arguments and return values are typed from the ABI
- runtime-agnostic core: `handleRequest(sender, calldata)`, plus HTTP adapters for `fetch` runtimes (Bun, Deno, Cloudflare Workers, Hono) and `node:http`
- signing protocols (see [Protocols](#protocols)), or [your own](#custom-protocols):
  - `ensProtocol(signer)` &mdash; [ensdomains/**offchain-resolver**](https://github.com/ensdomains/offchain-resolver/) and [ccip.tools](https://ccip.tools/)
  - `torProtocol(signer)` &mdash; TheOffchainResolver (TOR)
  - `rawProtocol` &mdash; unsigned response (EVM Gateway, testing, etc.)
- `enableENSIP10()` wildcard resolver from plain record objects
- supports _Multicall-over-CCIP-Read_ (see [Multicall](#multicall))
- `serveEZCCIP()` to quickly launch a server (Node, Bun, Deno), `createFetchHandler()` for everything else
