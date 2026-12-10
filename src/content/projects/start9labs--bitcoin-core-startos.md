---
repo: "Start9Labs/bitcoin-core-startos"
name: "bitcoin-core-startos"
description: "wrapper for building bitcoind.s9pk"
readmeQualityOk: true
url: "https://github.com/Start9Labs/bitcoin-core-startos"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [92]
stars: 18
forks: 40
openIssues: 4
closedIssues: 86
watchers: 3
contributors: 25
recentReleases: 0
createdAt: "2020-09-21T22:59:51Z"
lastCommitAt: "2026-12-10T17:47:50Z"
lastReleaseAt: "2022-12-07T18:13:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 97
undervaluedScore: 77
maintainers: ["MattDHill", "helix-white", "helix-red"]
openGraphImageUrl: "https://opengraph.githubassets.com/051a35d363a5a3ac0e863fd0159a8db76c2032b92fa9bf238cbef5c552c3d86a/Start9Labs/bitcoin-core-startos"
---

# Bitcoin Core on StartOS

> Everything not listed in this document should behave the same as upstream
> Bitcoin Core. If a feature, setting, or behavior is not mentioned here, the
> upstream documentation is accurate and fully applicable — see the
> Documentation section of `instructions.md` for links.

[Bitcoin Core](https://github.com/bitcoin/bitcoin) is the reference implementation of the Bitcoin protocol. This package runs it as a full node with an embedded I2P router beside it and an RPC proxy in front of it that, when the node is pruned, fetches missing blocks from the p2p network, so a dependent service that reads blocks over the RPC sees an archival node either way.

- **Upstream repo:** <https://github.com/bitcoin/bitcoin>
- **Wrapper repo:** <https://github.com/Start9Labs/bitcoin-core-startos>

---
