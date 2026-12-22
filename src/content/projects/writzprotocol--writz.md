---
repo: "WritzProtocol/writz"
name: "writz"
description: "Bitcoin lending on Stellar. Native BTC stays on Bitcoin, verified by an on-chain light client on Soroban, and borrowers receive USDC. No bridge, no custodian, no wrapped tokens."
readmeQualityOk: true
url: "https://github.com/WritzProtocol/writz"
homepage: "https://writz.xyz"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [81]
topics: ["bitcoin", "defi", "lending", "soroban", "stellar"]
stars: 7
forks: 3
openIssues: 55
closedIssues: 125
watchers: 0
contributors: 5
recentReleases: 9
createdAt: "2026-06-23T05:32:39Z"
lastCommitAt: "2026-12-22T20:23:20Z"
lastReleaseAt: "2026-12-21T17:07:49Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 92
undervaluedScore: 67
maintainers: ["salazarsebas", "miguelnietoa", "Josue19-08"]
openGraphImageUrl: "https://opengraph.githubassets.com/8942d1c4a83be8b9d007afff1807bf6448bcd85d632d2bfe2b95a2218fd1322d/WritzProtocol/writz"
discussionCount: 0
---

Borrow USDC on Stellar without selling your Bitcoin. Your BTC never leaves the Bitcoin network.<br>
  No bridge. No custodian. No wrapped tokens.

> **Important**
>
> **Status: testnet only.** Writz runs on Stellar testnet with Bitcoin Signet coins. It has not been externally audited, and no Writz contract is deployed on Stellar mainnet. Mainnet is planned for Q2 to Q3 2027. Do not send real funds.

---

**Writz** is a Bitcoin lending protocol on Stellar where the collateral never leaves Bitcoin. Lock native BTC directly from your Bitcoin wallet, borrow USDC on Stellar, and, if Writz ever disappears, take the BTC back alone once the timelock chosen at deposit has passed.

The BTC sits in a Bitcoin script that the borrower and the protocol can only spend from together, and that the borrower can spend from alone after the timelock. A Bitcoin light client written as a Soroban contract verifies the deposit on Stellar with proof-of-work and a Merkle proof, against a header chain anchored to a public checkpoint, so no oracle, bridge or federation attests to the deposit. USDC lenders fund the pool and earn the interest borrowers pay.
