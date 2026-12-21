---
repo: "SplitStream-Labs/splitstream-sdk-cli"
name: "splitstream-sdk-cli"
description: "TypeScript SDK and CLI for SplitStream — simulate cycles, check contributor status, and claim on-chain payouts settled by splitstream-core."
readmeQualityOk: true
url: "https://github.com/SplitStream-Labs/splitstream-sdk-cli"
homepage: "https://www.npmjs.com/package/@splitstream/sdk"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
topics: ["merkle-tree", "sdk", "soroban-sdk", "stellar", "typescript"]
stars: 5
forks: 31
openIssues: 86
closedIssues: 66
watchers: 0
contributors: 23
recentReleases: 0
createdAt: "2026-09-11T14:33:49Z"
lastCommitAt: "2026-12-21T19:45:52Z"
lastReleaseAt: "2026-09-14T10:13:47Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 76
undervaluedScore: 67
maintainers: ["Oyinkans0la12", "femiolutayo", "HassanKorey"]
openGraphImageUrl: "https://opengraph.githubassets.com/fc22f3ad14747d14f7a3a7acd4a5bbfa49dbeb747fa9dd3ae203d297d2721295/SplitStream-Labs/splitstream-sdk-cli"
---

# SplitStream SDK & CLI

Client tooling for SplitStream, the pro-rata contributor payout vault on Stellar — a typed SDK over the deployed `splitstream-core` contract, and a terminal CLI for simulating, inspecting, claiming and reporting on a cycle's payouts.

**Part of SplitStream** — this repo is one of three:

| Repo | Role |
| --- | --- |
| [splitstream-core] | The Soroban vault contract that holds and settles the funds |
| [splitstream-actions] | The GitHub→chain bridge that computes each cycle's payout manifest and relays its Merkle root on-chain |
| **splitstream-sdk-cli** | **This repo** — the client SDK and CLI contributors claim with and maintainers simulate and report with |

> **Node.js support:** Minimum supported version is Node.js `>=20` (`engines.node`). CI runs on Node.js 24.
