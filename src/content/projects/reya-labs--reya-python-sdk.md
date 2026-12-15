---
repo: "Reya-Labs/reya-python-sdk"
name: "reya-python-sdk"
description: "Python examples of interactions with the Reya ecosystem"
readmeQualityOk: true
url: "https://github.com/Reya-Labs/reya-python-sdk"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 13
forks: 12
openIssues: 8
closedIssues: 1
watchers: 0
contributors: 14
recentReleases: 0
createdAt: "2024-08-15T14:12:32Z"
lastCommitAt: "2026-12-15T16:57:48Z"
lastReleaseAt: "2025-09-18T12:39:53Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 78
undervaluedScore: 70
maintainers: ["danigr99727", "arturbeg", "reyalabs"]
openGraphImageUrl: "https://opengraph.githubassets.com/f54629ec76fc6aed1e33c566b2dc032015449ad984b454b3991517ee2faf712e/Reya-Labs/reya-python-sdk"
---

# Reya Python SDK

This repository contains a Python SDK for interacting with the Reya ecosystem. It provides tools for subscribing to the Reya WebSocket for market data updates and executing on-chain actions via RPC.

## Versioning

The SDK uses a 4-digit semantic versioning scheme: `X.Y.Z.W`

- **X.Y.Z**: Matches the first three digits of the API specifications tag (major.minor.patch)
- **W**: Build number that increments automatically for SDK-only changes

For example, if the API specs are at version `2.0.3`, the SDK versions will be `2.0.3.0`, `2.0.3.1`, `2.0.3.2`, etc. When the API specs update to `2.0.4`, the SDK will reset to `2.0.4.0`.

This ensures the SDK version always reflects compatibility with the underlying API specifications while allowing for independent SDK improvements and bug fixes.
