---
repo: "ZcashFoundation/zinder"
name: "zinder"
description: "A service-oriented Zcash indexer in Rust. Native WalletQuery gRPC API plus drop-in lightwalletd compatibility, one writer to canonical RocksDB, independently scalable read planes."
readmeQualityOk: true
url: "https://github.com/ZcashFoundation/zinder"
language: "Rust"
languages: ["Rust"]
languagePcts: [91]
topics: ["blockchain", "grpc", "indexer", "rocksdb", "rust", "wallet", "zcash", "zebra", "lightwalletd"]
stars: 9
forks: 5
openIssues: 165
closedIssues: 353
watchers: 0
contributors: 5
recentReleases: 7
createdAt: "2026-04-28T21:33:28Z"
lastCommitAt: "2026-12-18T22:22:29Z"
lastReleaseAt: "2026-11-15T05:33:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 93
undervaluedScore: 68
maintainers: ["gustavovalverde", "y4ssi"]
openGraphImageUrl: "https://opengraph.githubassets.com/4afb8acbd841382f21893a386dd52ce2871416b078bc093f375f0554dabca2ab/ZcashFoundation/zinder"
---

# Zinder

Zinder is the Zcash Foundation’s open-source indexer for [Zebra](https://github.com/ZcashFoundation/zebra) and [Zakura](https://github.com/zakura-core/zakura). One index can serve wallets, payment apps, and a block explorer on the same host. For a regional wallet service, [share an index across servers](https://github.com/ZcashFoundation/zinder/blob/HEAD/docs/runbooks/shared-index.md) without rebuilding it in each region.

[Documentation](https://github.com/ZcashFoundation/zinder/blob/HEAD/docs/README.md) · [Compare indexers](https://github.com/ZcashFoundation/zinder/blob/HEAD/docs/reference/indexer-comparison.md) · [Performance](https://perf.zinder.zfnd.org/) · [Releases](https://github.com/ZcashFoundation/zinder/releases)

## Connect a wallet

The Foundation’s public servers offer lightwalletd only. In your wallet’s custom server field, paste the address for your network. If the wallet asks for a host and port separately, omit `https://`, use port `443`, and enable TLS.

| Network | Wallet server |
| --- | --- |
| Testnet | `https://testnet.lwd.zfnd.org` |
| Mainnet | `https://lwd.zfnd.org` |

To check Testnet without a wallet, run the following command.
