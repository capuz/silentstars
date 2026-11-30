---
repo: "LedgerHQ/app-boilerplate"
name: "app-boilerplate"
description: "Maintenance reference for existing C applications on Ledger devices."
readmeQualityOk: true
url: "https://github.com/LedgerHQ/app-boilerplate"
language: "C"
languages: ["C", "Python"]
languagePcts: [69, 25]
stars: 70
forks: 81
openIssues: 1
closedIssues: 8
watchers: 6
contributors: 27
recentReleases: 0
createdAt: "2020-10-21T10:15:49Z"
lastCommitAt: "2026-11-30T12:41:32Z"
lastReleaseAt: "2026-08-26T06:56:42Z"
status: "thriving"
tags: ["legacy_hero", "fork_magnet"]
healthScore: 88
undervaluedScore: 58
maintainers: ["cedelavergne-ledger", "mbrousset-ledger", "apaillier-ledger"]
openGraphImageUrl: "https://opengraph.githubassets.com/6849c173bf8973233f44100ddb3df0dd7c87d684c088c7a799580b226a2b5ecc/LedgerHQ/app-boilerplate"
---

> **Caution**
>
> This boilerplate must not be used to develop new applications for Ledger devices.
> It is kept as a reference for maintaining existing C apps. For any new application,
> use the [Rust boilerplate](https://github.com/LedgerHQ/app-boilerplate-rust) instead.

# Ledger Boilerplate Application

Boilerplate C application kept as a maintenance reference for existing Ledger device apps written in C.

## Quick start guide

### With VSCode

You can quickly setup a convenient environment to build and test your application
by using [Ledger's VSCode developer tools extension](https://marketplace.visualstudio.com/items?itemName=LedgerHQ.ledger-dev-tools)
which leverages the [ledger-app-dev-tools](https://github.com/LedgerHQ/ledger-app-builder/pkgs/container/ledger-app-builder%2Fledger-app-dev-tools)
docker image.

It will allow you, whether you are developing on macOS, Windows or Linux to quickly **build** your apps,
**test** them on **Speculos** and **load** them on any supported device.
