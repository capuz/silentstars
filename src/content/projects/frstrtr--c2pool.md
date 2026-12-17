---
repo: "frstrtr/c2pool"
name: "c2pool"
description: "C2pool: decentralized, DoS-resistant,  Hop-Proof PoW mining  pool."
readmeQualityOk: true
url: "https://github.com/frstrtr/c2pool"
homepage: "http://learn.voidbind.com"
language: "C++"
languages: ["C++"]
languagePcts: [91]
topics: ["p2pool", "c2pool", "mining", "pool", "sharechain", "weakchain", "hashrate", "blockchain", "bitcoin", "cryptocurrency"]
stars: 45
forks: 25
openIssues: 22
closedIssues: 186
watchers: 7
contributors: 5
recentReleases: 0
createdAt: "2020-02-01T12:30:02Z"
lastCommitAt: "2026-12-17T10:24:05Z"
lastReleaseAt: "2026-07-21T13:28:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "funded", "fork_magnet"]
healthScore: 98
undervaluedScore: 61
maintainers: ["frstrtr"]
openGraphImageUrl: "https://opengraph.githubassets.com/a8fec5dbb3ec6fd4f0a057e88339e3d40331475626f1e4b5d9696652b9a4ece0/frstrtr/c2pool"
fundingLinks: ["CUSTOM:https://www.paypal.com/donate/?hosted_button_id=9DF676HUWAHKY", "CUSTOM:https://github.com/frstrtr/c2pool/blob/master/DONATE.md"]
discussionCount: 3
---

# c2pool: decentralized mining pool (P2Pool in C++)

Mine Dash or Litecoin + Dogecoin with no pool operator holding your coins.
Every block pays miners directly in the coinbase. No account, no sign-up, no
coin daemon needed.

Release notes for every version: [CHANGELOG.md](https://github.com/frstrtr/c2pool/blob/HEAD/CHANGELOG.md#release-summaries).

## Quick start

### Mine now (no install)

Point your miner at a public c2pool node. The username is your payout
address. The password is `x`.

| Coin | Stratum URL | Share chain | Username |
|---|---|---|---|
| Dash (X11) | `stratum+tcp://dash.voidbind.com:7913` | c2pool Dash share chain | `DASH_ADDRESS.worker` |
| Dash (X11) | `stratum+tcp://dash.voidbind.com:7903` | p2pool-dash compatible share chain | `DASH_ADDRESS.worker` |
| Litecoin + Dogecoin (Scrypt) | `stratum+tcp://ltc.voidbind.com:9327` | LTC share chain, DOGE merged | `LTC_ADDRESS.worker` |
