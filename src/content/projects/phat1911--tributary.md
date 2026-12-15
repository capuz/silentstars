---
repo: "Phat1911/Tributary"
name: "Tributary"
description: "Self-hosted AI key governance: your team shares one AI key, everyone gets their own (per-member keys, quotas, leak detection, append-only audit), and spare credits can earn, settled on Solana. Free, source-available (FSL-1.1-ALv2)."
readmeQualityOk: true
url: "https://github.com/Phat1911/Tributary"
homepage: "https://tributary-landing-woad.vercel.app"
language: "Rust"
languages: ["Rust"]
languagePcts: [89]
topics: ["ai-gateway", "api-key-management", "llm", "openai-compatible", "rust", "self-hosted", "solana", "anchor", "governance", "proxy"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-10-14T08:50:40Z"
lastCommitAt: "2026-12-15T09:53:57Z"
lastReleaseAt: "2026-11-11T07:52:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 50
maintainers: ["Phat1911"]
openGraphImageUrl: "https://opengraph.githubassets.com/fcfd0cae0c8559a19bd5833365be3d815063dc2866c7203c91bddcfc9517defc/Phat1911/Tributary"
discussionCount: 1
---

# Tributary

**Governed AI capacity: your team shares one AI key, everyone gets their
own, and a pool's capacity can be prepaid and settled by a Solana
program.**

Solana is where the money side goes. A program has been live on devnet
since 1 November 2026. It holds a USDC escrow, takes and refunds renter
prepayments, records deposits as claims minted on the operator's word, and,
since 28 November, settles payouts: earnings become one Merkle root, a
depositor claims with a proof, and nothing pays before a challenge window.
A root, a paid claim, a challenge by an outside key, the multisig's ruling
and a depositor's own claim are on devnet, linked below. The
escrow holds devnet USDC only, and nothing in the product funds it yet. The
rest runs on your own machine:
Tributary is also a self-hosted gateway for teams that share AI capacity.
Each member gets a personal key. Every request is metered and checked
before it reaches the provider. Every admin action that changes state lands
in an append-only audit log. A supplier's capacity sits in a pool; every
request against it is kept in a double-entry ledger, to the micro-unit.
