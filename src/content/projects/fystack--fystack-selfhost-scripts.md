---
repo: "fystack/fystack-selfhost-scripts"
name: "fystack-selfhost-scripts"
description: "Fystack is the self-hosted custody stack for crypto and stablecoin payments. MPC wallets with threshold signing, multi-chain deposit detection across 10+ chains, automated sweeps, approval and  policy engine, audit trails with integrity signing, RBAC and a developer-first SDK."
readmeQualityOk: true
url: "https://github.com/fystack/fystack-selfhost-scripts"
homepage: "https://selfhost.fystack.io/"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
topics: ["crypto", "custody", "multichain"]
stars: 23
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2025-08-05T04:12:10Z"
lastCommitAt: "2026-12-23T10:45:08Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 87
undervaluedScore: 36
maintainers: ["Azzurriii", "anhthii"]
openGraphImageUrl: "https://opengraph.githubassets.com/1aa2a5c95fc66242503e0da3df520df9ebc80131859253a646f4fa105c071709/fystack/fystack-selfhost-scripts"
---

# Fystack self-hosted

Scripts to run the Fystack Community edition on your own machine with Docker Compose. Fystack is a crypto custody platform: you create wallets, receive deposits and send withdrawals. The keys of MPC wallets are split across nodes that you run.

The Community edition is free, needs no license key, and supports EVM networks and TRON.

Full documentation: [selfhost.fystack.io/docs](https://selfhost.fystack.io/docs).

> **Warning**
>
> This setup is for testing. The config templates contain passwords and keys that anyone can read in this repository, and all three key shares sit on one machine. Do not use it to hold real funds. For a production deployment, [talk to us](https://t.me/+IsRhPyWuOFxmNmM9).

| Sign in | A paid feature in the Community edition |
| --- | --- |
|  |  |

## Quick start

You need Docker with Compose v2, Bash, `jq`, `curl` and `openssl`, on a machine with 4 vCPUs and 4 GB of RAM. Linux and macOS work as they are. On Windows, use [WSL2](#windows).
