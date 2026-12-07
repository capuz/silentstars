---
repo: "st3b1t/SatoshiTop"
name: "SatoshiTop"
description: "Bitcoin full node monitoring dashboard for terminal in CLI interface"
readmeQualityOk: true
url: "https://github.com/st3b1t/SatoshiTop"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["bitcoin", "bitcoin-core", "bitcoin-core-rpc", "bitcoin-full-node", "dashboard", "monitor", "satop", "satoshitop", "cli", "commandline-interface"]
stars: 37
forks: 4
openIssues: 8
closedIssues: 21
watchers: 1
contributors: 1
recentReleases: 5
createdAt: "2023-07-05T11:03:28Z"
lastCommitAt: "2026-12-07T12:28:38Z"
lastReleaseAt: "2026-12-03T22:22:11Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 70
undervaluedScore: 57
maintainers: ["st3b1t"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/662542307/82b18b7d-4a74-4f2d-bf68-0ced278709d7"
---

# SatoshiTop

Terminal dashboard to monitor a Bitcoin full node.

*Update, November 2026: since version 3 SatoshiTop is written in Rust.
The original Node.js version is archived in the [v2.5.x-nodejs](https://github.com/st3b1t/SatoshiTop/tree/v2.5.x-nodejs) branch.*

## What is SatoshiTop?

SatoshiTop is an *htop for Bitcoin*: a dashboard that shows much of what a
modern Bitcoin explorer shows, with very low requirements. It needs no graphical environment and exchanges very little data
with the node, so it suits slow connections such as Tor and small,
low-resolution, low-refresh displays.

## Features

- **System resources:** cpu, memory, disks, network, processes, temperature,
  kernel, last apt upgrade, Tor, SSH and glibc versions
- **Bitcoin Core:** node status, sync progress, uptime, user agent, fee
  estimates, mempool usage, last blocks, connected peers, node address
- **Fault tolerant:** if the node cannot be reached, the Bitcoin Node panel
  shows the error and `satop` keeps retrying, while the system panels keep
  working
