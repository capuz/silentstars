---
repo: "DocForum/docforum-escrow"
name: "docforum-escrow"
description: "Rust Soroban smart contract (create/release/refund escrow) + a thin TypeScript client SDK wrapping it. No Postgres, no PHI, no healthcare domain logic at all — deliberately generic, same category as Trustless Work's repo."
readmeQualityOk: true
url: "https://github.com/DocForum/docforum-escrow"
language: "TypeScript"
languages: ["TypeScript", "Rust"]
languagePcts: [40, 32]
topics: ["escrow", "rust", "smart-contract", "soroban", "stellar", "typescript"]
stars: 27
forks: 131
openIssues: 36
closedIssues: 293
watchers: 0
contributors: 127
recentReleases: 0
createdAt: "2026-09-10T09:06:53Z"
lastCommitAt: "2026-12-27T07:43:15Z"
lastReleaseAt: "2026-09-15T12:32:08Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 96
undervaluedScore: 53
maintainers: ["afeezorobsco-cyber", "dependabot[bot]", "akinyemi07"]
openGraphImageUrl: "https://opengraph.githubassets.com/b8392f885f943ad472ad54c571ae91083f624e2093415fdd50f47e101daee4b3/DocForum/docforum-escrow"
---

# docforum-escrow

**🔗 Live on testnet:** [`CATAUZOJAA6C3G5CK3S3MWQB4OV4PX7GTXBREUNBWRKKKASZEIZV2B6Z`](https://stellar.expert/explorer/testnet/contract/CATAUZOJAA6C3G5CK3S3MWQB4OV4PX7GTXBREUNBWRKKKASZEIZV2B6Z) — contract 3.5.0 from upstream main (pooled and pooled M-of-N escrows, attestation-based release, recurring schedules, payer-scoped idempotency, batch create and settle, emergency pause), verified with real create, release and refund calls. History and transaction links: [`docs/testnet-deployments.md`](https://github.com/DocForum/docforum-escrow/blob/HEAD/docs/testnet-deployments.md).

A [Soroban](https://developers.stellar.org/docs/build/smart-contracts) (Stellar) smart contract for conditional payment escrow — lock funds, and release them to the payee only when release is authorized, or return them to the payer on refund. Paired with a TypeScript client SDK, `@docforum/escrow-sdk`.
