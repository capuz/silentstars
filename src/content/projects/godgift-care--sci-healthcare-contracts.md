---
repo: "Godgift-care/sci-healthcare-contracts"
name: "sci-healthcare-contracts"
description: "Soroban contracts for purpose-bound healthcare vouchers on Stellar"
readmeQualityOk: true
url: "https://github.com/Godgift-care/sci-healthcare-contracts"
homepage: "https://godgift-care.github.io/sci-healthcare-contracts/"
language: "Rust"
languages: ["Rust"]
languagePcts: [90]
topics: ["blockchain", "escrow", "global-health", "healthcare", "soroban", "stellar", "usdc", "web3"]
stars: 10
forks: 74
openIssues: 143
closedIssues: 234
watchers: 0
contributors: 53
recentReleases: 1
createdAt: "2026-09-02T13:47:12Z"
lastCommitAt: "2026-12-27T16:45:44Z"
lastReleaseAt: "2026-10-09T12:16:45Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 87
undervaluedScore: 66
maintainers: ["otobongdev", "adelekevictor12", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/b5d4f2e94ef0e1e74fbad42438ad3a398a0cd54f1344b76a384d386ea60508e0/Godgift-care/sci-healthcare-contracts"
---

# SCI Healthcare — Contracts | [Documentation](https://godgift-care.github.io/sci-healthcare-contracts/)

> **Live:** [App](https://sci-healthcare.vercel.app) · [API](https://sci-healthcare-api.onrender.com/stats) · [Docs](https://godgift-care.github.io/sci-healthcare-contracts/) · [Contracts on testnet](https://stellar.expert/explorer/testnet/contract/CBPUQN6CNJCNGPKNEXB7UM4T7RINKQB7HQI5CXEOSQ5EFRHE4G4VKPSQ)
>
> The API runs on Render's free tier and sleeps after ~15 minutes idle; the first
> request may take 30–60 seconds to wake it.

Soroban contracts for prepaid, purpose-bound care vouchers on Stellar.

Someone funds a voucher for a specific clinic and a specific service. The money sits in escrow and is released only once an independent attester confirms the care was delivered. If it never happens, the funder gets it back. The funder does not have to be the patient  a relative sending money from abroad uses exactly the same path, which is the point: a remittance that can only be spent on the care it was sent for.
