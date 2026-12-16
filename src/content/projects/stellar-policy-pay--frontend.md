---
repo: "Stellar-Policy-Pay/frontend"
name: "frontend"
description: "Operator dashboard for agent USDC vaults, spending policies, and Stellar receipts."
readmeQualityOk: true
url: "https://github.com/Stellar-Policy-Pay/frontend"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [83]
stars: 28
forks: 28
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-28T23:00:50Z"
lastCommitAt: "2026-12-16T02:09:07Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 78
undervaluedScore: 27
maintainers: ["TS-mfon"]
openGraphImageUrl: "https://opengraph.githubassets.com/f5ea533e89426822f015e367bfccf4ceea6c8917438ce4676d490ab960b4210e/Stellar-Policy-Pay/frontend"
---

# Stellar Policy Pay frontend

Give each software agent a USDC vault with its own spending policy. In the workspace, you can fund a vault, set limits, issue a key to an agent, and trace a payment from its GenLayer verdict to its Stellar receipt. The hosted workspace uses Circle USDC on Stellar Testnet. [Open the workspace](https://stellar-policy-pay.vercel.app/workspace) · [Read the documentation](https://stellar-policy-pay.vercel.app/docs)

## Changes made for Stellar Hacks: Full Orbit

The local Full Orbit build adds passkey registration, fee-sponsored Stellar vault actions, Telegram pairing, and CCTP funding and withdrawal views. Passkey-owned vaults display the daily USDC limit and today’s spend. The payment history shows when an x402 request is awaiting merchant settlement.
