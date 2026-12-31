---
repo: "bityuan/bityuan"
name: "bityuan"
description: "Official Go implementation of the bityuan blockchain network"
readmeQualityOk: true
url: "https://github.com/bityuan/bityuan"
language: "Go"
languages: ["Go", "Makefile", "Shell"]
languagePcts: [52, 23, 20]
topics: ["blockchain", "bityuan", "go", "parallel", "parallel-chain"]
stars: 57
forks: 33
openIssues: 0
closedIssues: 18
watchers: 8
contributors: 19
recentReleases: 5
createdAt: "2018-05-29T08:36:38Z"
lastCommitAt: "2026-12-30T11:09:08Z"
lastReleaseAt: "2026-12-30T11:09:38Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "release_machine", "fork_magnet"]
healthScore: 94
undervaluedScore: 57
maintainers: ["bysomeone", "bty-keeper[bot]", "semantic-release-bot"]
openGraphImageUrl: "https://opengraph.githubassets.com/117a5b58a480162bad6eaf7b7e9962d42f3fe5a6a2b2b25f86881d5c5ddbc29e/bityuan/bityuan"
---

# bityuan (v6.10.0)

`bityuan` (BTY) is an EVM-compatible blockchain with a parachain architecture, built
on the [chain33](https://github.com/33cn/chain33) framework.

- Website: <https://www.bityuan.com>
- Block explorer: <https://mainnet.bityuan.com>
- chain33: [source](https://github.com/33cn/chain33), [website and documentation](https://chain.33.cn)

> **`master` is not a release branch.** Do not run it in production -- use the
> [latest release](https://github.com/bityuan/bityuan/releases/latest).

## Where the code lives

The node is assembled from two upstream repositories: [chain33](https://github.com/33cn/chain33),
the blockchain framework, and [plugin](https://github.com/33cn/plugin), which holds the
dapps and the consensus plugins. This repository pins them, carries the network
parameters and the fork heights, and ships the binaries. Code changes belong upstream;
a pull request here is normally a version sync or a configuration change.
