---
repo: "sorocon-labs/sorocron"
name: "sorocron"
description: "Decentralized automation for Soroban smart contracts on Stellar: scheduled and conditional jobs executed by staked keepers, with a TTL Guardian that protects contracts from state archival."
readmeQualityOk: true
url: "https://github.com/sorocon-labs/sorocron"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [49, 43]
stars: 5
forks: 16
openIssues: 106
closedIssues: 128
watchers: 0
contributors: 17
recentReleases: 1
createdAt: "2026-09-15T16:39:57Z"
lastCommitAt: "2026-12-18T09:55:32Z"
lastReleaseAt: "2026-10-07T22:51:40Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 90
undervaluedScore: 67
maintainers: ["BestBisong", "dependabot[bot]", "roman-karpovich"]
openGraphImageUrl: "https://opengraph.githubassets.com/5840bbe4cac36fe0dcdf915e9e9fea49b93035ead402b5e9cefd31378ec9e775/sorocon-labs/sorocron"
---

# SoroCron

**SoroCron gives Soroban developers scheduled and conditional contract calls, run by an open network of staked keepers, so a protocol does not need its own cron server. It builds on the official Stellar tooling (the Stellar CLI, `@stellar/stellar-sdk`, Stellar RPC) and adds the automation layer they do not provide.**

Soroban contracts can't run themselves: nothing happens on-chain until someone sends a transaction. Every protocol that needs recurring or conditional actions (vesting releases, liquidations, rebalancing, subscription charges, DAO execution, keeping state from being archived) ends up running its own private cron server, which becomes a centralized single point of failure.

SoroCron replaces those servers with an open network:

- **Job owners** schedule contract calls and prepay a fee per run in any SEP-41 token.
- **Keepers** stake tokens, watch for due jobs, execute them, and earn the fee.
- **Resolvers** let a job run only when an on-chain condition holds.
- **TTL Guardian** keeps any contract from being archived, as an ordinary scheduled job.
