---
repo: "B3Pay/B3Wallet"
name: "B3Wallet"
description: "B3Wallet: A decentralized, multi-chain wallet with unique support for Bitcoin, Ethereum, using Internet Computer's threshold ECDSA. Manage multiple accounts and owners securely and efficiently with this open-source solution."
readmeQualityOk: true
url: "https://github.com/B3Pay/B3Wallet"
homepage: "https://mnrs5-4qaaa-aaaap-abc5a-cai.icp0.io/"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [64, 23]
stars: 32
forks: 10
openIssues: 0
closedIssues: 7
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2023-04-22T16:59:55Z"
lastCommitAt: "2026-12-29T12:00:34Z"
lastReleaseAt: "2023-09-24T18:27:12Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 97
undervaluedScore: 41
maintainers: ["claude", "b3hr4d"]
openGraphImageUrl: "https://opengraph.githubassets.com/154fb746014e1b13ff93f3cb6bf87573bf0ad00ef5fda653997137b781e611fc/B3Pay/B3Wallet"
---

# B3Wallet

A chain-key wallet that is one Internet Computer canister. Each wallet serves
its own certified UI, keeps its accounts and approval policy, signs with
threshold keys, is its own only controller, and upgrades itself only to a
release its owners approved.

**Status: step 14 of [the v0 plan](https://github.com/B3Pay/B3Wallet/blob/HEAD/docs/plan-v0.md), the
[mainnet gate](https://github.com/B3Pay/B3Wallet/blob/HEAD/docs/mainnet-gate.md).** The wallet canister
installs, keeps its state in stable memory across upgrades, answers `status`,
can be claimed once by its first owner, and shows its member list only to its
members. Members change members and the policy through actions that wait for
their quorum and timelock, a new device can ask to join, and every change
leaves one entry in an append-only audit log. It serves its own UI, certified
and with a strict Content-Security-Policy: a React app from `ui/`, prerendered
at build and shipped on Preact
([decision 0011](https://github.com/B3Pay/B3Wallet/blob/HEAD/docs/decisions/0011-preact-compat.md)).
