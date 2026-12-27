---
repo: "HeyMulight/bsc-mint-preflight"
name: "bsc-mint-preflight"
description: "BSC Mint read-only preflight Skill. Based on a URL or contract address, it outlines functions, price, eligibility, and open status, and supports skipping wallet preview."
originalDescription: "BSC Mint 只读预检 Skill。根据网址或合约地址梳理函数、价格、资格和开放状态，支持跳过钱包预览。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/HeyMulight/bsc-mint-preflight"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["agent-skills", "bnb-chain", "bsc", "mint", "nft", "python", "rpc", "smart-contracts", "web3"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-03T05:25:25Z"
lastCommitAt: "2026-12-27T07:46:35Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 14
maintainers: ["HeyMulight"]
openGraphImageUrl: "https://opengraph.githubassets.com/a6a223ec075c591b41384b8e6de3a866f3919aacd1209d73509da641e414274c/HeyMulight/bsc-mint-preflight"
---

# bsc-mint-preflight

A **BSC Mint read-only preflight Skill** for Agents: input a URL or CA, quickly identify the Mint contract / functions / price / eligibility / quota / open status, and perform risk checks and an optional `baw preview`. By default it does not sign, authorize, or pay.

**Start here**　Check the price, open time, and eligibility fields against the examples. Projects that lack evidence are kept as pending verification. You can read the examples without connecting a wallet.

[View example records](https://github.com/HeyMulight/bsc-mint-preflight/blob/HEAD/data/experience.examples.jsonl) · [Field definitions](https://github.com/HeyMulight/bsc-mint-preflight/blob/HEAD/data/experience.schema.json)

## Installation

```bash
npx skills add HeyMulight/bsc-mint-preflight
```

Or clone directly and have the Agent read `SKILL.md`:

```bash
git clone https://github.com/HeyMulight/bsc-mint-preflight.git
```

## How the Agent calls it

```bash
cd /home/box/agent-data/workflows/bsc-mint-preflight
python3 scripts/inspect_mint.py --ca 0x... --skip-preview
python3 scripts/inspect_mint.py --url https://... --wallet 0x... --skip-preview --json
```
