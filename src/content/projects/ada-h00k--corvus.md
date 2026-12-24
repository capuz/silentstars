---
repo: "ada-h00k/Corvus"
name: "Corvus"
description: "A modular desktop multi-messenger for Linux, Windows and macOS."
readmeQualityOk: true
url: "https://github.com/ada-h00k/Corvus"
language: "C++"
languages: ["C++"]
languagePcts: [79]
stars: 7
forks: 3
openIssues: 0
closedIssues: 4
watchers: 1
contributors: 5
recentReleases: 10
createdAt: "2026-10-10T13:26:39Z"
lastCommitAt: "2026-12-24T10:32:31Z"
lastReleaseAt: "2026-10-11T17:00:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 67
maintainers: ["ada-h00k", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c77f661047d03927cbe46f43a707352b9039ac38f5206f4ec60291b515990ee0/ada-h00k/Corvus"
postedAt: "2026-12-16T14:56:31.410Z"
---

# Corvus

**A modular desktop multi-messenger for Linux, Windows and macOS.**

Corvus brings your accounts together in one window, with one chat list, one search and one encrypted local history. It currently supports **Signal**, **Matrix**, **IRC**, **XMPP** and **Telegram**. More protocols will follow.

| Breeze Light | Breeze Dark |
|---|---|
|  |  |

## Contents

- [Modular by design](#modular-by-design)
- [Features](#features)
- [Installation](#installation)
- [Getting started](#getting-started)
- [Data and encryption](#data-and-encryption)
- [Build from source](#build-from-source)
- [License](#license)

## Modular by design

Corvus contains no messenger protocol itself. Each messenger is a separate backend program that Corvus starts and talks to over JSON-RPC.
