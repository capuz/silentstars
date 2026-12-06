---
repo: "AKzar1el/ai-crypto-auditor"
name: "ai-crypto-auditor"
description: "🛡️ AI GitHub Action that audits Solidity, Rust, and Move smart contracts for security vulnerabilities using Gemini."
readmeQualityOk: true
url: "https://github.com/AKzar1el/ai-crypto-auditor"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["ai-audit", "gemini-ai", "github-action", "rust", "security-audit", "smart-contracts", "solidity", "static-analysis", "web3"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-07-07T17:48:27Z"
lastCommitAt: "2026-12-06T12:22:49Z"
lastReleaseAt: "2026-07-07T18:12:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 67
undervaluedScore: 23
maintainers: ["AKzar1el"]
openGraphImageUrl: "https://opengraph.githubassets.com/61a966fa35ec0111f7d1aab1eb79cc5d441bf874a5c653c16057163a4dd2fc8a/AKzar1el/ai-crypto-auditor"
---

# AI Crypto Auditor GitHub Action 🛡️

Automatically audits smart contracts (Solidity, Rust, Move, Go) and crypto trading scripts for security vulnerabilities, logic issues, and gas optimizations using Gemini AI on every Pull Request.

## 📸 PR Audit Preview

Here is an example of the structured security report posted directly as a comment on your Pull Request:

> ### 🛡️ AI Crypto Auditor Report for `contracts/Vault.sol`
> 
> | Severity | Issue | Recommendation |
> | :--- | :--- | :--- |
> | 🔴 **CRITICAL** | **Reentrancy Vulnerability** in `withdraw()` | Implement the Checks-Effects-Interactions pattern or use `ReentrancyGuard` from OpenZeppelin. |
> | 🟡 **MEDIUM** | Unlocked compiler version `pragma solidity ^0.8.0` | Lock the pragma to a stable release like `pragma solidity 0.8.20`. |
> | 🟢 **INFO** | Gas Optimization: `public` function can be `external` | Change visibility of `getOwner()` to save deployment and call gas. |

## How It Works
When a Pull Request is opened or updated, this Action scans the changed files and runs a deep security audit using the Gemini LLM. It then posts detailed reviews with severity ratings directly as comments on the Pull Request.
