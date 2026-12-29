---
repo: "unclaimed-sol/spl-burn-close-sdk"
name: "spl-burn-close-sdk"
description: "SDK to burn and close SPL token accounts via the Unclaimed SOL program."
readmeQualityOk: true
url: "https://github.com/unclaimed-sol/spl-burn-close-sdk"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [77, 23]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 3
createdAt: "2025-09-13T23:33:52Z"
lastCommitAt: "2026-12-29T15:44:55Z"
lastReleaseAt: "2026-12-29T15:45:20Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 76
undervaluedScore: 51
maintainers: ["nedim1511"]
openGraphImageUrl: "https://opengraph.githubassets.com/1ae2544f0fbb6367efe2bf9fe1aad15698aabda9997a7d249c46f62a67fc1495/unclaimed-sol/spl-burn-close-sdk"
---

# Burn and Close Solana SPL Tokens SDK

A lightweight Solana SDK for intentional token burning and opt-in empty-token-account cleanup, with the existing Unclaimed SOL token cleanup fee policy.
This library only **builds unsigned transactions** – you handle signing and sending them, whether in the browser (Wallet Adapter) or server (Keypair).

`buildBurnAndCloseInstruction` and `buildBurnAndCloseTransactions` intentionally burn
and close (selector 0). They keep their existing behavior, including burning tokens
that arrive after an RPC balance check. Updating this dependency alone does not
change existing callers.

`buildCloseEmptyTokenAccountsInstruction` and `buildCloseEmptyTokenAccountsTransactions`
request execution-time empty-account checks (selector 2) and never burn. The program
upgrade must be deployed before consumers use these builders. This SDK does not
probe deployment or fall back to burn-and-close if selector 2 is unsupported.
