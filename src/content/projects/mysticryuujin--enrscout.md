---
repo: "MysticRyuujin/enrscout"
name: "enrscout"
description: "An open Ethereum network explorer and crawler for the devp2p discovery network (discv5 + discv4, IPv4 + IPv6)."
readmeQualityOk: true
url: "https://github.com/MysticRyuujin/enrscout"
homepage: "https://enrscout.ethnodeops.xyz/"
language: "Go"
languages: ["Go"]
languagePcts: [85]
stars: 7
forks: 3
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-07-29T00:13:05Z"
lastCommitAt: "2026-12-29T17:39:11Z"
lastReleaseAt: "2026-08-27T14:57:12Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 98
undervaluedScore: 63
maintainers: ["MysticRyuujin", "dependabot[bot]", "pauljickling"]
openGraphImageUrl: "https://opengraph.githubassets.com/1e43556865a9fe8396ee8f4ec217951a22332afed8f8b612019d857fdf69746f/MysticRyuujin/enrscout"
---

# ENRScout

An open Ethereum network explorer and crawler. ENRScout continuously discovers
Ethereum nodes over the devp2p discovery protocols, **discv5 (primary) and discv4**,
across **IPv4 and IPv6**, enriches them (network/fork classification, client
fingerprint, geo, hosting), and publishes a current snapshot that powers a
map-centric web explorer and a [fork readiness tracker](#fork-readiness-tracker).

The official public deployment is at
**[enrscout.ethnodeops.xyz](https://enrscout.ethnodeops.xyz/)**.

DHT-served fallback records remain retryable in crawler memory but do not enter
public snapshots until direct discovery resolution or an authenticated transport
fingerprint verifies the identity. This keeps transient or injected discovery leads
from distorting network and client-coverage totals.
