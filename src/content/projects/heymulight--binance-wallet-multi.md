---
repo: "HeyMulight/binance-wallet-multi"
name: "binance-wallet-multi"
description: "Binance Agentic Wallet multi-wallet session management Skill. Numbers each session, checks addresses and login status by number, read-only by default. Community tool."
originalDescription: "币安 Agentic Wallet 多钱包会话管理 Skill。为不同会话编号，按编号核对地址和登录状态，默认只读。社区工具。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/HeyMulight/binance-wallet-multi"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["agent-skills", "agentic-wallet", "binance", "cli", "multi-wallet", "python", "wallet-management"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-04T07:11:28Z"
lastCommitAt: "2026-12-27T07:46:34Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 61
undervaluedScore: 15
maintainers: ["HeyMulight"]
openGraphImageUrl: "https://opengraph.githubassets.com/0857945b0a9d59a29c6fc3cfb288e04f4f0bdb2caf98a3d901cecc810ed75658/HeyMulight/binance-wallet-multi"
---

**Start here**　Read the request examples first to tell apart 'checking status' from 'verifying the full address'. Each number must map to its expected address. If anything doesn't match, stop.

[Request examples](https://github.com/HeyMulight/binance-wallet-multi/blob/HEAD/examples/requests.md) · [Session storage notes](https://github.com/HeyMulight/binance-wallet-multi/blob/HEAD/references/storage.md)

## What this is

If you have several Binance Agentic Wallets and want the same Bot to check balances, addresses, and Agent IDs separately, you can use this Skill to link wallet numbers to local sessions.

For example, after setting up wallets 1, 2, and 3, you can tell the Agent:

> Check the balance of wallet 2, then verify the Agent ID bound to wallet 3.

The project includes [SKILL.md](https://github.com/HeyMulight/binance-wallet-multi/blob/HEAD/SKILL.md) for the Agent to read, a Python session management script, and notes on address verification, compatibility checks, and Bot handoff. It must be used with the **official Binance Agentic Wallet CLI** and is a community extension.
