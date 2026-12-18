---
repo: "breez/glow-app"
name: "glow-app"
description: "Native iOS/Android wrapper for Glow PWA"
readmeQualityOk: true
url: "https://github.com/breez/glow-app"
homepage: "https://breez.technology/glow/"
language: "Kotlin"
languages: ["Kotlin", "Swift"]
languagePcts: [29, 27]
topics: ["bitcoin", "lightning-network", "payments", "stablecoins", "usdc"]
stars: 7
forks: 1
openIssues: 1
closedIssues: 25
watchers: 0
contributors: 8
recentReleases: 0
createdAt: "2026-04-11T20:04:05Z"
lastCommitAt: "2026-12-18T15:08:19Z"
lastReleaseAt: "2026-07-05T19:11:06Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 96
undervaluedScore: 67
maintainers: ["erdemyerebasmaz", "spark-sdk-update-check[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a759f66a987be566e23aecaadf7648ecfd0030254a744f76923744f9002c0ebb/breez/glow-app"
---

# Glow App

Native iOS/Android wrapper for [Glow](https://github.com/breez/glow-web) PWA.

Built with [Capacitor](https://capacitorjs.com/) to wrap the existing Glow PWA in a native shell with:
- **Native passkey PRF** — biometric authentication via ASAuthorization (iOS) and CredentialManager (Android), since WebAuthn is unavailable in WebViews
- **Native secure vault** — wallet seed stored in iOS Keychain / Android Keystore with biometric binding enforced by the OS, not just a JS-side gate.
