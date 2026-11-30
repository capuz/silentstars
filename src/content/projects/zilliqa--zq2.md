---
repo: "Zilliqa/zq2"
name: "zq2"
description: "Zilliqa 2.0 code base"
readmeQualityOk: true
url: "https://github.com/Zilliqa/zq2"
language: "Rust"
languages: ["Rust"]
languagePcts: [73]
stars: 20
forks: 4
openIssues: 142
closedIssues: 660
watchers: 6
contributors: 22
recentReleases: 0
createdAt: "2023-01-26T11:44:44Z"
lastCommitAt: "2026-11-30T11:12:26Z"
lastReleaseAt: "2025-01-10T09:15:42Z"
status: "thriving"
tags: []
healthScore: 94
undervaluedScore: 61
maintainers: ["dependabot[bot]", "bzawisto", "frankmeds"]
openGraphImageUrl: "https://opengraph.githubassets.com/e834c78034a6cc3c84b80a4307ce9d57494ed50460d7170023f9e0c62ebb55ef/Zilliqa/zq2"
---

# Zilliqa 2.0 - The next evolution of Zilliqa

Further documentation can be found in the `docs/` directory, for Zilliqa 2 itself, and in `z2/docs` for the `z2` tool used in conjunction with it.

## Running a Node

To start a node you need to pass a private key as a command line parameter.
This will be interpreted as both a BLS private key and a libp2p secp256k1 private key (of course the corresponding public keys will be different).

You will need to start at least 4 nodes before the network will begin to make progress.

### Example invocations for a network with 4 nodes

Note: You must include the public key and peer ID of one of the nodes in the config with the argument `-c`
