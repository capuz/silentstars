---
repo: "tkhq/sdk"
name: "sdk"
description: "Turnkey TypeScript SDK"
readmeQualityOk: true
url: "https://github.com/tkhq/sdk"
homepage: "https://wallets.turnkey.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
stars: 104
forks: 83
openIssues: 35
closedIssues: 24
watchers: 4
contributors: 64
recentReleases: 0
createdAt: "2023-01-24T00:52:19Z"
lastCommitAt: "2026-12-04T18:55:32Z"
lastReleaseAt: "2025-08-01T23:43:39Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 86
undervaluedScore: 50
maintainers: ["amircheikh", "actype", "Bijan-Massoumi"]
openGraphImageUrl: "https://opengraph.githubassets.com/30b809b45261d3bf407b342eb3fba7ba3db42314874e4cfccb6301008867d072/tkhq/sdk"
---

---
title: "Turnkey SDK"
---

# Turnkey SDK

## Overview

The Turnkey SDK includes functionality to interact with Turnkey in various contexts and ecosystems. It consists of three main NPM package groups.

- the [Primary Turnkey SDK Packages](#primary-turnkey-sdk-packages) which expose the main functionality required to build Turnkey-powered applications in different web and mobile environments
- the [Chain/Ecosystem-Specific Signing Packages](#chainecosystem-specific-signing-sdk-packages) which expose signers with support for specific ecosystems, built on top of our SDK packages
- the [Advanced Functionality SDK Packages](#advanced-functionality-sdk-packages) which exposes lower level functionality that is leveraged by our Primary SDK Packages for those with highly-specific implementations looking to use them.

The diagram below helps visualize the packages in our SDK organized by the functionality they expose.
