---
repo: "humanityledger/Ledger-Chat"
name: "Ledger-Chat"
description: "Ledger Chat"
readmeQualityOk: true
url: "https://github.com/humanityledger/Ledger-Chat"
homepage: "https://ledgerchat.org"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [84]
topics: ["aztec", "noir", "zk", "barrentenberg", "private", "privateclient", "xmtp", "xmtp-chat", "xmtp-groups"]
stars: 16
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-01-24T19:39:56Z"
lastCommitAt: "2026-12-24T12:19:16Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 57
maintainers: ["claude", "Ledger-Chat", "Gratiela2963"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1141401969/05638fb5-916a-4917-9823-90b4ead73caa"
---

# Ledger Chat

**Encrypted messages and private payments in one conversation.**

Messages travel over XMTP (MLS, RFC 9420). Payments are proved on your device and settled privately on Aztec.

[Open Ledger Chat](https://ledgerchat.org/chat) · [Join the payments beta](https://ledgerchat.org/beta) · [Run it locally](#quick-start) · [How it works](#how-it-works) · [Security and limits](#security-and-limits) · [Evidence](#mainnet-evidence)

> **Important**
>
> **Status on 23 December 2026.** Anyone can open an account with a passkey and chat. Private payments run only in a **closed technical beta** on Aztec Alpha (6.0.0 "Tierra"): at most 100 invited members, in cUSDC, with a cap per payment and never more than 100 cUSDC (`ALPHA_MAX_AMOUNT`, `lib/protocol/fees.ts`), until 23 February 2027 (`cusdcBeta` in `deployments/aztec-mainnet.json`). **There is no external audit, and no auditor is engaged**, so nothing here is externally audited (`"audit": null`). Aztec Alpha carries real value and is early software.
